// src/app/admin/page.tsx
// Simple admin dashboard — access at /admin?secret=fps-admin-2024
// NOT protected by middleware in this starter — add auth before deploying publicly.

import { prisma } from "@/lib/prisma";
import { formatDate, formatBorough, formatStatus } from "@/lib/utils";
import { redirect } from "next/navigation";
import Link from "next/link";
import type { QuoteRequest } from "@prisma/client";

interface AdminPageProps {
  searchParams: { secret?: string; status?: string };
}

function parseServices(raw: string): string[] {
  try {
    return JSON.parse(raw);
  } catch {
    return [raw];
  }
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    NEW: "bg-blue-100 text-blue-800",
    CONTACTED: "bg-yellow-100 text-yellow-800",
    QUOTED: "bg-purple-100 text-purple-800",
    WON: "bg-green-100 text-green-800",
    LOST: "bg-red-100 text-red-800",
  };
  const fmt = formatStatus(status);
  return (
    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${colors[status] ?? "bg-gray-100 text-gray-700"}`}>
      {fmt.label}
    </span>
  );
}

function LeadRow({ lead }: { lead: QuoteRequest }) {
  const services = parseServices(lead.services);
  return (
    <tr className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
      <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">
        #{lead.id}
      </td>
      <td className="px-4 py-3">
        <div className="font-medium text-slate-800 text-sm">{lead.name}</div>
        {lead.company && (
          <div className="text-slate-400 text-xs">{lead.company}</div>
        )}
      </td>
      <td className="px-4 py-3">
        <div className="text-sm text-slate-600">{lead.email}</div>
        <div className="text-xs text-slate-400">{lead.phone}</div>
      </td>
      <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">
        {formatBorough(lead.borough)}
      </td>
      <td className="px-4 py-3 text-sm text-slate-600 text-center">
        {lead.properties}
      </td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap gap-1">
          {services.map((s: string) => (
            <span key={s} className="bg-cyan-50 text-cyan-700 text-[10px] px-1.5 py-0.5 rounded font-medium">
              {s}
            </span>
          ))}
        </div>
      </td>
      <td className="px-4 py-3">
        <StatusBadge status={lead.status} />
      </td>
      <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">
        {formatDate(lead.createdAt)}
      </td>
      <td className="px-4 py-3">
        {lead.message && (
          <p className="text-xs text-slate-500 max-w-xs line-clamp-2">{lead.message}</p>
        )}
      </td>
    </tr>
  );
}

export default async function AdminPage({ searchParams }: AdminPageProps) {
  // Guard: redirect if wrong/missing secret
  if (searchParams.secret !== process.env.ADMIN_SECRET) {
    redirect("/");
  }

  const statusFilter = searchParams.status;
  const where = statusFilter ? { status: statusFilter as never } : {};

  const [leads, counts] = await Promise.all([
    prisma.quoteRequest.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.quoteRequest.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const total = leads.length;
  const statusCounts = Object.fromEntries(
    counts.map((c) => [c.status, c._count.status])
  );

  const statuses = ["NEW", "CONTACTED", "QUOTED", "WON", "LOST"];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-slate-800">
              Full Pool Solutions — Lead Admin
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              {total} {statusFilter ? `${statusFilter.toLowerCase()} ` : ""}leads
              {statusFilter && (
                <Link
                  href={`/admin?secret=${searchParams.secret}`}
                  className="ml-2 text-blue-500 hover:underline"
                >
                  clear filter
                </Link>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-red-50 text-red-600 text-xs px-2.5 py-1 rounded-full font-medium border border-red-100">
              🔒 Admin — do not share this URL
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-6 space-y-6">
        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {statuses.map((s) => {
            const fmt = formatStatus(s);
            return (
              <Link
                key={s}
                href={`/admin?secret=${searchParams.secret}&status=${s}`}
                className={`bg-white rounded-lg border p-4 hover:shadow-elev-2 transition-all ${
                  statusFilter === s ? "border-blue-400 ring-1 ring-blue-300" : "border-slate-200"
                }`}
              >
                <div className="text-2xl font-bold text-slate-800">
                  {statusCounts[s] ?? 0}
                </div>
                <div className={`text-xs font-medium mt-1 ${fmt.color.split(" ")[1]}`}>
                  {fmt.label}
                </div>
              </Link>
            );
          })}
        </div>

        {/* API note */}
        <div className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 text-xs text-blue-700 font-sans">
          <strong>JSON API:</strong>{" "}
          <code className="bg-blue-100 px-1.5 py-0.5 rounded">
            GET /api/admin/leads?secret={process.env.ADMIN_SECRET ?? "YOUR_SECRET"}
          </code>{" "}
          — also accepts{" "}
          <code className="bg-blue-100 px-1.5 py-0.5 rounded">?status=NEW</code>,{" "}
          <code className="bg-blue-100 px-1.5 py-0.5 rounded">?page=1</code>,{" "}
          <code className="bg-blue-100 px-1.5 py-0.5 rounded">?limit=50</code>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-elev-1 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[900px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Email / Phone
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Borough
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Props
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Services
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Received
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-12 text-center text-slate-400 text-sm">
                      No leads yet.{" "}
                      <Link href="/#quote" className="text-blue-500 hover:underline">
                        Submit a test quote
                      </Link>{" "}
                      to see it appear here.
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => <LeadRow key={lead.id} lead={lead} />)
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-slate-400 text-center">
          To update lead status, use the API:{" "}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded">
            PATCH /api/admin/leads
          </code>{" "}
          with{" "}
          <code className="bg-slate-100 px-1.5 py-0.5 rounded">
            {`{ id, status, notes }`}
          </code>
        </p>
      </div>
    </div>
  );
}
