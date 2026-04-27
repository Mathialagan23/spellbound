import bcrypt from "bcryptjs";
import { connectDb } from "../config/db";
import { env } from "../config/env";
import { UserModel } from "../models/User";

async function seedAdmin() {
  await connectDb();

  const existing = await UserModel.findOne({ email: env.adminEmail.toLowerCase() });
  if (existing) {
    // eslint-disable-next-line no-console
    console.log("Admin user already exists");
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(env.adminPassword, 12);
  await UserModel.create({
    email: env.adminEmail.toLowerCase(),
    passwordHash,
    role: "admin",
  });

  // eslint-disable-next-line no-console
  console.log("Admin user seeded successfully");
  process.exit(0);
}

seedAdmin().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Failed to seed admin", error);
  process.exit(1);
});
