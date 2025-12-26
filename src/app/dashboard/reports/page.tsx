"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Filter } from "lucide-react";

export default function ReportsPage() {
  const reports = [
    { title: "Monthly Sales Report", date: "Oct 2023", size: "2.4 MB" },
    { title: "User Acquisition", date: "Sep 2023", size: "1.2 MB" },
    { title: "System Health", date: "Sep 2023", size: "856 KB" },
    { title: "Q3 Financials", date: "Aug 2023", size: "4.5 MB" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">View and download system reports.</p>
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report, i) => (
          <Card key={i} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <Button variant="ghost" size="icon">
                <Download className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="pt-4">
              <CardTitle className="text-lg">{report.title}</CardTitle>
              <CardDescription className="mt-2 flex items-center justify-between">
                <span>{report.date}</span>
                <span>{report.size}</span>
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}