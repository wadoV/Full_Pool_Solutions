// src/app/api/quotes/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { quoteRequestSchema } from "@/lib/validations";
import { ZodError } from "zod";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate input
    const parsed = quoteRequestSchema.parse(body);

    // Save to DB — serialize services array to JSON string for SQLite
    const record = await prisma.quoteRequest.create({
      data: {
        name: parsed.name,
        email: parsed.email,
        phone: parsed.phone,
        company: parsed.company ?? null,
        borough: parsed.borough,
        properties: parsed.properties,
        poolType: parsed.poolType,
        poolSize: parsed.poolSize ?? null,
        services: JSON.stringify(parsed.services),
        message: parsed.message ?? null,
        status: "NEW",
      },
    });

    return NextResponse.json(
      { success: true, id: record.id },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: err.flatten().fieldErrors },
        { status: 400 }
      );
    }

    console.error("[POST /api/quotes] Error:", err);
    return NextResponse.json(
      { error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}

// GET — basic count (for health checks; full data only via admin route)
export async function GET() {
  const count = await prisma.quoteRequest.count();
  return NextResponse.json({ total: count });
}
