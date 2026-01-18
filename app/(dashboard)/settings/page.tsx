import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { currentCompany, currentUser } from "@/lib/mock-data";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">설정</h1>
        <p className="text-muted-foreground">
          계정 및 시스템 설정을 관리합니다.
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile">프로필</TabsTrigger>
          <TabsTrigger value="company">회사 정보</TabsTrigger>
          <TabsTrigger value="notifications">알림</TabsTrigger>
          <TabsTrigger value="security">보안</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>프로필 정보</CardTitle>
              <CardDescription>
                개인 정보를 수정합니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">이름</Label>
                  <Input id="name" defaultValue={currentUser.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input id="email" defaultValue={currentUser.email} disabled />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">부서</Label>
                <Input id="department" defaultValue={currentUser.departmentName} disabled />
              </div>
              <div className="flex justify-end">
                <Button>저장</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="company">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>회사 정보</CardTitle>
              <CardDescription>
                회사 기본 정보를 수정합니다. (관리자 전용)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">회사명</Label>
                <Input id="companyName" defaultValue={currentCompany.name} />
              </div>
              <Separator />
              <div className="space-y-2">
                <Label>구독 플랜</Label>
                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                  <div>
                    <p className="font-medium">Pro 플랜</p>
                    <p className="text-sm text-muted-foreground">
                      월 99,000원 / 최대 50명
                    </p>
                  </div>
                  <Button variant="outline">플랜 변경</Button>
                </div>
              </div>
              <div className="flex justify-end">
                <Button>저장</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>알림 설정</CardTitle>
              <CardDescription>
                알림 수신 방법을 설정합니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>이메일 알림</Label>
                  <p className="text-sm text-muted-foreground">
                    중요한 업데이트를 이메일로 받습니다.
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>라이선스 만료 알림</Label>
                  <p className="text-sm text-muted-foreground">
                    라이선스 만료 30일/7일 전 알림을 받습니다.
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>티켓 알림</Label>
                  <p className="text-sm text-muted-foreground">
                    새 티켓 및 상태 변경 알림을 받습니다.
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Slack 연동</Label>
                  <p className="text-sm text-muted-foreground">
                    Slack 채널로 알림을 받습니다.
                  </p>
                </div>
                <Button variant="outline" size="sm">연동하기</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>보안 설정</CardTitle>
              <CardDescription>
                계정 보안을 관리합니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>비밀번호 변경</Label>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input type="password" placeholder="현재 비밀번호" />
                  <Input type="password" placeholder="새 비밀번호" />
                </div>
                <Button variant="outline" className="mt-2 bg-transparent">비밀번호 변경</Button>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>2단계 인증 (2FA)</Label>
                  <p className="text-sm text-muted-foreground">
                    추가 보안을 위해 2단계 인증을 활성화합니다.
                  </p>
                </div>
                <Switch />
              </div>
              <Separator />
              <div className="space-y-2">
                <Label className="text-destructive">위험 구역</Label>
                <p className="text-sm text-muted-foreground">
                  계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다.
                </p>
                <Button variant="destructive" size="sm">
                  계정 삭제
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
