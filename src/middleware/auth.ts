import jwt from "jsonwebtoken";
import "dotenv/config";

export const middleware = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  const secret = process.env.SECRET;

  if (!secret) {
    throw new Error("SECRET Key is missing");
  }

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });
  }

  const parts = authHeader.split(" ");

  if (parts[0] !== "Bearer" || parts.length !== 2) {
    return res.status(401).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });
  }

  const token = parts[1];

  try {
    const payload = jwt.verify(token, secret) as {
      userId: string;
      role: "client" | "freelancer";
    };

    req.user = { userId: payload.userId, role: payload.role };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      data: null,
      error: "UNAUTHORIZED",
    });
  }
};
