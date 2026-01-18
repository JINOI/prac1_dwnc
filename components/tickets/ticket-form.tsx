"use client";

import React from "react"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { assets, ticketTypeLabels, categoryLabels } from "@/lib/mock-data";

export function TicketForm() {
  const router = useRouter();
  const [ticketType, setTicketType] = useState<string>("NEW_REQUEST");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In real implementation, this would call an API
    router.push("/tickets");
  };

  const availableAssets = assets.filter(
    (a) => a.currentUserId || ticketType !== "RETURN"
  );

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">요청 유형</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={ticketType}
                onValueChange={setTicketType}
                className="grid grid-cols-3 gap-4"
              >
                {Object.entries(ticketTypeLabels).map(([key, label]) => (
                  <div key={key}>
                    <RadioGroupItem
                      value={key}
                      id={key}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={key}
                      className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-secondary p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                    >
                      <span className="text-sm font-medium">{label}</span>
                      <span className="text-xs text-muted-foreground mt-1">
                        {key === "NEW_REQUEST" && "새 자산 요청"}
                        {key === "REPAIR" && "수리/점검 요청"}
                        {key === "RETURN" && "자산 반납"}
                      </span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">요청 내용</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">
                  제목 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="요청 제목을 입력하세요"
                  required
                />
              </div>

              {(ticketType === "REPAIR" || ticketType === "RETURN") && (
                <div className="space-y-2">
                  <Label htmlFor="asset">관련 자산</Label>
                  <Select>
                    <SelectTrigger id="asset">
                      <SelectValue placeholder="자산 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableAssets.map((asset) => (
                        <SelectItem key={asset.id} value={asset.id}>
                          {asset.name} ({asset.managementNumber})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {ticketType === "NEW_REQUEST" && (
                <div className="space-y-2">
                  <Label htmlFor="category">요청 자산 카테고리</Label>
                  <Select>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="카테고리 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(categoryLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="description">
                  상세 내용 <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="description"
                  placeholder="요청 내용을 상세히 작성해주세요"
                  rows={6}
                  required
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">우선순위</CardTitle>
            </CardHeader>
            <CardContent>
              <Select defaultValue="MEDIUM">
                <SelectTrigger>
                  <SelectValue placeholder="우선순위 선택" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LOW">낮음</SelectItem>
                  <SelectItem value="MEDIUM">보통</SelectItem>
                  <SelectItem value="HIGH">높음</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground mt-2">
                긴급한 요청의 경우 &apos;높음&apos;을 선택해주세요.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">제출</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "제출 중..." : "티켓 생성"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => router.back()}
              >
                취소
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
