import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { hashPassword } from "@/lib/auth/password";

export async function POST(request: Request) {
  const body = await request.json();
  const hashed = await hashPassword(body.password);

  const user = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      password: hashed,
      role: body.role
    }
  });

  return NextResponse.json({ id: user.id, email: user.email, role: user.role }, { status: 201 });
}
