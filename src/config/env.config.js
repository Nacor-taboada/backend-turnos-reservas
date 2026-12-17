import dotenv from "dotenv";

dotenv.config();

const requiredVars = ["PORT", "NODE_ENV"];

for (const name of requiredVars) {
  if (!process.env[name]) {
    throw new Error(`${name} is required`);
  }
}

export const config = {
  port: Number(process.env.PORT),
  nodeEnv: process.env.NODE_ENV
};