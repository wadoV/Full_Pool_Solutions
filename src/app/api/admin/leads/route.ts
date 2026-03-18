// src/app/api/admin/leads/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function isAuthorized(req: NextRequest): boolean {
  // Check Authorization header: Bearer <secret>
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.replace("Bearer ", "").trim();
  if (token === process.env.ADMIN_SECRET) return true;

  // Also accept ?secret= query param (for easy browser testing)
  const secret = req.nextUrl.searchParams.get("secret");
  if (secret === process.env.ADMIN_SECRET) return true;

  return false;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const status = searchParams.get("status");
  const page = parseInt(searchParams.get("page") ?? "1", 10);
  const limit = parseInt(searchParams.get("limit") ?? "50", 10);
  const skip = (page - 1) * limit;

  const where = status ? { status: status as never } : {};

  const [leads, total] = await Promise.all([
    prisma.quoteRequest.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.quoteRequest.count({ where }),
  ]);

  // Parse services JSON string back to array for the response
  const leadsWithParsedServices = leads.map((l) => ({
    ...l,
    services: (() => {
      try {
        return JSON.parse(l.services);
      } catch {
        return [l.services];
      }
    })(),
  }));

  return NextResponse.json({
    leads: leadsWithParsedServices,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}

// PATCH — update lead status
export async function PATCH(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { id, status, notes } = body;

  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const updated = await prisma.quoteRequest.update({
    where: { id: Number(id) },
    data: {
      ...(status && { status }),
      ...(notes !== undefined && { notes }),
    },
  });

  return NextResponse.json({ success: true, lead: updated });
}
