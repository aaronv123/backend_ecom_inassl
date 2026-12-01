import { randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";
import User from "../models/users.js";

const scryptAsync = promisify(scrypt);

export async function registerUser(req, res, next) {
  const { fullName, email, storeName, password } = req.body ?? {};

  if (
    typeof fullName !== "string" ||
    !fullName.trim() ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof storeName !== "string" ||
    !storeName.trim() ||
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 128
  ) {
    return res.status(400).json({
      message: "Full name, email, store name, and a password of 8 to 128 characters are required.",
    });
  }

  try {
    const passwordSalt = randomBytes(16).toString("hex");
    const passwordHash = (
      await scryptAsync(password, passwordSalt, 64)
    ).toString("hex");

    const user = await User.create({
      fullName,
      email,
      storeName,
      passwordSalt,
      passwordHash,
    });

    res.status(201).json({
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        storeName: user.storeName,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
}
