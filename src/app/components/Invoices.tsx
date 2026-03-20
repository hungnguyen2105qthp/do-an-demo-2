import { 
  Search, 
  Filter, 
  Download,
  Eye,
  Printer,
  Send,
  FileText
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
import { Separator } from "./ui/separator";
import { useState } from "react";

const invoices = [
  {
    id: "INV-2026-001234",
    orderId: "ORD-1234",
    customer: "Trần Văn B",
    customerEmail: "tranvanb@email.com",
    issueDate: "2026-03-19",
    dueDate: "2026-04-19",
    amount: "₫2.5M",
    tax: "₫250K",
    total: "₫2.75M",
    status: "paid",
    paymentMethod: "Chuyển khoản",
    items: [
      { name: "Laptop Dell XPS 13", quantity: 1, price: "₫25.5M", total: "₫25.5M" },
      { name: "Chuột Logitech MX Master", quantity: 2, price: "₫2.3M", total: "₫4.6M" },
    ]
  },
  {
    id: "INV-2026-001235",
    orderId: "ORD-1235",
    customer: "Lê Thị C",
    customerEmail: "lethic@email.com",
    issueDate: "2026-03-19",
    dueDate: "2026-04-19",
    amount: "₫1.8M",
    tax: "₫180K",
    total: "₫1.98M",
    status: "pending",
    paymentMethod: "Tiền mặt",
    items: [
      { name: "iPhone 14 Pro Max", quantity: 1, price: "₫29.9M", total: "₫29.9M" },
    ]
  },
  {
    id: "INV-2026-001236",
    orderId: "ORD-1236",
    customer: "Phạm Văn D",
    customerEmail: "phamvand@email.com",
    issueDate: "2026-03-18",
    dueDate: "2026-04-18",
    amount: "₫3.2M",
    tax: "₫320K",
    total: "₫3.52M",
    status: "paid",
    paymentMethod: "Thẻ tín dụng",
    items: [
      { name: "Samsung Galaxy S23", quantity: 2, price: "₫19.5M", total: "₫39.0M" },
    ]
  },
  {
    id: "INV-2026-001237",
    orderId: "ORD-1237",
    customer: "Hoàng Thị E",
    customerEmail: "hoangthie@email.com",
    issueDate: "2026-03-18",
    dueDate: "2026-04-18",
    amount: "₫950K",
    tax: "₫95K",
    total: "₫1.045M",
    status: "overdue",
    paymentMethod: "Chuyển khoản",
    items: [
      { name: "Sony WH-1000XM5", quantity: 1, price: "₫8.9M", total: "₫8.9M" },
    ]
  },
  {
    id: "INV-2026-001238",
    orderId: "ORD-1238",
    customer: "Ngô Văn F",
    customerEmail: "ngovanf@email.com",
    issueDate: "2026-03-17",
    dueDate: "2026-04-17",
    amount: "₫4.1M",
    tax: "₫410K",
    total: "₫4.51M",
    status: "paid",
    paymentMethod: "Chuyển khoản",
    items: [
      { name: "MacBook Pro M2", quantity: 1, price: "₫45.9M", total: "₫45.9M" },
    ]
  },
];

const statsCards = [
  { title: "Tổng hóa đơn", value: "1,234", color: "text-blue-600" },
  { title: "Đã thanh toán", value: "989", color: "text-green-600" },
  { title: "Chờ thanh toán", value: "156", color: "text-yellow-600" },
  { title: "Quá hạn", value: "89", color: "text-red-600" },
];

const statusConfig = {
  paid: { label: "Đã thanh toán", color: "bg-green-100 text-green-800" },
  pending: { label: "Chờ thanh toán", color: "bg-yellow-100 text-yellow-800" },
  overdue: { label: "Quá hạn", color: "bg-red-100 text-red-800" },
  cancelled: { label: "Đã hủy", color: "bg-gray-100 text-gray-800" },
};

export function Invoices() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedInvoice, setSelectedInvoice] = useState<typeof invoices[0] | null>(null);

  const filteredInvoices = filterStatus === "all" 
    ? invoices 
    : invoices.filter(invoice => invoice.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý hóa đơn</h1>
          <p className="text-gray-500 mt-1">Theo dõi và quản lý hóa đơn</p>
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
            <CardTitle>Danh sách hóa đơn</CardTitle>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  placeholder="Tìm kiếm hóa đơn..."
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
                  <SelectItem value="paid">Đã thanh toán</SelectItem>
                  <SelectItem value="pending">Chờ thanh toán</SelectItem>
                  <SelectItem value="overdue">Quá hạn</SelectItem>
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
                <TableHead>Mã hóa đơn</TableHead>
                <TableHead>Khách hàng</TableHead>
                <TableHead>Ngày phát hành</TableHead>
                <TableHead>Hạn thanh toán</TableHead>
                <TableHead className="text-right">Tổng tiền</TableHead>
                <TableHead className="text-center">Trạng thái</TableHead>
                <TableHead className="text-center">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{invoice.id}</p>
                      <p className="text-xs text-gray-500">{invoice.orderId}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{invoice.customer}</p>
                      <p className="text-xs text-gray-500">{invoice.customerEmail}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{invoice.issueDate}</TableCell>
                  <TableCell className="text-sm">{invoice.dueDate}</TableCell>
                  <TableCell className="text-right font-semibold">{invoice.total}</TableCell>
                  <TableCell className="text-center">
                    <Badge className={statusConfig[invoice.status as keyof typeof statusConfig].color}>
                      {statusConfig[invoice.status as keyof typeof statusConfig].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedInvoice(invoice)}
                          >
                            <Eye size={18} />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Chi tiết hóa đơn</DialogTitle>
                            <DialogDescription>
                              Hóa đơn {invoice.id}
                            </DialogDescription>
                          </DialogHeader>
                          
                          {/* Invoice Content */}
                          <div className="space-y-6 mt-4 p-6 bg-white border rounded-lg">
                            {/* Header */}
                            <div className="flex items-start justify-between">
                              <div>
                                <h2 className="text-2xl font-bold text-blue-600">HÓA ĐƠN</h2>
                                <p className="text-sm text-gray-500 mt-1">{invoice.id}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-lg">WAREHOUSE</p>
                                <p className="text-sm text-gray-600">Management System</p>
                                <p className="text-xs text-gray-500 mt-2">123 Đường ABC, Quận 1, TP.HCM</p>
                                <p className="text-xs text-gray-500">Tel: 028-1234567</p>
                              </div>
                            </div>

                            <Separator />

                            {/* Customer Info */}
                            <div className="grid grid-cols-2 gap-6">
                              <div>
                                <p className="text-sm text-gray-500 mb-2">Khách hàng:</p>
                                <p className="font-semibold">{invoice.customer}</p>
                                <p className="text-sm text-gray-600">{invoice.customerEmail}</p>
                              </div>
                              <div className="text-right">
                                <div className="space-y-1">
                                  <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Ngày phát hành:</span>
                                    <span className="font-medium">{invoice.issueDate}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Hạn thanh toán:</span>
                                    <span className="font-medium">{invoice.dueDate}</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">Mã đơn hàng:</span>
                                    <span className="font-medium">{invoice.orderId}</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <Separator />

                            {/* Items Table */}
                            <div>
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Sản phẩm</TableHead>
                                    <TableHead className="text-center">SL</TableHead>
                                    <TableHead className="text-right">Đơn giá</TableHead>
                                    <TableHead className="text-right">Thành tiền</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {invoice.items.map((item, index) => (
                                    <TableRow key={index}>
                                      <TableCell>{item.name}</TableCell>
                                      <TableCell className="text-center">{item.quantity}</TableCell>
                                      <TableCell className="text-right">{item.price}</TableCell>
                                      <TableCell className="text-right font-semibold">{item.total}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>

                            <Separator />

                            {/* Totals */}
                            <div className="flex justify-end">
                              <div className="w-80 space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Tạm tính:</span>
                                  <span className="font-medium">{invoice.amount}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">Thuế VAT (10%):</span>
                                  <span className="font-medium">{invoice.tax}</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between">
                                  <span className="font-bold text-lg">Tổng cộng:</span>
                                  <span className="font-bold text-lg text-green-600">{invoice.total}</span>
                                </div>
                              </div>
                            </div>

                            {/* Payment Info */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="flex justify-between items-center">
                                <div>
                                  <p className="text-sm text-gray-500">Phương thức thanh toán:</p>
                                  <p className="font-medium">{invoice.paymentMethod}</p>
                                </div>
                                <Badge className={statusConfig[invoice.status as keyof typeof statusConfig].color}>
                                  {statusConfig[invoice.status as keyof typeof statusConfig].label}
                                </Badge>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 justify-end pt-4">
                              <Button variant="outline" className="gap-2">
                                <Printer size={18} />
                                In hóa đơn
                              </Button>
                              <Button variant="outline" className="gap-2">
                                <Send size={18} />
                                Gửi email
                              </Button>
                              <Button className="gap-2">
                                <Download size={18} />
                                Tải PDF
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="sm">
                        <Printer size={18} />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download size={18} />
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
