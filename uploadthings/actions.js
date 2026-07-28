// app/actions.js
"use server";
import { prisma } from "../lib/db";
import bcrypt from "bcryptjs";

export async function signupUser(formData) {
  const username = formData.get("username");
  const email = formData.get("email");
  const password = formData.get("password");
  const profileImg = formData.get("profileImg");

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await prisma.users.create({
      data: { username, email, password: hashedPassword, profileImg },
    });
    return { success: true };
  } catch (error) {
    console.error("Signup error:", error);
    return { success: false, error: "Registration failed." };
  }
}