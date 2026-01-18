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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { categoryLabels, users, statusLabels } from "@/lib/mock-data";
import type { Asset } from "@/lib/types";

interface AssetFormProps {
  asset?: Asset;
}

const physicalCategories = ["LAPTOP", "MONITOR", "PRINTER", "PHONE"];
const digitalCategories = ["SAAS", "LICENSE", "DOMAIN", "SSL"];

export function AssetForm({ asset }: AssetFormProps) {
  const router = useRouter();
  const [assetType, setAssetType] = useState<"PHYSICAL" | "DIGITAL">(
    asset?.type || "PHYSICAL"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In real implementation, this would call an API
    router.push("/assets");
  };

  const categories =
    assetType === "PHYSICAL" ? physicalCategories : digitalCategories;

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">자산 유형</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs
                value={assetType}
                onValueChange={(v) => setAssetType(v as "PHYSICAL" | "DIGITAL")}
              >
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="PHYSICAL">유형 자산</TabsTrigger>
                  <TabsTrigger value="DIGITAL">무형 자산</TabsTrigger>
                </TabsList>
                <TabsContent value="PHYSICAL" className="mt-4">
                  <p className="text-sm text-muted-foreground">
                    PC, 노트북, 모니터, 사무용품 등 물리적인 자산을 등록합니다.
                  </p>
                </TabsContent>
                <TabsContent value="DIGITAL" className="mt-4">
                  <p className="text-sm text-muted-foreground">
                    SaaS 구독, 라이선스, 도메인, SSL 인증서 등 디지털 자산을
                    등록합니다.
                  </p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">기본 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    자산명 <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="예: MacBook Pro 16인치"
                    defaultValue={asset?.name}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">
                    카테고리 <span className="text-destructive">*</span>
                  </Label>
                  <Select defaultValue={asset?.category}>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="카테고리 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {categoryLabels[cat] || cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="managementNumber">관리번호</Label>
                  <Input
                    id="managementNumber"
                    placeholder="자동 생성됩니다"
                    defaultValue={asset?.managementNumber}
                    disabled
                  />
                  <p className="text-xs text-muted-foreground">
                    관리번호는 자동으로 생성됩니다.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serialNumber">시리얼 번호</Label>
                  <Input
                    id="serialNumber"
                    placeholder="제품 시리얼 번호"
                    defaultValue={asset?.serialNumber}
                  />
                </div>
              </div>

              {assetType === "PHYSICAL" && (
                <>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="modelName">모델명</Label>
                      <Input
                        id="modelName"
                        placeholder="예: MacBook Pro 16&quot; M3 Max"
                        defaultValue={asset?.modelName}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">위치</Label>
                      <Input
                        id="location"
                        placeholder="예: 본사 3층"
                        defaultValue={asset?.location}
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="description">메모</Label>
                <Textarea
                  id="description"
                  placeholder="추가 정보나 메모를 입력하세요"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">구매 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="purchaseDate">취득일</Label>
                  <Input
                    id="purchaseDate"
                    type="date"
                    defaultValue={
                      asset?.purchaseDate?.toISOString().split("T")[0]
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="purchasePrice">취득가 (원)</Label>
                  <Input
                    id="purchasePrice"
                    type="number"
                    placeholder="0"
                    defaultValue={asset?.purchasePrice}
                  />
                </div>
              </div>

              {assetType === "PHYSICAL" && (
                <div className="space-y-2">
                  <Label htmlFor="depreciationYears">감가상각 내용연수 (년)</Label>
                  <Select defaultValue={asset?.depreciationYears?.toString()}>
                    <SelectTrigger id="depreciationYears">
                      <SelectValue placeholder="내용연수 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((year) => (
                        <SelectItem key={year} value={year.toString()}>
                          {year}년
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {assetType === "DIGITAL" && (
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="subscriptionCycle">결제 주기</Label>
                    <Select defaultValue={asset?.subscriptionCycle}>
                      <SelectTrigger id="subscriptionCycle">
                        <SelectValue placeholder="결제 주기 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MONTHLY">월간</SelectItem>
                        <SelectItem value="YEARLY">연간</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="renewalDate">갱신/만료일</Label>
                    <Input
                      id="renewalDate"
                      type="date"
                      defaultValue={
                        asset?.renewalDate?.toISOString().split("T")[0]
                      }
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">상태 및 할당</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="status">상태</Label>
                <Select defaultValue={asset?.status || "AVAILABLE"}>
                  <SelectTrigger id="status">
                    <SelectValue placeholder="상태 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(statusLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentUser">담당자</Label>
                <Select defaultValue={asset?.currentUserId}>
                  <SelectTrigger id="currentUser">
                    <SelectValue placeholder="담당자 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.name} ({user.departmentName})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium">저장</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "저장 중..." : asset ? "수정하기" : "등록하기"}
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
