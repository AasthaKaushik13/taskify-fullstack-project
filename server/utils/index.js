

import jwt from "jsonwebtoken";
import { getJwtSecret } from "./jwtConfig.js";

const createJWT = (res, userId) => {
  const token = jwt.sign({ userId }, getJwtSecret(), {
    expiresIn: "1d",
  });

  // res.cookie("token", token, {
  //   httpOnly: true,
  //   secure: process.env.NODE_ENV !== "development", // Use secure cookies in production
  //   sameSite: "strict", // Prevent CSRF attacks
  //   maxAge: 1 * 24 * 60 * 60 * 1000, // 1 days
  // });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 1 * 24 * 60 * 60 * 1000,
  });
};

export default createJWT;
