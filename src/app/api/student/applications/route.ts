import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function GET() {
  const applications = await prisma.application.findMany({
    include: { listing: true },
    orderBy: { updatedAt: "desc" }
  });
  return NextResponse.json(applications);
}
