"use client";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LEAD_STATUS_OPTIONS, EXAM_OPTIONS } from "@/lib/constants";

interface TableToolbarProps {
  search: string;
  status: string;
  exam: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onExamChange: (value: string) => void;
  onClearAll: () => void;
}

export function TableToolbar({
  search,
  status,
  exam,
  onSearchChange,
  onStatusChange,
  onExamChange,
  onClearAll,
}: TableToolbarProps) {
  const hasActiveFilters = search || (status && status !== "ALL") || (exam && exam !== "ALL");

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Select value={status} onValueChange={onStatusChange}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent>
            {LEAD_STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={exam} onValueChange={onExamChange}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="All Exams" />
          </SelectTrigger>
          <SelectContent>
            {EXAM_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              {status && status !== "ALL" && (
                <Badge variant="secondary" className="gap-1 pr-1.5">
                  {LEAD_STATUS_OPTIONS.find((o) => o.value === status)?.label}
                  <button
                    onClick={() => onStatusChange("ALL")}
                    className="ml-0.5 rounded-full p-0.5 hover:bg-muted"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {exam && exam !== "ALL" && (
                <Badge variant="secondary" className="gap-1 pr-1.5">
                  {EXAM_OPTIONS.find((o) => o.value === exam)?.label}
                  <button
                    onClick={() => onExamChange("ALL")}
                    className="ml-0.5 rounded-full p-0.5 hover:bg-muted"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearAll}
              className="h-7 text-xs"
            >
              Clear all
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
