// --REQUIREMENTS--
const express = require("express");
const cookieParser = require("cookie-parser");

// --ROUTES--
const authRouter = require("./routes/auth.routes");
const postRouter = require("./routes/post.routes");
const userRouter = require("./routes/user.routes");

const app = express();

// --MIDDLEWARE--
app.use(express.json());
app.use(cookieParser());

// --USING ROUTES--
app.use("/api/auth", authRouter);
app.use("/api/post", postRouter);
app.use("/api/users", userRouter);

module.exports = app;
