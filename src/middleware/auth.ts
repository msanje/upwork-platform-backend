import jwt, { JwtPayload } from "jsonwebtoken";
import "dotenv/config";

export const middleware = (req: any, res: any, next: any) => {
  const authorizationHeader = req.headers.authorization;

  const secret = process.env.SECRET;

  if (!secret) {
    throw new Error("SECRET Key is missing");
  }

  if (!authorizationHeader) {
    return res.status(401).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });
  }

  const token = authorizationHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });
  }

  let decoded_jwt: jwt.JwtPayload;

  try {
    decoded_jwt = jwt.verify(token, secret) as JwtPayload;
  } catch (error) {
    const response = res.status(401).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });

    return res.status(401).json(response);
  }

  const payload = decoded_jwt;

  if (!payload) {
    const response = res.status(401).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });

    return res.status(401).json(response);
  }

  const userId = payload.userId;
  const role = payload.role;

  req.user = { userId, role };
  next();
};
