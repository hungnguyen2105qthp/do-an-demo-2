import { useState } from "react";
import { 
  Search, 
  Filter, 
  Download,
  Eye,
  Package,
  Truck,
  CheckCircle,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

const orders = [
  { 
    id: "ORD-1234", 
    customer: "Trần Văn B", 
    email: "tranvanb@email.com",
    date: "2026-03-19 10:30", 
    items: 5,
    amount: "₫2.5M", 
    status: "delivered",
    address: "123 Đường ABC, Quận 1, TP.HCM",
    phone: "0901234567"
  },
  { 
    id: "ORD-1235", 
    customer: "Lê Thị C", 
    email: "lethic@email.com",
    date: "2026-03-19 09:15", 
    items: 3,
    amount: "₫1.8M", 
    status: "processing",
    address: "456 Đường XYZ, Quận 3, TP.HCM",
    phone: "0912345678"
  },
  { 
    id: "ORD-1236", 
    customer: "Phạm Văn D", 
    email: "phamvand@email.com",
    date: "2026-03-18 16:45", 
    items: 8,
    amount: "₫3.2M", 
    status: "shipped",
    address: "789 Đường DEF, Quận 5, TP.HCM",
    phone: "0923456789"
  },
  { 
    id: "ORD-1237", 
    customer: "Hoàng Thị E", 
    email: "hoangthie@email.com",
    date: "2026-03-18 14:20", 
    items: 2,
    amount: "₫950K", 
    status: "pending",
    address: "321 Đường GHI, Quận 7, TP.HCM",
    phone: "0934567890"
  },
  { 
    id: "ORD-1238", 
    customer: "Ngô Văn F", 
    email: "ngovanf@email.com",
    date: "2026-03-17 11:00", 
    items: 12,
    amount: "₫4.1M", 
    status: "delivered",
    address: "654 Đường JKL, Quận 10, TP.HCM",
    phone: "0945678901"
  },
  { 
    id: "ORD-1239", 
    customer: "Đặng Thị G", 
    email: "dangthig@email.com",
    date: "2026-03-17 08:30", 
    items: 4,
    amount: "₫1.6M", 
    status: "cancelled",
    address: "987 Đường MNO, Quận 2, TP.HCM",
    phone: "0956789012"
  },
  { 
    id: "ORD-1240", 
    customer: "Vũ Văn H", 
    email: "vuvanh@email.com",
    date: "2026-03-16 15:10", 
    items: 6,
    amount: "₫2.9M", 
    status: "processing",
    address: "147 Đường PQR, Quận 4, TP.HCM",
    phone: "0967890123"
  },
  { 
    id: "ORD-1241", 
    customer: "Mai Thị I", 
    email: "maithii@email.com",
    date: "2026-03-16 12:45", 
    items: 9,
    amount: "₫3.7M", 
    status: "shipped",
    address: "258 Đường STU, Quận 6, TP.HCM",
    phone: "0978901234"
  },
];

const statusConfig = {
  delivered: { 
    label: "Đã giao", 
    color: "bg-green-100 text-green-800",
    icon: CheckCircle
  },
  processing: { 
    label: "Đang xử lý", 
    color: "bg-blue-100 text-blue-800",
    icon: Package
  },
  shipped: { 
    label: "Đang giao", 
    color: "bg-purple-100 text-purple-800",
    icon: Truck
  },
  pending: { 
    label: "Chờ xử lý", 
    color: "bg-yellow-100 text-yellow-800",
    icon: Clock
  },
  cancelled: { 
    label: "Đã hủy", 
    color: "bg-red-100 text-red-800",
    icon: Clock
  },
};

const statsCards = [
  { title: "Tổng đơn hàng", value: "1,234", color: "text-blue-600" },
  { title: "Đang xử lý", value: "156", color: "text-yellow-600" },
  { title: "Đang giao hàng", value: "89", color: "text-purple-600" },
  { title: "Đã hoàn thành", value: "989", color: "text-green-600" },
];

export function Orders() {
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredOrders = filterStatus === "all" 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý đơn hàng</h1>
          <p className="text-gray-500 mt-1">Theo dõi và quản lý tất cả đơn hàng</p>
        </div>
        <Button className="gap-2">
          <Download size={18} />
          Xuất báo cáo
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
              <h3 className={`text-3xl font-bold ${stat.color}`}>{stat.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <CardTitle>Danh sách đơn hàng</CardTitle>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  placeholder="Tìm kiếm theo mã đơn, khách hàng..."
                  className="pl-10"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter size={18} className="mr-2" />
                  <SelectValue placeholder="Lọc trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="pending">Chờ xử lý</SelectItem>
                  <SelectItem value="processing">Đang xử lý</SelectItem>
                  <SelectItem value="shipped">Đang giao</SelectItem>
                  <SelectItem value="delivered">Đã giao</SelectItem>
                  <SelectItem value="cancelled">Đã hủy</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã đơn hàng</TableHead>
                <TableHead>Khách hàng</TableHead>
                <TableHead>Ngày đặt</TableHead>
                <TableHead className="text-center">Số SP</TableHead>
                <TableHead className="text-right">Tổng tiền</TableHead>
                <TableHead className="text-center">Trạng thái</TableHead>
                <TableHead className="text-center">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const StatusIcon = statusConfig[order.status as keyof typeof statusConfig].icon;
                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{order.customer}</p>
                        <p className="text-xs text-gray-500">{order.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">{order.date}</TableCell>
                    <TableCell className="text-center">{order.items}</TableCell>
                    <TableCell className="text-right font-semibold">{order.amount}</TableCell>
                    <TableCell className="text-center">
                      <Badge className={statusConfig[order.status as keyof typeof statusConfig].color}>
                        <StatusIcon size={14} className="mr-1" />
                        {statusConfig[order.status as keyof typeof statusConfig].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedOrder(order)}
                          >
                            <Eye size={18} />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Chi tiết đơn hàng {order.id}</DialogTitle>
                            <DialogDescription>
                              Thông tin chi tiết về đơn hàng
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 mt-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-500">Khách hàng</p>
                                <p className="font-medium">{order.customer}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-medium">{order.email}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Số điện thoại</p>
                                <p className="font-medium">{order.phone}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Ngày đặt</p>
                                <p className="font-medium">{order.date}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Địa chỉ giao hàng</p>
                              <p className="font-medium">{order.address}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-500">Số lượng sản phẩm</p>
                                <p className="font-medium">{order.items} sản phẩm</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Tổng tiền</p>
                                <p className="font-medium text-lg">{order.amount}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500 mb-2">Trạng thái</p>
                              <Badge className={statusConfig[order.status as keyof typeof statusConfig].color}>
                                {statusConfig[order.status as keyof typeof statusConfig].label}
                              </Badge>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
