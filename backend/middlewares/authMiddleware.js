import User from "../model/userModel.js";
import asyncHandler from "./asyncHandler.js";
import jwt from "jsonwebtoken";

const authenticate = asyncHandler(async (req, res, next) => {
  let token = req.cookies.jwt;

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.userID).select("-password");
      next();
    } catch (error) {
      res.status(401).json({
        msg: "Not authorized, token failed",
      });
    }
  } else {
    res.status(401).json({
      msg: "Not authorized, no token",
    });
  }
});

const authorizeAdmin = asyncHandler(async (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(401).json({
      msg: "Not authorized as an admin (no perms)",
    });
  }
});

export { authenticate, authorizeAdmin };
