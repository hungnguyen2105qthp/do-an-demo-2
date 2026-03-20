import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus,
  Mail,
  Phone,
  MapPin,
  Edit,
  Trash2,
  Eye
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
import { Avatar, AvatarFallback } from "./ui/avatar";

const customers = [
  {
    id: 1,
    name: "Trần Văn B",
    email: "tranvanb@email.com",
    phone: "0901234567",
    company: "Tech Corp",
    address: "123 Đường ABC, Quận 1, TP.HCM",
    totalOrders: 45,
    totalSpent: "₫125M",
    status: "active",
    joinDate: "2025-01-15"
  },
  {
    id: 2,
    name: "Lê Thị C",
    email: "lethic@email.com",
    phone: "0912345678",
    company: "Digital Solutions",
    address: "456 Đường XYZ, Quận 3, TP.HCM",
    totalOrders: 38,
    totalSpent: "₫98M",
    status: "active",
    joinDate: "2025-02-20"
  },
  {
    id: 3,
    name: "Phạm Văn D",
    email: "phamvand@email.com",
    phone: "0923456789",
    company: "Smart Retail",
    address: "789 Đường DEF, Quận 5, TP.HCM",
    totalOrders: 32,
    totalSpent: "₫87M",
    status: "active",
    joinDate: "2025-03-10"
  },
  {
    id: 4,
    name: "Hoàng Thị E",
    email: "hoangthie@email.com",
    phone: "0934567890",
    company: "Business Hub",
    address: "321 Đường GHI, Quận 7, TP.HCM",
    totalOrders: 28,
    totalSpent: "₫76M",
    status: "inactive",
    joinDate: "2024-11-05"
  },
  {
    id: 5,
    name: "Ngô Văn F",
    email: "ngovanf@email.com",
    phone: "0945678901",
    company: "Global Trading",
    address: "654 Đường JKL, Quận 10, TP.HCM",
    totalOrders: 25,
    totalSpent: "₫65M",
    status: "active",
    joinDate: "2025-01-28"
  },
  {
    id: 6,
    name: "Đặng Thị G",
    email: "dangthig@email.com",
    phone: "0956789012",
    company: "Innovation Co",
    address: "987 Đường MNO, Quận 2, TP.HCM",
    totalOrders: 22,
    totalSpent: "₫58M",
    status: "active",
    joinDate: "2025-04-12"
  },
  {
    id: 7,
    name: "Vũ Văn H",
    email: "vuvanh@email.com",
    phone: "0967890123",
    company: "Future Tech",
    address: "147 Đường PQR, Quận 4, TP.HCM",
    totalOrders: 18,
    totalSpent: "₫45M",
    status: "inactive",
    joinDate: "2024-12-20"
  },
];

const statsCards = [
  { title: "Tổng khách hàng", value: "1,248", color: "text-blue-600" },
  { title: "Khách hàng mới", value: "156", color: "text-green-600" },
  { title: "Đang hoạt động", value: "1,089", color: "text-purple-600" },
  { title: "Giá trị trung bình", value: "₫2.8M", color: "text-orange-600" },
];

const statusConfig = {
  active: { label: "Hoạt động", color: "bg-green-100 text-green-800" },
  inactive: { label: "Không hoạt động", color: "bg-gray-100 text-gray-800" },
};

export function Customers() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedCustomer, setSelectedCustomer] = useState<typeof customers[0] | null>(null);

  const filteredCustomers = filterStatus === "all" 
    ? customers 
    : customers.filter(customer => customer.status === filterStatus);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý khách hàng</h1>
          <p className="text-gray-500 mt-1">Theo dõi và quản lý thông tin khách hàng</p>
        </div>
        <Button className="gap-2">
          <Plus size={18} />
          Thêm khách hàng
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
            <CardTitle>Danh sách khách hàng</CardTitle>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  placeholder="Tìm kiếm khách hàng, công ty..."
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
                  <SelectItem value="active">Hoạt động</SelectItem>
                  <SelectItem value="inactive">Không hoạt động</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Khách hàng</TableHead>
                <TableHead>Công ty</TableHead>
                <TableHead>Liên hệ</TableHead>
                <TableHead className="text-center">Đơn hàng</TableHead>
                <TableHead className="text-right">Tổng chi tiêu</TableHead>
                <TableHead className="text-center">Trạng thái</TableHead>
                <TableHead className="text-center">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          {getInitials(customer.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{customer.name}</p>
                        <p className="text-xs text-gray-500">ID: {customer.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{customer.company}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Mail size={12} />
                        {customer.email}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Phone size={12} />
                        {customer.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-center font-semibold">{customer.totalOrders}</TableCell>
                  <TableCell className="text-right font-semibold">{customer.totalSpent}</TableCell>
                  <TableCell className="text-center">
                    <Badge className={statusConfig[customer.status as keyof typeof statusConfig].color}>
                      {statusConfig[customer.status as keyof typeof statusConfig].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedCustomer(customer)}
                          >
                            <Eye size={18} />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Chi tiết khách hàng</DialogTitle>
                            <DialogDescription>
                              Thông tin chi tiết về {customer.name}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 mt-4">
                            <div className="flex items-center gap-4">
                              <Avatar className="w-16 h-16">
                                <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">
                                  {getInitials(customer.name)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h3 className="text-xl font-bold">{customer.name}</h3>
                                <p className="text-sm text-gray-500">{customer.company}</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-medium">{customer.email}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Số điện thoại</p>
                                <p className="font-medium">{customer.phone}</p>
                              </div>
                              <div className="col-span-2">
                                <p className="text-sm text-gray-500">Địa chỉ</p>
                                <p className="font-medium">{customer.address}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Ngày tham gia</p>
                                <p className="font-medium">{customer.joinDate}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Trạng thái</p>
                                <Badge className={statusConfig[customer.status as keyof typeof statusConfig].color}>
                                  {statusConfig[customer.status as keyof typeof statusConfig].label}
                                </Badge>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Tổng đơn hàng</p>
                                <p className="font-medium text-lg">{customer.totalOrders} đơn</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Tổng chi tiêu</p>
                                <p className="font-medium text-lg text-green-600">{customer.totalSpent}</p>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="sm">
                        <Edit size={18} />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 size={18} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
