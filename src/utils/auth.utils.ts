import { jwtDecrypt } from "jose";

export const verifyNextAuthToken = async (token: string) => {
  const secret = new TextEncoder().encode(process.env.NEXTAUTH_SECRET);

  const { payload } = await jwtDecrypt(token, secret);

  return payload;
};
