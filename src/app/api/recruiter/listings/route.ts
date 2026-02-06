import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function GET() {
  const listings = await prisma.listing.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(listings);
}

export async function POST(request: Request) {
  const body = await request.json();
  const listing = await prisma.listing.create({ data: body });
  return NextResponse.json(listing, { status: 201 });
}
