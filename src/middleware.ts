import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? "dev-secret");

export async function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/dashboard")) return NextResponse.next();

  const token = request.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) return NextResponse.redirect(new URL("/auth", request.url));

  try {
    const { payload } = await jwtVerify(token, secret);
    const role = payload.role as string;

    if (request.nextUrl.pathname.startsWith("/dashboard/student") && role !== "STUDENT" && role !== "ADMIN") {
      return NextResponse.redirect(new URL("/auth", request.url));
    }

    if (request.nextUrl.pathname.startsWith("/dashboard/recruiter") && role !== "RECRUITER" && role !== "ADMIN") {
      return NextResponse.redirect(new URL("/auth", request.url));
    }

    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/auth", request.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*"]
};
