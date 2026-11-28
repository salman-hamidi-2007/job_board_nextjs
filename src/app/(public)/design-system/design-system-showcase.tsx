"use client";

import { toast } from "sonner";

import { EmptyState } from "@/components/feedback/empty-state";
import { ErrorState } from "@/components/feedback/error-state";
import { LoadingState } from "@/components/feedback/loading-state";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DesignSystemShowcase() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <Badge>Shop Market tokens</Badge>
          <h1 className="text-3xl font-black tracking-tight text-navy">Design System</h1>
          <p className="max-w-2xl text-muted-foreground">
            پیش‌نمایش کامپوننت‌های پایه InternMatch با هویت بصری استخراج‌شده از Shop Market.
          </p>
        </div>
        <ThemeToggle />
      </div>

      <Tabs defaultValue="actions">
        <TabsList>
          <TabsTrigger value="actions">اقدامات</TabsTrigger>
          <TabsTrigger value="forms">فرم</TabsTrigger>
          <TabsTrigger value="feedback">بازخورد</TabsTrigger>
          <TabsTrigger value="data">داده</TabsTrigger>
        </TabsList>

        <TabsContent value="actions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>Variants اصلی دکمه</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button
                type="button"
                onClick={() => toast.success("اعلان نمونه با موفقیت نمایش داده شد.")}
              >
                Toast
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forms" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Form controls</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">ایمیل</Label>
                <Input id="email" type="email" placeholder="name@example.com" className="dir-ltr" />
              </div>
              <div className="flex items-center gap-3 pt-8">
                <Checkbox id="terms" />
                <Label htmlFor="terms">شرایط را می‌پذیرم</Label>
              </div>
              <div className="flex items-center gap-3">
                <Switch id="notify" />
                <Label htmlFor="notify">اعلان ایمیلی</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="space-y-4">
          <Alert>
            <AlertTitle>اطلاع</AlertTitle>
            <AlertDescription>این یک پیام اطلاعاتی نمونه است.</AlertDescription>
          </Alert>
          <ErrorState description="نمونه وضعیت خطا برای صفحات و فرم‌ها." />
          <EmptyState title="موردی یافت نشد" description="هنوز داده‌ای برای نمایش وجود ندارد." />
          <LoadingState />
        </TabsContent>

        <TabsContent value="data">
          <Card>
            <CardHeader>
              <CardTitle>Table</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>عنوان</TableHead>
                    <TableHead>وضعیت</TableHead>
                    <TableHead>نوع</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>کارآموزی فرانت‌اند</TableCell>
                    <TableCell>
                      <Badge>published</Badge>
                    </TableCell>
                    <TableCell>internship</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>پروژه UI</TableCell>
                    <TableCell>
                      <Badge variant="secondary">draft</Badge>
                    </TableCell>
                    <TableCell>project</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Separator />
      <p className="text-sm text-muted-foreground">
        این صفحه index نمی‌شود و فقط برای بازبینی داخلی است.
      </p>
    </main>
  );
}
