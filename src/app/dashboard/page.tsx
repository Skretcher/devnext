"use client";
import { useState, useEffect } from "react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  DollarSign, 
  Users, 
  ShoppingCart, 
  TrendingUp, 
  TrendingDown,
  Activity,
  Calendar,
  PieChart,
  BarChart3,
  LineChart,
  Target,
  Clock,
  ArrowUpRight,
  MoreVertical,
  Download,
  Filter,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";

// Chart components (using recharts or similar)
import {
  LineChart as RechartsLineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState('30d');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Stats data
  const statsData = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      trend: "up",
      icon: <DollarSign className="h-4 w-4" />,
      description: "From last month",
      color: "bg-green-500/10 text-green-700 dark:text-green-400"
    },
    {
      title: "Active Users",
      value: "2,350",
      change: "+180.5%",
      trend: "up",
      icon: <Users className="h-4 w-4" />,
      description: "Currently online",
      color: "bg-blue-500/10 text-blue-700 dark:text-blue-400"
    },
    {
      title: "Sales",
      value: "12,234",
      change: "+12.3%",
      trend: "up",
      icon: <ShoppingCart className="h-4 w-4" />,
      description: "This month",
      color: "bg-purple-500/10 text-purple-700 dark:text-purple-400"
    },
    {
      title: "Conversion Rate",
      value: "23.5%",
      change: "-2.1%",
      trend: "down",
      icon: <Target className="h-4 w-4" />,
      description: "From last week",
      color: "bg-amber-500/10 text-amber-700 dark:text-amber-400"
    }
  ];

  // Chart data
  const revenueData = [
    { month: 'Jan', revenue: 4000, expenses: 2400 },
    { month: 'Feb', revenue: 3000, expenses: 1398 },
    { month: 'Mar', revenue: 9800, expenses: 2000 },
    { month: 'Apr', revenue: 3908, expenses: 2780 },
    { month: 'May', revenue: 4800, expenses: 1890 },
    { month: 'Jun', revenue: 3800, expenses: 2390 },
    { month: 'Jul', revenue: 4300, expenses: 3490 },
  ];

  const trafficData = [
    { name: 'Direct', value: 400, color: '#8884d8' },
    { name: 'Social', value: 300, color: '#83a6ed' },
    { name: 'Referral', value: 200, color: '#8dd1e1' },
    { name: 'Email', value: 278, color: '#82ca9d' },
    { name: 'Organic', value: 189, color: '#a4de6c' },
  ];

  const topProducts = [
    { name: "Premium Subscription", sales: 2345, growth: 12.5 },
    { name: "Enterprise Plan", sales: 1890, growth: 8.2 },
    { name: "Basic Package", sales: 1567, growth: -3.4 },
    { name: "Add-on Services", sales: 1203, growth: 23.1 },
    { name: "Consulting", sales: 987, growth: 5.6 },
  ];

  const recentActivities = [
    { user: "Alex Johnson", action: "made a purchase", time: "2 min ago", amount: "$249.99" },
    { user: "Sarah Miller", action: "upgraded plan", time: "15 min ago", amount: "$499.99" },
    { user: "Mike Chen", action: "canceled subscription", time: "1 hour ago", amount: "-$99.99" },
    { user: "Emma Davis", action: "reported issue", time: "2 hours ago", amount: null },
    { user: "James Wilson", action: "renewed license", time: "5 hours ago", amount: "$199.99" },
  ];

  const salesByRegion = [
    { region: "North America", sales: 4500, growth: 12.3 },
    { region: "Europe", sales: 3800, growth: 8.7 },
    { region: "Asia", sales: 5200, growth: 23.1 },
    { region: "South America", sales: 1900, growth: 5.4 },
    { region: "Africa", sales: 1200, growth: 15.6 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-100 dark:to-gray-400 bg-clip-text text-transparent">
              Dashboard Overview
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
            <Button className="gap-2">
              <TrendingUp className="h-4 w-4" />
              Generate Insights
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {statsData.map((stat, index) => (
          <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`p-2 rounded-full ${stat.color}`}>
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-2 mt-2">
                <div className={`flex items-center gap-1 ${stat.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {stat.trend === 'up' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  <span className="text-sm font-medium">{stat.change}</span>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="h-5 w-5" />
                Revenue Overview
              </CardTitle>
              <CardDescription>Monthly revenue and expenses</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    {timeRange}
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setTimeRange('7d')}>7 Days</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTimeRange('30d')}>30 Days</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTimeRange('90d')}>90 Days</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTimeRange('1y')}>1 Year</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                <Area type="monotone" dataKey="expenses" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Traffic Sources */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Traffic Sources
            </CardTitle>
            <CardDescription>By channel distribution</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Top Products
            </CardTitle>
            <CardDescription>By sales volume this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between group hover:bg-gray-50 dark:hover:bg-gray-800 p-2 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.sales.toLocaleString()} sales</p>
                    </div>
                  </div>
                  <Badge variant={product.growth >= 0 ? "default" : "destructive"}>
                    {product.growth >= 0 ? '+' : ''}{product.growth}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Recent Activities
            </CardTitle>
            <CardDescription>Latest user interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{activity.user.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{activity.user}</p>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {activity.action}
                      {activity.amount && (
                        <span className={`ml-2 font-medium ${activity.amount.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                          {activity.amount}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="ghost" className="w-full gap-2">
              View All Activities
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>

        {/* Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Performance Metrics
            </CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Customer Satisfaction</span>
                <span className="text-sm font-bold text-green-600">94.2%</span>
              </div>
              <Progress value={94} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">User Retention</span>
                <span className="text-sm font-bold text-blue-600">87.5%</span>
              </div>
              <Progress value={87} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Goal Completion</span>
                <span className="text-sm font-bold text-purple-600">78.3%</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>

            <Separator />
            
            <div className="space-y-3">
              <h4 className="font-medium">Sales by Region</h4>
              {salesByRegion.map((region, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm">{region.region}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-medium">${region.sales.toLocaleString()}</span>
                    <Badge variant="outline" className={region.growth >= 10 ? 'text-green-600 border-green-600' : 'text-amber-600 border-amber-600'}>
                      {region.growth}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Footer */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center p-4">
          <div className="text-2xl font-bold text-blue-600">98.7%</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Uptime</div>
        </Card>
        <Card className="text-center p-4">
          <div className="text-2xl font-bold text-green-600">2.4s</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Avg Response</div>
        </Card>
        <Card className="text-center p-4">
          <div className="text-2xl font-bold text-purple-600">1.2K</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">API Calls</div>
        </Card>
        <Card className="text-center p-4">
          <div className="text-2xl font-bold text-amber-600">99.9%</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
        </Card>
      </div>
    </div>
  );
}