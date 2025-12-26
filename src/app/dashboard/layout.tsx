"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  LayoutDashboard,
  Settings,
  BarChart3,
  Newspaper,
  Users,
  FileText,
  HelpCircle,
  Bell,
  LogOut,
  Menu,
  Shield,
  PieChart
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-border bg-card sticky top-0 h-screen">
        <div className="flex h-16 items-center border-b border-border px-6">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="font-bold text-primary-foreground">A</span>
            </div>
            <span className="font-bold text-lg">AdminPanel</span>
          </Link>
        </div>
        
        <div className="flex-1 overflow-auto py-6">
          <div className="px-4 space-y-1">
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Main
            </p>
            <NavItem href="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />}>
              Dashboard
            </NavItem>
            <NavItem href="/dashboard/management" icon={<Users className="h-4 w-4" />}>
              Management
            </NavItem>
            <NavItem href="/dashboard/statistics" icon={<BarChart3 className="h-4 w-4" />}>
              Statistics
            </NavItem>
            <NavItem href="/dashboard/reports" icon={<PieChart className="h-4 w-4" />}>
              Reports
            </NavItem>
          </div>
          
          <Separator className="my-4" />
          
          <div className="px-4 space-y-1">
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Content
            </p>
            <NavItem href="/news" icon={<Newspaper className="h-4 w-4" />}>
              News
            </NavItem>
            <NavItem href="/pages" icon={<FileText className="h-4 w-4" />}>
              Pages
            </NavItem>
            <NavItem href="/media" icon={<Shield className="h-4 w-4" />}>
              Media Library
            </NavItem>
          </div>
          
          <Separator className="my-4" />
          
          <div className="px-4 space-y-1">
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              System
            </p>
            <NavItem href="/settings" icon={<Settings className="h-4 w-4" />}>
              Settings
            </NavItem>
            <NavItem href="/help" icon={<HelpCircle className="h-4 w-4" />}>
              Help & Support
            </NavItem>
          </div>
        </div>
        
        <div className="border-t border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src="/avatar.jpg" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">John Doe</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-muted-foreground hover:text-foreground"
              onClick={() => router.push("/")}
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <div className="flex h-full flex-col border-r border-border bg-card">
                 <div className="flex h-16 items-center border-b border-border px-6">
                    <span className="font-bold text-lg">AdminPanel</span>
                 </div>
                 <div className="p-4 space-y-1">
                    <NavItem href="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />}>Dashboard</NavItem>
                    <NavItem href="/dashboard/management" icon={<Users className="h-4 w-4" />}>Management</NavItem>
                    <NavItem href="/dashboard/statistics" icon={<BarChart3 className="h-4 w-4" />}>Statistics</NavItem>
                    <NavItem href="/dashboard/reports" icon={<PieChart className="h-4 w-4" />}>Reports</NavItem>
                 </div>
              </div>
            </SheetContent>
          </Sheet>
          
          <div className="flex flex-1 items-center justify-between">
            <div className="hidden md:block">
              <h1 className="text-lg font-semibold">Dashboard Overview</h1>
              <p className="text-sm text-muted-foreground">
                Welcome back! Here's what's happening today.
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon"
                className="relative"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-destructive"></span>
              </Button>
              
              <div className="hidden md:flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/avatar.jpg" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="hidden lg:block">
                  <p className="text-sm font-medium">John Doe</p>
                </div>
              </div>
            </div>
          </div>
        </header>
        
        {/* Main Content Area */}
        <main className="flex-1 p-4 lg:p-6">
          <div className="mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

// Navigation Item Component
function NavItem({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground text-muted-foreground hover:text-foreground"
    >
      {icon}
      {children}
    </Link>
  );
}