require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const connectToDB = require("./src/config/db");

const app = express();
const server = http.createServer(app);
const io = require("socket.io")(server, {
  cors: { origin: "*" },
});

connectToDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./src/routes/authRoutes"));
app.use("/api/users", require("./src/routes/userRoutes"));
app.use("/api/messages", require("./src/routes/messageRoutes"));

require("./src/sockets/socket")(io);

server.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});
