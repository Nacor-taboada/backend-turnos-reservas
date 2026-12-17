import dotenv from "dotenv";

dotenv.config();

const requiredVars = ["PORT", "NODE_ENV"];

for (const name of requiredVars) {
  if (!process.env[name]) {
    throw new Error(`Falta la variable de entorno: ${name}`);
  }
}

const port = Number(process.env.PORT);

if (!Number.isInteger(port) || port <= 0) {
  throw new Error("PORT debe ser un número entero positivo");
}

const validEnvs = ["development", "production", "test"];

if (!validEnvs.includes(process.env.NODE_ENV)) {
  throw new Error(`NODE_ENV debe ser uno de: ${validEnvs.join(", ")}`);
}

export const config = {
  port,
  nodeEnv: process.env.NODE_ENV,
};