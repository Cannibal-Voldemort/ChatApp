import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchUsers } from "../api/userApi";

export const getUsers = createAsyncThunk(
  "users/get",
  async ({ token, search }) => {
    const res = await fetchUsers(token, search);
    return res.data.users;
  }
);

const userSlice = createSlice({
  name: "users",
  initialState: { list: [] },
  extraReducers: (builder) => {
    builder.addCase(getUsers.fulfilled, (state, action) => {
      state.list = action.payload;
    });
  },
});

export default userSlice.reducer;
