"use client";

import { ColumnDef } from "@tanstack/react-table";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import {
  MoreHorizontal,
  Eye,
  Pencil,
  Phone,
  Trash2,
} from "lucide-react";

import { AdmissionRow } from "./types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LEAD_STATUS_LABELS,
  LEAD_STATUS_COLORS,
  EXAM_LABELS,
  EXAM_COLORS,
} from "@/lib/constants";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatPhone(phone: string) {
  if (phone.length === 10) {
    return `${phone.slice(0, 5)}-${phone.slice(5)}`;
  }
  return phone;
}

export const columns: ColumnDef<AdmissionRow>[] = [
  {
    accessorKey: "name",
    header: "Student",
    cell: ({ row }) => {
      const lead = row.original;
      return (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-semibold text-white">
            {getInitials(lead.name)}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate">{lead.name}</p>
            <p className="text-xs text-muted-foreground truncate">
              {lead.email || "No email"}
            </p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ row }) => (
      <span className="font-mono text-sm text-foreground">
        {formatPhone(row.original.phone)}
      </span>
    ),
  },
  {
    accessorKey: "exam",
    header: "Exam",
    cell: ({ row }) => {
      const exam = row.original.exam;
      return (
        <Badge
          className={EXAM_COLORS[exam]}
          variant="outline"
        >
          {EXAM_LABELS[exam]}
        </Badge>
      );
    },
  },
  {
    accessorKey: "city",
    header: "City",
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {row.original.city || "—"}
      </span>
    ),
  },
  {
    accessorKey: "source",
    header: "Source",
    cell: ({ row }) => {
      const source = row.original.source;
      if (!source) return <span className="text-muted-foreground">—</span>;
      return (
        <Badge variant="outline" className="text-muted-foreground">
          {source}
        </Badge>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;
      return (
        <Badge
          className={LEAD_STATUS_COLORS[status]}
          variant="outline"
        >
          {LEAD_STATUS_LABELS[status]}
        </Badge>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {formatDistanceToNow(new Date(row.original.createdAt), {
          addSuffix: true,
        })}
      </span>
    ),
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const lead = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
              <span className="sr-only">Actions</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem asChild>
              <Link href={`/admin/admissions/${lead.id}`} className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                View Details
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-2">
              <Pencil className="h-4 w-4" />
              Edit Status
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Call Student
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="flex items-center gap-2 text-red-600 focus:text-red-600 focus:bg-red-50">
              <Trash2 className="h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
