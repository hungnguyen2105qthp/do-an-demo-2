import { 
  Package, 
  TrendingUp, 
  TrendingDown,
  ShoppingCart,
  DollarSign,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "./ui/table";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  AreaChart, 
  Area, 
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts";

const statsCards = [
  {
    title: "Tổng đơn hàng",
    value: "1,234",
    change: "+12.5%",
    trend: "up",
    icon: ShoppingCart,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Sản phẩm trong kho",
    value: "8,456",
    change: "-3.2%",
    trend: "down",
    icon: Package,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "Doanh thu",
    value: "₫124.5M",
    change: "+18.7%",
    trend: "up",
    icon: DollarSign,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Cảnh báo tồn kho",
    value: "23",
    change: "Cần xử lý",
    trend: "alert",
    icon: AlertCircle,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
];

const revenueData = [
  { month: "T1", revenue: 45000, orders: 320 },
  { month: "T2", revenue: 52000, orders: 380 },
  { month: "T3", revenue: 48000, orders: 350 },
  { month: "T4", revenue: 61000, orders: 420 },
  { month: "T5", revenue: 55000, orders: 390 },
  { month: "T6", revenue: 67000, orders: 450 },
  { month: "T7", revenue: 72000, orders: 480 },
  { month: "T8", revenue: 69000, orders: 460 },
  { month: "T9", revenue: 78000, orders: 520 },
  { month: "T10", revenue: 85000, orders: 560 },
  { month: "T11", revenue: 92000, orders: 600 },
  { month: "T12", revenue: 98000, orders: 650 },
];

const topProducts = [
  { id: 1, name: "Laptop Dell XPS 13", sku: "LAP-001", stock: 45, sold: 156, revenue: "₫234M" },
  { id: 2, name: "iPhone 14 Pro Max", sku: "PHN-045", stock: 23, sold: 289, revenue: "₫456M" },
  { id: 3, name: "Samsung Galaxy S23", sku: "PHN-089", stock: 67, sold: 178, revenue: "₫189M" },
  { id: 4, name: "MacBook Pro M2", sku: "LAP-012", stock: 12, sold: 134, revenue: "₫345M" },
  { id: 5, name: "iPad Air", sku: "TAB-023", stock: 89, sold: 201, revenue: "₫167M" },
];

const recentOrders = [
  { id: "ORD-1234", customer: "Trần Văn B", date: "2026-03-19", amount: "₫2.5M", status: "delivered" },
  { id: "ORD-1235", customer: "Lê Thị C", date: "2026-03-19", amount: "₫1.8M", status: "processing" },
  { id: "ORD-1236", customer: "Phạm Văn D", date: "2026-03-18", amount: "₫3.2M", status: "shipped" },
  { id: "ORD-1237", customer: "Hoàng Thị E", date: "2026-03-18", amount: "₫950K", status: "pending" },
  { id: "ORD-1238", customer: "Ngô Văn F", date: "2026-03-17", amount: "₫4.1M", status: "delivered" },
];

const statusConfig = {
  delivered: { label: "Đã giao", color: "bg-green-100 text-green-800" },
  processing: { label: "Đang xử lý", color: "bg-blue-100 text-blue-800" },
  shipped: { label: "Đang giao", color: "bg-purple-100 text-purple-800" },
  pending: { label: "Chờ xử lý", color: "bg-yellow-100 text-yellow-800" },
};

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Chào mừng trở lại! Đây là tổng quan hệ thống của bạn.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                    <div className="flex items-center gap-1 mt-2">
                      {stat.trend === "up" && (
                        <TrendingUp size={16} className="text-green-600" />
                      )}
                      {stat.trend === "down" && (
                        <TrendingDown size={16} className="text-red-600" />
                      )}
                      <span className={`text-sm ${
                        stat.trend === "up" ? "text-green-600" : 
                        stat.trend === "down" ? "text-red-600" : 
                        "text-gray-600"
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={stat.color} size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Doanh thu theo tháng</CardTitle>
            <CardDescription>Biểu đồ doanh thu 12 tháng gần nhất</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  fill="#93c5fd" 
                  name="Doanh thu (K)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Đơn hàng theo tháng</CardTitle>
            <CardDescription>Số lượng đơn hàng 12 tháng gần nhất</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#8b5cf6" name="Đơn hàng" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sản phẩm bán chạy</CardTitle>
            <CardDescription>Top 5 sản phẩm có doanh thu cao nhất</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sản phẩm</TableHead>
                  <TableHead className="text-right">Tồn kho</TableHead>
                  <TableHead className="text-right">Đã bán</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.sku}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={product.stock < 20 ? "destructive" : "secondary"}>
                        {product.stock}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{product.sold}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Đơn hàng gần đây</CardTitle>
                <CardDescription>5 đơn hàng mới nhất</CardDescription>
              </div>
              <Button variant="outline" size="sm">Xem tất cả</Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mã đơn</TableHead>
                  <TableHead>Khách hàng</TableHead>
                  <TableHead className="text-right">Trạng thái</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-xs text-gray-500">{order.date}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{order.customer}</p>
                        <p className="text-xs text-gray-500">{order.amount}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge className={statusConfig[order.status as keyof typeof statusConfig].color}>
                        {statusConfig[order.status as keyof typeof statusConfig].label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
