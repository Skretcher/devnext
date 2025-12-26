"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSignIcon } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col p-8 bg-gray-50 dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue AT DASHBOARD.TSX</CardTitle>
            <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent> 
            <div className="text-2xl font-semibold text-gray-900 dark:text-gray-100">$25,000</div>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-400">+15% from last month</CardDescription>
          </CardContent>
        </Card> 
      </div>
    </div>
  );
}