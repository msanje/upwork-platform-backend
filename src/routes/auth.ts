import { Router } from "express";
import { createUser, getUser } from "../queries/users";
import jwt from "jsonwebtoken";
import { LoginUser, SignUpUser } from "../types/zod/user";
import bcrypt from "bcrypt";

const authRouter = Router();
const secretOrPrivateKey = process.env.SECRET;
const salt = 10;

// 1.
authRouter.post("/signup", async (req, res) => {
  const body = req.body;
  const { name, email, password, role, bio, skills, hourlyRate } = body;

  const user = { name, email, password, role, bio, skills, hourlyRate };

  try {
    SignUpUser.parse(user);
  } catch (error) {
    const response = {
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    };

    return res.status(400).json(response);
  }

  const hashedPassword = await bcrypt.hash(password, salt);

  let result;

  try {
    result = await createUser(
      name,
      email,
      hashedPassword,
      role ? role : "client",
      bio ? bio : null,
      skills ? skills : [],
      hourlyRate ? hourlyRate : null,
    );
  } catch (error) {
    const response = {
      success: false,
      data: null,
      error: "EMAIL_ALREADY_EXISTS",
    };

    return res.status(400).json(response);
  }

  const response = {
    success: true,
    data: result,
    error: null,
  };

  return res.status(201).json(response);
});

// 2.
authRouter.post("/login", async (req, res) => {
  const body = req.body;
  const { email, password } = body;

  const user = { email, password };

  if (!secretOrPrivateKey) {
    throw new Error("secretOrPrivateKey missing");
  }

  let loginUser;

  try {
    loginUser = LoginUser.parse(user);
  } catch (error) {
    const response = {
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    };

    return res.status(400).json(response);
  }

  let result;
  try {
    result = await getUser(email, password);
  } catch (error) {
    const response = {
      success: false,
      data: null,
      error: "INVALID_CREDENTIALS",
    };

    return res.status(400).json(response);
  }

  const decodedPassword = await bcrypt.compare(password, result.password);

  if (!decodedPassword) {
    const response = {
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    };

    return res.status(400).json(response);
  }

  const JWT_TOKEN = jwt.sign(
    {
      userId: result.id,
      role: result.role,
      email: result.email,
    },
    secretOrPrivateKey,
  );

  const finalUser = {
    id: result.id,
    name: result.name,
    email: result.email,
    role: result.role,
  };

  const response = {
    success: true,
    data: {
      token: JWT_TOKEN,
      user: finalUser,
    },
    error: null,
  };

  return res.status(200).json(response);
});

export default authRouter;
