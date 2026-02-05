require("dotenv").config();
const express = require("express");
const http = require("http");
const io = require("socket.io");
const connectToDb = require("./dataase/db");
const cors = require("cors");
const authRouter = require("./route/authRoute");
const { getUserInformation } = require("./controllers/authController");

const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const Io = io(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

app.use(express.json());
app.use("/api/auth", authRouter);

const users = {};
const connectedUser = new Set();

Io.on("connection", (socket) => {
  const userInformation = getUserInformation(socket.handshake.headers.cookie);
  const { userName, email } = userInformation;

  socket.emit("myusername", userName);
  Io.emit("userjoined", userName);

  Io.emit("userlist", Array.from(connectedUser.add({ userName, email })));

  if (!users[userName]) users[userName] = [];

  users[userName].push(socket.id);

  socket.on("sendmessage", (message) => {
    console.log(message.message);
    Io.emit("receivemessage", {
      message: message.message,
      userName,
      time: Date.now(),
    });
  });

  socket.on("disconnect", () => {
    users[userName] = users[userName].filter((id) => id !== socket.id);
    if (users[userName].length === 0) delete users[userName];

    for (const user of connectedUser) {
      if (user.userName === userName) {
        connectedUser.delete(user);

        break;
      }
    }

    Io.emit("userleft", userName);
    Io.emit("userlist", Array.from(connectedUser));
  });
});

const PORT = process.env.PORT;
const startServer = async () => {
  let trial = 5;

  while (trial) {
    try {
      await connectToDb();
      server.listen(PORT, (err) => {
        console.log("server is running on port");
      });
      break;
    } catch (error) {
      console.log("error", error);
      console.log(trial);
      await new Promise((res) => setTimeout(res, 5000));
      trial -= 1;
    }
  }

  if (trial === 0) process.exit(1);
};

startServer();
