// app/examples/auth/profile/page.tsx
'use client';

import { useAuth } from '@/lib/auth/auth-context';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProfilePage() {
  const { user, logout, loading } = useAuth();

  return (
    <ProtectedRoute>
      <div className="max-w-md mx-auto py-10">
        <Card>
          <CardHeader>
            <CardTitle>用户资料</CardTitle>
            <CardDescription>
              查看和管理您的账户信息
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {user && (
              <>
                <div className="flex justify-center mb-4">
                  {user.image ? (
                    <img
                      src={user.image || "/placeholder.svg"}
                      alt={user.name}
                      className="h-24 w-24 rounded-full"
                    />
                  ) : (
                    <div className="h-24 w-24 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl">
                      {user.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm text-muted-foreground">姓名</span>
                    <p className="font-medium">{user.name}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">电子邮箱</span>
                    <p className="font-medium">{user.email}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">用户ID</span>
                    <p className="font-medium">{user.id}</p>
                  </div>
                </div>
              </>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={() => window.history.back()}>
              返回
            </Button>
            <Button variant="destructive" onClick={logout} isLoading={loading}>
              退出登录
            </Button>
          </CardFooter>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
