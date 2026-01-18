import React from "react"
import { Package } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:flex-1 bg-secondary items-center justify-center p-8">
        <div className="max-w-md space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Package className="h-7 w-7 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold">AssetFlow</span>
          </div>
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-balance">
              기업 자산관리의 새로운 기준
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              유형/무형 자산을 통합 관리하고, 효율적인 자산 라이프사이클 관리로
              비용을 절감하세요. QR 코드 기반 자산 추적과 스마트한 알림 시스템으로
              업무 효율을 높여드립니다.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">도입 기업</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">50,000+</p>
              <p className="text-sm text-muted-foreground">관리 자산</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">99.9%</p>
              <p className="text-sm text-muted-foreground">서비스 가동률</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">4.9/5</p>
              <p className="text-sm text-muted-foreground">고객 만족도</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
