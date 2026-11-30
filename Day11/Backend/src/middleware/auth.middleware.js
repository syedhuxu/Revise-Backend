// --REQUIREMENTS--
const jwt = require("jsonwebtoken");

const identifyUserMiddleware = async (req, res, next) => {
  const token = req.cookies.jwt_token;

  if (!token) {
    return res.status(401).json({
      message: "UnAuthorized Access , token required",
    });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      message: "user not authorized",
    });
  }
  req.user = decoded;

  next();
};

module.exports = identifyUserMiddleware;
