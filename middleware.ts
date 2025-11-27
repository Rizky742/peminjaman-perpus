import { NextRequest } from "next/server";
import authConfig from "./auth.config";
import NextAuth from "next-auth";
export const runtime = "nodejs";
// Use only one of the two middleware options below
// 1. Use middleware directly
// export const { auth: middleware } = NextAuth(authConfig)

// 2. Wrapped middleware option
// const { auth } = NextAuth(authConfig);
import { auth } from "@/auth";
export default auth(async function middleware(req: NextRequest) {
  const session = await auth();
  console.log(session?.user.email);
  // Your custom middleware logic goes here
});
