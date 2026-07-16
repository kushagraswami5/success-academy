"use client";

import { useEffect, useState, useCallback, useRef } from "react";

import { AdmissionRow } from "./lib/types";
import { columns } from "./lib/columns";
import { DataTable } from "./components/data-table";
import { TableToolbar } from "./components/table-toolbar";
import { getAdmissions } from "./actions";

export function AdmissionsPage() {
  const [data, setData] = useState<AdmissionRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [exam, setExam] = useState("ALL");

  const [debouncedSearch, setDebouncedSearch] = useState("");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1);
    }, 400);
  }, []);

  const handleStatusChange = useCallback((value: string) => {
    setStatus(value);
    setPage(1);
  }, []);

  const handleExamChange = useCallback((value: string) => {
    setExam(value);
    setPage(1);
  }, []);

  const handleClearAll = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setStatus("ALL");
    setExam("ALL");
    setPage(1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function fetchData() {
      setLoading(true);
      try {
        const result = await getAdmissions({
          search: debouncedSearch,
          status,
          exam,
          page,
          pageSize,
        });
        if (!cancelled) {
          setData(result.leads as AdmissionRow[]);
          setTotal(result.total);
        }
      } catch {
        if (!cancelled) {
          setData([]);
          setTotal(0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchData();
    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, status, exam, page, pageSize]);

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Admissions
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage all student inquiries and track their admission journey
        </p>
      </div>

      <TableToolbar
        search={search}
        status={status}
        exam={exam}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
        onExamChange={handleExamChange}
        onClearAll={handleClearAll}
      />

      <DataTable
        columns={columns}
        data={data}
        page={page}
        pageSize={pageSize}
        total={total}
        loading={loading}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
      />
    </div>
  );
}
