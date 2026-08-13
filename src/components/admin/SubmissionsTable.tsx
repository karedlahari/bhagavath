"use client";

import { useState } from "react";
import { formatDate } from "@/lib/utils";

type Status = "NEW" | "CONTACTED" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";

const STATUS_COLORS: Record<Status, string> = {
  NEW: "rgba(251,191,36,0.15)",
  CONTACTED: "rgba(59,130,246,0.15)",
  IN_PROGRESS: "rgba(168,85,247,0.15)",
  COMPLETED: "rgba(34,197,94,0.15)",
  ARCHIVED: "rgba(107,114,128,0.15)",
};
const STATUS_TEXT: Record<Status, string> = {
  NEW: "#fbbf24", CONTACTED: "#60a5fa", IN_PROGRESS: "#c084fc",
  COMPLETED: "#4ade80", ARCHIVED: "#9ca3af",
};

interface Row {
  id: string;
  referenceId: string;
  createdAt: string;
  status: Status;
  [key: string]: unknown;
}

interface Column { key: string; label: string; }

interface SubmissionsTableProps {
  rows: Row[];
  columns: Column[];
  type: string;
  onStatusChange?: (id: string, status: Status) => void;
}

export function SubmissionsTable({ rows, columns, type, onStatusChange }: SubmissionsTableProps) {
  const [selected, setSelected] = useState<Row | null>(null);

  if (rows.length === 0) {
    return (
      <div className="text-center py-20 text-white/30">
        <p className="text-4xl mb-4">📭</p>
        <p className="text-sm">No submissions yet</p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
        <table className="w-full" aria-label="Submissions table">
          <thead>
            <tr style={{ background: "rgba(13,27,75,0.8)" }}>
              {columns.map((col) => (
                <th key={col.key} className="text-left px-5 py-3.5 text-xs uppercase tracking-widest text-white/40 font-semibold whitespace-nowrap" scope="col">
                  {col.label}
                </th>
              ))}
              <th className="text-left px-5 py-3.5 text-xs uppercase tracking-widest text-white/40 font-semibold" scope="col">Status</th>
              <th className="px-5 py-3.5" scope="col"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.id}
                className="border-t border-white/5 transition-colors hover:bg-white/[0.02] cursor-pointer"
                style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}
                onClick={() => setSelected(row)}>
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-3.5 text-sm text-white/70 whitespace-nowrap">
                    {col.key === "createdAt"
                      ? formatDate(row[col.key] as string)
                      : col.key === "referenceId"
                        ? <span className="font-mono text-gold-400/80 text-xs">{String(row[col.key] ?? "")}</span>
                        : String(row[col.key] ?? "—")}
                  </td>
                ))}
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    style={{ background: STATUS_COLORS[row.status] || STATUS_COLORS.NEW, color: STATUS_TEXT[row.status] || STATUS_TEXT.NEW }}>
                    {row.status.replace(/_/g, " ")}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelected(row); }}
                    className="text-white/40 hover:text-white text-xs transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(2,8,16,0.9)", backdropFilter: "blur(8px)" }}
          onClick={() => setSelected(null)}>
          <div className="w-full max-w-2xl rounded-3xl p-8 max-h-[90vh] overflow-y-auto"
            style={{ background: "#0d1b4b", border: "1px solid rgba(200,150,44,0.2)" }}
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-gold-400 text-xs uppercase tracking-widest mb-1">Submission Detail</p>
                <h3 className="text-white text-lg font-bold" style={{ fontFamily: "'Playfair Display',serif" }}>
                  {String(selected.fullName ?? selected.name ?? "")}
                </h3>
                <p className="text-white/40 text-xs font-mono mt-1">{selected.referenceId}</p>
              </div>
              <button onClick={() => setSelected(null)}
                className="text-white/40 hover:text-white transition-colors text-2xl leading-none px-2"
                aria-label="Close">×</button>
            </div>

            {/* Status change */}
            <div className="mb-6">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-2">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {(["NEW","CONTACTED","IN_PROGRESS","COMPLETED","ARCHIVED"] as Status[]).map((s) => (
                  <button key={s}
                    onClick={() => { if (onStatusChange) onStatusChange(selected.id, s); setSelected({ ...selected, status: s }); }}
                    className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                    style={{
                      background: selected.status === s ? STATUS_COLORS[s] : "rgba(255,255,255,0.05)",
                      color: selected.status === s ? STATUS_TEXT[s] : "rgba(255,255,255,0.4)",
                      border: selected.status === s ? `1px solid ${STATUS_TEXT[s]}40` : "1px solid rgba(255,255,255,0.08)",
                    }}>
                    {s.replace(/_/g," ")}
                  </button>
                ))}
              </div>
            </div>

            {/* All fields */}
            <div className="space-y-2">
              {Object.entries(selected)
                .filter(([k]) => !["id","__v"].includes(k))
                .map(([key, val]) => (
                  <div key={key} className="flex gap-4 py-2 border-b border-white/5">
                    <span className="text-white/35 text-xs uppercase tracking-wider w-36 flex-shrink-0 pt-0.5">
                      {key.replace(/([A-Z])/g," $1").toLowerCase()}
                    </span>
                    <span className="text-white/70 text-sm break-all">
                      {key === "createdAt" || key === "updatedAt"
                        ? formatDate(String(val))
                        : val === null || val === undefined || val === ""
                          ? <span className="text-white/20 italic">—</span>
                          : String(val)}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
