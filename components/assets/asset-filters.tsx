"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, LayoutGrid, List } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { categoryLabels, statusLabels } from "@/lib/mock-data";
import { useState } from "react";

export function AssetFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const currentType = searchParams.get("type") || "all";
  const currentStatus = searchParams.get("status") || "all";
  const currentCategory = searchParams.get("category") || "all";

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/assets?${params.toString()}`);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="자산명, 관리번호로 검색..."
            className="pl-9 bg-secondary border-0"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Select value={currentType} onValueChange={(v) => updateFilter("type", v)}>
            <SelectTrigger className="w-[130px] bg-secondary border-0">
              <SelectValue placeholder="자산 유형" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체 유형</SelectItem>
              <SelectItem value="physical">유형 자산</SelectItem>
              <SelectItem value="digital">무형 자산</SelectItem>
            </SelectContent>
          </Select>

          <Select value={currentCategory} onValueChange={(v) => updateFilter("category", v)}>
            <SelectTrigger className="w-[140px] bg-secondary border-0">
              <SelectValue placeholder="카테고리" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체 카테고리</SelectItem>
              {Object.entries(categoryLabels).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={currentStatus} onValueChange={(v) => updateFilter("status", v)}>
            <SelectTrigger className="w-[120px] bg-secondary border-0">
              <SelectValue placeholder="상태" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체 상태</SelectItem>
              {Object.entries(statusLabels).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" className="hidden md:flex bg-transparent">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>

          <ToggleGroup
            type="single"
            value={viewMode}
            onValueChange={(v) => v && setViewMode(v as "list" | "grid")}
            className="hidden md:flex"
          >
            <ToggleGroupItem value="list" aria-label="목록 보기">
              <List className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="grid" aria-label="그리드 보기">
              <LayoutGrid className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
    </div>
  );
}
