"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MoreVertical, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function ManagementPage() {
  const users = [
    { name: "Alice Freeman", role: "Admin", status: "Active", email: "alice@example.com" },
    { name: "Bob Smith", role: "Editor", status: "Offline", email: "bob@example.com" },
    { name: "Charlie Brown", role: "Viewer", status: "Active", email: "charlie@example.com" },
    { name: "Diana Prince", role: "Editor", status: "Active", email: "diana@example.com" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Management</h1>
          <p className="text-muted-foreground">Manage your team members and permissions.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Member
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Team Members</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search members..." className="pl-8" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users.map((user, i) => (
              <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={user.role === "Admin" ? "default" : "secondary"}>{user.role}</Badge>
                  <Badge variant={user.status === "Active" ? "outline" : "secondary"} className={user.status === "Active" ? "text-green-600 border-green-600" : ""}>
                    {user.status}
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}