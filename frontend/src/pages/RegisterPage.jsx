import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { registerUser } from "../api/authApi";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const schema = yup.object({
    name: yup.string().required("Name is required"),
    email: yup
        .string()
        .email("Please enter a valid email")
        .required("Email is required"),
    password: yup
        .string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
});

export default function Register() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isValid, isSubmitting },
    } = useForm({
        resolver: yupResolver(schema),
        mode: "onChange",
    });

    const submit = async (data) => {
        await registerUser(data);
        navigate("/");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-blue-100 px-4">
            <form
                onSubmit={handleSubmit(submit)}
                className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg"
            >
                <h2 className="text-2xl font-bold text-center mb-6">
                    Create your account
                </h2>

                {/* Name */}
                <div className="mb-4">
                    <input
                        {...register("name")}
                        placeholder="Full Name"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div className="mb-4">
                    <input
                        {...register("email")}
                        placeholder="Email address"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                {/* Password */}
                <div className="mb-5 relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        {...register("password")}
                        placeholder="Password"
                        className="w-full p-3 border rounded-lg pr-12 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />

                    {/* Eye Toggle */}
                    <span
                        className="absolute right-4 top-3.5 text-gray-500 cursor-pointer"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>

                    {errors.password && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                {/* Register Button */}
                <button
                    type="submit"
                    disabled={!isValid || isSubmitting}
                    className={`w-full p-3 rounded-lg text-white font-semibold transition
            ${isValid
                            ? "bg-green-500 hover:bg-green-600"
                            : "bg-gray-400 cursor-not-allowed"
                        }`}
                >
                    {isSubmitting ? "Creating account..." : "Register"}
                </button>

                {/* Login Link */}
                <p className="text-sm text-center mt-5">
                    Already have an account?{" "}
                    <Link to="/" className="text-blue-500 font-medium">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
}
