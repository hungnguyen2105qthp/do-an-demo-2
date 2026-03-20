import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Package,
  Users
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { 
  AreaChart, 
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer
} from "recharts";
import { Progress } from "./ui/progress";

const performanceMetrics = [
  { 
    title: "Doanh thu tháng này", 
    value: "₫98.5M", 
    change: "+18.5%",
    trend: "up",
    target: 85,
    icon: DollarSign,
    color: "text-green-600"
  },
  { 
    title: "Đơn hàng mới", 
    value: "650", 
    change: "+12.3%",
    trend: "up",
    target: 75,
    icon: ShoppingCart,
    color: "text-blue-600"
  },
  { 
    title: "Sản phẩm bán ra", 
    value: "2,345", 
    change: "-5.2%",
    trend: "down",
    target: 60,
    icon: Package,
    color: "text-purple-600"
  },
  { 
    title: "Khách hàng mới", 
    value: "156", 
    change: "+24.1%",
    trend: "up",
    target: 92,
    icon: Users,
    color: "text-orange-600"
  },
];

const salesByHour = [
  { hour: "00:00", sales: 12 },
  { hour: "03:00", sales: 8 },
  { hour: "06:00", sales: 15 },
  { hour: "09:00", sales: 45 },
  { hour: "12:00", sales: 78 },
  { hour: "15:00", sales: 62 },
  { hour: "18:00", sales: 85 },
  { hour: "21:00", sales: 56 },
];

const categoryPerformance = [
  { category: "Laptop", sales: 89, revenue: 350, profit: 65 },
  { category: "Điện thoại", sales: 95, revenue: 280, profit: 58 },
  { category: "Tablet", sales: 67, revenue: 120, profit: 42 },
  { category: "Phụ kiện", sales: 78, revenue: 95, profit: 75 },
  { category: "Màn hình", sales: 72, revenue: 67, profit: 38 },
];

const inventoryTurnover = [
  { name: "Laptop", value: 25, color: "#3b82f6" },
  { name: "Điện thoại", value: 35, color: "#8b5cf6" },
  { name: "Tablet", value: 15, color: "#06b6d4" },
  { name: "Phụ kiện", value: 18, color: "#10b981" },
  { name: "Màn hình", value: 7, color: "#f59e0b" },
];

const customerSegments = [
  { segment: "VIP", count: 45, revenue: "₫125M", color: "bg-purple-500" },
  { segment: "Thường xuyên", count: 234, revenue: "₫456M", color: "bg-blue-500" },
  { segment: "Mới", count: 567, revenue: "₫234M", color: "bg-green-500" },
  { segment: "Không hoạt động", count: 123, revenue: "₫89M", color: "bg-gray-400" },
];

const revenueComparison = [
  { month: "T1", year2025: 45000, year2026: 52000 },
  { month: "T2", year2025: 48000, year2026: 58000 },
  { month: "T3", year2025: 52000, year2026: 61000 },
  { month: "T4", year2025: 55000, year2026: 65000 },
  { month: "T5", year2025: 58000, year2026: 72000 },
  { month: "T6", year2025: 61000, year2026: 78000 },
  { month: "T7", year2025: 65000, year2026: 85000 },
  { month: "T8", year2025: 68000, year2026: 92000 },
  { month: "T9", year2025: 72000, year2026: 98000 },
];

export function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Phân tích nâng cao</h1>
        <p className="text-gray-500 mt-1">Thông tin chi tiết về hiệu suất kinh doanh</p>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.title}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 mb-1">{metric.title}</p>
                    <h3 className="text-2xl font-bold">{metric.value}</h3>
                    <div className="flex items-center gap-1 mt-2">
                      {metric.trend === "up" ? (
                        <TrendingUp size={14} className="text-green-600" />
                      ) : (
                        <TrendingDown size={14} className="text-red-600" />
                      )}
                      <span className={`text-sm font-medium ${
                        metric.trend === "up" ? "text-green-600" : "text-red-600"
                      }`}>
                        {metric.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 ${metric.color.replace('text-', 'bg-').replace('-600', '-50')} rounded-lg flex items-center justify-center`}>
                    <Icon className={metric.color} size={24} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Tiến độ mục tiêu</span>
                    <span>{metric.target}%</span>
                  </div>
                  <Progress value={metric.target} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Sales by Time */}
      <Card>
        <CardHeader>
          <CardTitle>Doanh số theo giờ</CardTitle>
          <CardDescription>Phân tích xu hướng mua hàng trong ngày</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesByHour}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="sales" 
                stroke="#3b82f6" 
                fillOpacity={1} 
                fill="url(#colorSales)"
                name="Đơn hàng"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Performance Radar */}
        <Card>
          <CardHeader>
            <CardTitle>Hiệu suất theo danh mục</CardTitle>
            <CardDescription>So sánh đa chiều các danh mục sản phẩm</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={categoryPerformance}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Doanh số" dataKey="sales" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Radar name="Lợi nhuận" dataKey="profit" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Inventory Turnover */}
        <Card>
          <CardHeader>
            <CardTitle>Vòng quay hàng tồn kho</CardTitle>
            <CardDescription>Tốc độ luân chuyển hàng hóa theo danh mục</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={inventoryTurnover}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={110}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {inventoryTurnover.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {inventoryTurnover.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold">{item.value} lần/tháng</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>So sánh doanh thu năm 2025 vs 2026</CardTitle>
          <CardDescription>Phân tích tăng trưởng theo tháng</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={revenueComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => `${(value / 1000).toFixed(0)}K`} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="year2025" 
                stroke="#94a3b8" 
                strokeWidth={2}
                name="2025"
                strokeDasharray="5 5"
              />
              <Line 
                type="monotone" 
                dataKey="year2026" 
                stroke="#3b82f6" 
                strokeWidth={3}
                name="2026"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Customer Segments */}
      <Card>
        <CardHeader>
          <CardTitle>Phân khúc khách hàng</CardTitle>
          <CardDescription>Phân tích theo nhóm khách hàng</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {customerSegments.map((segment) => (
              <div key={segment.segment} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${segment.color}`}></div>
                    <div>
                      <p className="font-medium">{segment.segment}</p>
                      <p className="text-sm text-gray-500">{segment.count} khách hàng</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{segment.revenue}</p>
                    <p className="text-xs text-gray-500">Doanh thu</p>
                  </div>
                </div>
                <Progress 
                  value={(segment.count / 969) * 100} 
                  className="h-2"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
