import jwt from "jsonwebtoken";

export type AuthPayload = {
  sub: string;
  email: string;
};

const getSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return secret;
};

export const signAccessToken = (payload: AuthPayload) =>
  jwt.sign(payload, getSecret(), {
    algorithm: "HS256",
    expiresIn: "7d"
  });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, getSecret()) as AuthPayload;
