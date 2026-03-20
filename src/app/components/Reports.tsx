import { 
  FileText, 
  Download,
  TrendingUp,
  Calendar
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { 
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const revenueByMonth = [
  { month: "T1", revenue: 45000 },
  { month: "T2", revenue: 52000 },
  { month: "T3", revenue: 48000 },
  { month: "T4", revenue: 61000 },
  { month: "T5", revenue: 55000 },
  { month: "T6", revenue: 67000 },
  { month: "T7", revenue: 72000 },
  { month: "T8", revenue: 69000 },
  { month: "T9", revenue: 78000 },
  { month: "T10", revenue: 85000 },
  { month: "T11", revenue: 92000 },
  { month: "T12", revenue: 98000 },
];

const categoryRevenue = [
  { name: "Laptop", value: 350000, color: "#3b82f6" },
  { name: "Điện thoại", value: 280000, color: "#8b5cf6" },
  { name: "Tablet", value: 120000, color: "#06b6d4" },
  { name: "Phụ kiện", value: 95000, color: "#10b981" },
  { name: "Màn hình", value: 67000, color: "#f59e0b" },
];

const topCustomers = [
  { name: "Trần Văn B", orders: 45, revenue: 125000 },
  { name: "Lê Thị C", orders: 38, revenue: 98000 },
  { name: "Phạm Văn D", orders: 32, revenue: 87000 },
  { name: "Hoàng Thị E", orders: 28, revenue: 76000 },
  { name: "Ngô Văn F", orders: 25, revenue: 65000 },
];

const statsCards = [
  { 
    title: "Tổng doanh thu", 
    value: "₫912M", 
    change: "+18.5%",
    period: "So với năm trước"
  },
  { 
    title: "Lợi nhuận", 
    value: "₫156M", 
    change: "+24.2%",
    period: "So với năm trước"
  },
  { 
    title: "Trung bình/đơn", 
    value: "₫2.4M", 
    change: "+5.8%",
    period: "So với năm trước"
  },
  { 
    title: "Tỷ lệ hoàn thành", 
    value: "96.8%", 
    change: "+2.1%",
    period: "So với năm trước"
  },
];

export function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Báo cáo & Thống kê</h1>
          <p className="text-gray-500 mt-1">Phân tích dữ liệu kinh doanh</p>
        </div>
        <div className="flex gap-3">
          <Select defaultValue="year">
            <SelectTrigger className="w-40">
              <Calendar size={18} className="mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Tuần này</SelectItem>
              <SelectItem value="month">Tháng này</SelectItem>
              <SelectItem value="quarter">Quý này</SelectItem>
              <SelectItem value="year">Năm này</SelectItem>
            </SelectContent>
          </Select>
          <Button className="gap-2">
            <Download size={18} />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                  <h3 className="text-2xl font-bold mb-2">{stat.value}</h3>
                  <div className="flex items-center gap-1">
                    <TrendingUp size={14} className="text-green-600" />
                    <span className="text-sm text-green-600 font-medium">
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{stat.period}</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <FileText className="text-blue-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Biểu đồ doanh thu theo tháng</CardTitle>
          <CardDescription>Doanh thu 12 tháng trong năm 2026</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={revenueByMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value: number) => [`${(value / 1000).toFixed(0)}K`, "Doanh thu"]}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3b82f6" 
                strokeWidth={3}
                name="Doanh thu (K)"
                dot={{ fill: '#3b82f6', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Revenue */}
        <Card>
          <CardHeader>
            <CardTitle>Doanh thu theo danh mục</CardTitle>
            <CardDescription>Phân bổ doanh thu theo loại sản phẩm</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryRevenue}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryRevenue.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `${(value / 1000).toFixed(0)}K`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {categoryRevenue.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-sm text-gray-600">{cat.name}</span>
                  <span className="text-sm font-semibold ml-auto">
                    ₫{(cat.value / 1000).toFixed(0)}M
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Customers */}
        <Card>
          <CardHeader>
            <CardTitle>Khách hàng hàng đầu</CardTitle>
            <CardDescription>Top 5 khách hàng có doanh thu cao nhất</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCustomers} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip formatter={(value: number) => `${(value / 1000).toFixed(0)}K`} />
                <Bar dataKey="revenue" fill="#8b5cf6" name="Doanh thu (K)" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-3">
              {topCustomers.map((customer, index) => (
                <div key={customer.name} className="flex items-center justify-between border-b pb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center font-bold text-purple-600">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-xs text-gray-500">{customer.orders} đơn hàng</p>
                    </div>
                  </div>
                  <p className="font-semibold">₫{(customer.revenue / 1000).toFixed(0)}M</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
