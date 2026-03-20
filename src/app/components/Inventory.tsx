import { useState } from "react";
import { 
  Search, 
  Filter, 
  Plus,
  Edit,
  AlertTriangle,
  Package2,
  TrendingUp,
  TrendingDown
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

const products = [
  { 
    id: 1, 
    name: "Laptop Dell XPS 13", 
    sku: "LAP-001", 
    category: "Laptop",
    stock: 45,
    minStock: 10,
    price: "₫25.5M",
    supplier: "Dell Vietnam",
    location: "Kệ A1-01"
  },
  { 
    id: 2, 
    name: "iPhone 14 Pro Max", 
    sku: "PHN-045", 
    category: "Điện thoại",
    stock: 23,
    minStock: 20,
    price: "₫29.9M",
    supplier: "Apple Store",
    location: "Kệ B2-05"
  },
  { 
    id: 3, 
    name: "Samsung Galaxy S23", 
    sku: "PHN-089", 
    category: "Điện thoại",
    stock: 67,
    minStock: 15,
    price: "₫19.5M",
    supplier: "Samsung Vietnam",
    location: "Kệ B2-08"
  },
  { 
    id: 4, 
    name: "MacBook Pro M2", 
    sku: "LAP-012", 
    category: "Laptop",
    stock: 8,
    minStock: 10,
    price: "₫45.9M",
    supplier: "Apple Store",
    location: "Kệ A1-05"
  },
  { 
    id: 5, 
    name: "iPad Air", 
    sku: "TAB-023", 
    category: "Tablet",
    stock: 89,
    minStock: 20,
    price: "₫15.9M",
    supplier: "Apple Store",
    location: "Kệ C3-02"
  },
  { 
    id: 6, 
    name: "Sony WH-1000XM5", 
    sku: "AUD-067", 
    category: "Phụ kiện",
    stock: 156,
    minStock: 30,
    price: "₫8.9M",
    supplier: "Sony Vietnam",
    location: "Kệ D4-12"
  },
  { 
    id: 7, 
    name: "Logitech MX Master 3", 
    sku: "ACC-091", 
    category: "Phụ kiện",
    stock: 234,
    minStock: 50,
    price: "₫2.3M",
    supplier: "Logitech Vietnam",
    location: "Kệ D4-18"
  },
  { 
    id: 8, 
    name: "Dell UltraSharp 27", 
    sku: "MON-034", 
    category: "Màn hình",
    stock: 34,
    minStock: 15,
    price: "₫12.5M",
    supplier: "Dell Vietnam",
    location: "Kệ E5-03"
  },
];

const statsCards = [
  { 
    title: "Tổng sản phẩm", 
    value: "656", 
    change: "+12 sản phẩm",
    trend: "up",
    color: "text-blue-600" 
  },
  { 
    title: "Giá trị kho", 
    value: "₫156.8M", 
    change: "+8.5%",
    trend: "up",
    color: "text-green-600" 
  },
  { 
    title: "Cảnh báo tồn kho", 
    value: "23", 
    change: "Cần nhập thêm",
    trend: "warning",
    color: "text-red-600" 
  },
  { 
    title: "Danh mục", 
    value: "8", 
    change: "Đang hoạt động",
    trend: "neutral",
    color: "text-purple-600" 
  },
];

export function Inventory() {
  const [filterCategory, setFilterCategory] = useState("all");

  const filteredProducts = filterCategory === "all" 
    ? products 
    : products.filter(product => product.category === filterCategory);

  const lowStockCount = products.filter(p => p.stock <= p.minStock).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý kho hàng</h1>
          <p className="text-gray-500 mt-1">Theo dõi và quản lý hàng tồn kho</p>
        </div>
        <Button className="gap-2">
          <Plus size={18} />
          Thêm sản phẩm
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                  <h3 className={`text-3xl font-bold ${stat.color}`}>{stat.value}</h3>
                  <div className="flex items-center gap-1 mt-2">
                    {stat.trend === "up" && (
                      <TrendingUp size={14} className="text-green-600" />
                    )}
                    {stat.trend === "warning" && (
                      <AlertTriangle size={14} className="text-red-600" />
                    )}
                    <span className={`text-xs ${
                      stat.trend === "up" ? "text-green-600" : 
                      stat.trend === "warning" ? "text-red-600" : 
                      "text-gray-600"
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Alert for low stock */}
      {lowStockCount > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-red-600" size={24} />
              <div>
                <p className="font-semibold text-red-900">
                  Cảnh báo tồn kho thấp
                </p>
                <p className="text-sm text-red-700">
                  Có {lowStockCount} sản phẩm cần nhập thêm hàng
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <CardTitle>Danh sách sản phẩm</CardTitle>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  placeholder="Tìm kiếm sản phẩm, SKU..."
                  className="pl-10"
                />
              </div>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter size={18} className="mr-2" />
                  <SelectValue placeholder="Lọc danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="Laptop">Laptop</SelectItem>
                  <SelectItem value="Điện thoại">Điện thoại</SelectItem>
                  <SelectItem value="Tablet">Tablet</SelectItem>
                  <SelectItem value="Phụ kiện">Phụ kiện</SelectItem>
                  <SelectItem value="Màn hình">Màn hình</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sản phẩm</TableHead>
                <TableHead>Danh mục</TableHead>
                <TableHead className="text-center">Tồn kho</TableHead>
                <TableHead className="text-right">Giá bán</TableHead>
                <TableHead>Vị trí</TableHead>
                <TableHead>Nhà cung cấp</TableHead>
                <TableHead className="text-center">Trạng thái</TableHead>
                <TableHead className="text-center">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => {
                const isLowStock = product.stock <= product.minStock;
                return (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                          <Package2 className="text-gray-400" size={20} />
                        </div>
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-xs text-gray-500">{product.sku}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{product.category}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center">
                        <span className={`font-semibold ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                          {product.stock}
                        </span>
                        <span className="text-xs text-gray-500">
                          Min: {product.minStock}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-semibold">{product.price}</TableCell>
                    <TableCell className="text-sm text-gray-600">{product.location}</TableCell>
                    <TableCell className="text-sm text-gray-600">{product.supplier}</TableCell>
                    <TableCell className="text-center">
                      {isLowStock ? (
                        <Badge variant="destructive" className="gap-1">
                          <AlertTriangle size={12} />
                          Thấp
                        </Badge>
                      ) : (
                        <Badge className="bg-green-100 text-green-800">
                          Đủ hàng
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button variant="ghost" size="sm">
                        <Edit size={18} />
                      </Button>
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
