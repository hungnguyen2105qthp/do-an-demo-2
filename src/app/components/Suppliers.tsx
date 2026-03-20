import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus,
  Mail,
  Phone,
  Globe,
  Edit,
  Trash2,
  Eye,
  MapPin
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

const suppliers = [
  {
    id: 1,
    name: "Dell Vietnam",
    contact: "Nguyễn Văn A",
    email: "contact@dell.vn",
    phone: "0281234567",
    address: "100 Lê Duẩn, Quận 1, TP.HCM",
    website: "www.dell.vn",
    category: "Laptop",
    productsSupplied: 145,
    totalValue: "₫2.5B",
    status: "active",
    rating: 4.8,
    joinDate: "2024-01-15"
  },
  {
    id: 2,
    name: "Apple Store Vietnam",
    contact: "Trần Thị B",
    email: "info@apple.vn",
    phone: "0281234568",
    address: "200 Trần Hưng Đạo, Quận 1, TP.HCM",
    website: "www.apple.com.vn",
    category: "Điện thoại",
    productsSupplied: 89,
    totalValue: "₫3.8B",
    status: "active",
    rating: 5.0,
    joinDate: "2024-02-20"
  },
  {
    id: 3,
    name: "Samsung Vietnam",
    contact: "Lê Văn C",
    email: "sales@samsung.vn",
    phone: "0281234569",
    address: "300 Nguyễn Huệ, Quận 1, TP.HCM",
    website: "www.samsung.vn",
    category: "Điện thoại",
    productsSupplied: 234,
    totalValue: "₫1.9B",
    status: "active",
    rating: 4.5,
    joinDate: "2024-01-10"
  },
  {
    id: 4,
    name: "Sony Vietnam",
    contact: "Phạm Thị D",
    email: "contact@sony.vn",
    phone: "0281234570",
    address: "400 Lý Tự Trọng, Quận 1, TP.HCM",
    website: "www.sony.vn",
    category: "Phụ kiện",
    productsSupplied: 167,
    totalValue: "₫890M",
    status: "active",
    rating: 4.6,
    joinDate: "2024-03-05"
  },
  {
    id: 5,
    name: "Logitech Vietnam",
    contact: "Hoàng Văn E",
    email: "info@logitech.vn",
    phone: "0281234571",
    address: "500 Pasteur, Quận 3, TP.HCM",
    website: "www.logitech.vn",
    category: "Phụ kiện",
    productsSupplied: 312,
    totalValue: "₫650M",
    status: "active",
    rating: 4.7,
    joinDate: "2024-02-15"
  },
  {
    id: 6,
    name: "LG Display Vietnam",
    contact: "Đặng Thị F",
    email: "sales@lg.vn",
    phone: "0281234572",
    address: "600 Võ Văn Tần, Quận 3, TP.HCM",
    website: "www.lg.vn",
    category: "Màn hình",
    productsSupplied: 98,
    totalValue: "₫1.2B",
    status: "inactive",
    rating: 4.2,
    joinDate: "2023-11-20"
  },
];

const statsCards = [
  { title: "Tổng nhà cung cấp", value: "89", color: "text-blue-600" },
  { title: "Đang hợp tác", value: "76", color: "text-green-600" },
  { title: "Sản phẩm cung cấp", value: "1,045", color: "text-purple-600" },
  { title: "Giá trị hợp đồng", value: "₫11.0B", color: "text-orange-600" },
];

const statusConfig = {
  active: { label: "Đang hợp tác", color: "bg-green-100 text-green-800" },
  inactive: { label: "Tạm dừng", color: "bg-gray-100 text-gray-800" },
};

export function Suppliers() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedSupplier, setSelectedSupplier] = useState<typeof suppliers[0] | null>(null);

  const filteredSuppliers = filterStatus === "all" 
    ? suppliers 
    : suppliers.filter(supplier => supplier.status === filterStatus);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý nhà cung cấp</h1>
          <p className="text-gray-500 mt-1">Theo dõi và quản lý thông tin nhà cung cấp</p>
        </div>
        <Button className="gap-2">
          <Plus size={18} />
          Thêm nhà cung cấp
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
            <CardTitle>Danh sách nhà cung cấp</CardTitle>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  placeholder="Tìm kiếm nhà cung cấp..."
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
                  <SelectItem value="active">Đang hợp tác</SelectItem>
                  <SelectItem value="inactive">Tạm dừng</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nhà cung cấp</TableHead>
                <TableHead>Danh mục</TableHead>
                <TableHead>Liên hệ</TableHead>
                <TableHead className="text-center">Sản phẩm</TableHead>
                <TableHead className="text-right">Giá trị</TableHead>
                <TableHead className="text-center">Đánh giá</TableHead>
                <TableHead className="text-center">Trạng thái</TableHead>
                <TableHead className="text-center">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map((supplier) => (
                <TableRow key={supplier.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-purple-100 text-purple-600">
                          {getInitials(supplier.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{supplier.name}</p>
                        <p className="text-xs text-gray-500">{supplier.contact}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{supplier.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Mail size={12} />
                        {supplier.email}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Phone size={12} />
                        {supplier.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-center font-semibold">{supplier.productsSupplied}</TableCell>
                  <TableCell className="text-right font-semibold">{supplier.totalValue}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-semibold">{supplier.rating}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className={statusConfig[supplier.status as keyof typeof statusConfig].color}>
                      {statusConfig[supplier.status as keyof typeof statusConfig].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedSupplier(supplier)}
                          >
                            <Eye size={18} />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Chi tiết nhà cung cấp</DialogTitle>
                            <DialogDescription>
                              Thông tin chi tiết về {supplier.name}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 mt-4">
                            <div className="flex items-center gap-4">
                              <Avatar className="w-16 h-16">
                                <AvatarFallback className="bg-purple-100 text-purple-600 text-xl">
                                  {getInitials(supplier.name)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h3 className="text-xl font-bold">{supplier.name}</h3>
                                <p className="text-sm text-gray-500">Người liên hệ: {supplier.contact}</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-medium">{supplier.email}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Số điện thoại</p>
                                <p className="font-medium">{supplier.phone}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Website</p>
                                <p className="font-medium text-blue-600">{supplier.website}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Danh mục</p>
                                <Badge variant="secondary">{supplier.category}</Badge>
                              </div>
                              <div className="col-span-2">
                                <p className="text-sm text-gray-500">Địa chỉ</p>
                                <p className="font-medium">{supplier.address}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Sản phẩm cung cấp</p>
                                <p className="font-medium text-lg">{supplier.productsSupplied} sản phẩm</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Giá trị hợp đồng</p>
                                <p className="font-medium text-lg text-green-600">{supplier.totalValue}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Đánh giá</p>
                                <div className="flex items-center gap-1">
                                  <span className="text-yellow-500">★</span>
                                  <span className="font-medium text-lg">{supplier.rating}/5.0</span>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Ngày bắt đầu hợp tác</p>
                                <p className="font-medium">{supplier.joinDate}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500 mb-2">Trạng thái</p>
                              <Badge className={statusConfig[supplier.status as keyof typeof statusConfig].color}>
                                {statusConfig[supplier.status as keyof typeof statusConfig].label}
                              </Badge>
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
