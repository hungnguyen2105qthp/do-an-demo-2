import { useState } from "react";
import { 
  Search, 
  Filter,
  MapPin,
  Truck,
  Package,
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

const shipments = [
  {
    id: "SHIP-2026-001",
    orderId: "ORD-1234",
    trackingNumber: "VN123456789",
    customer: "Trần Văn B",
    destination: "123 Đường ABC, Quận 1, TP.HCM",
    carrier: "Giao Hàng Nhanh",
    status: "delivered",
    shipDate: "2026-03-17",
    estimatedDate: "2026-03-19",
    deliveredDate: "2026-03-19 14:30",
    items: 5,
    weight: "2.5kg",
    timeline: [
      { status: "Đã giao hàng", time: "2026-03-19 14:30", location: "123 Đường ABC, Quận 1" },
      { status: "Đang giao hàng", time: "2026-03-19 08:00", location: "Trung tâm phân phối Quận 1" },
      { status: "Đã xuất kho", time: "2026-03-18 16:00", location: "Kho trung tâm TP.HCM" },
      { status: "Đã nhận đơn", time: "2026-03-17 10:00", location: "Kho trung tâm TP.HCM" },
    ]
  },
  {
    id: "SHIP-2026-002",
    orderId: "ORD-1235",
    trackingNumber: "VN123456790",
    customer: "Lê Thị C",
    destination: "456 Đường XYZ, Quận 3, TP.HCM",
    carrier: "Viettel Post",
    status: "in-transit",
    shipDate: "2026-03-18",
    estimatedDate: "2026-03-20",
    deliveredDate: null,
    items: 3,
    weight: "1.8kg",
    timeline: [
      { status: "Đang giao hàng", time: "2026-03-19 09:00", location: "Trung tâm phân phối Quận 3" },
      { status: "Đã xuất kho", time: "2026-03-18 15:00", location: "Kho trung tâm TP.HCM" },
      { status: "Đã nhận đơn", time: "2026-03-18 10:00", location: "Kho trung tâm TP.HCM" },
    ]
  },
  {
    id: "SHIP-2026-003",
    orderId: "ORD-1236",
    trackingNumber: "VN123456791",
    customer: "Phạm Văn D",
    destination: "789 Đường DEF, Quận 5, TP.HCM",
    carrier: "Giao Hàng Tiết Kiệm",
    status: "preparing",
    shipDate: "2026-03-19",
    estimatedDate: "2026-03-21",
    deliveredDate: null,
    items: 8,
    weight: "5.2kg",
    timeline: [
      { status: "Đang chuẩn bị hàng", time: "2026-03-19 11:00", location: "Kho trung tâm TP.HCM" },
      { status: "Đã nhận đơn", time: "2026-03-19 10:00", location: "Kho trung tâm TP.HCM" },
    ]
  },
  {
    id: "SHIP-2026-004",
    orderId: "ORD-1237",
    trackingNumber: "VN123456792",
    customer: "Hoàng Thị E",
    destination: "321 Đường GHI, Quận 7, TP.HCM",
    carrier: "J&T Express",
    status: "pending",
    shipDate: "2026-03-20",
    estimatedDate: "2026-03-22",
    deliveredDate: null,
    items: 2,
    weight: "0.9kg",
    timeline: [
      { status: "Chờ xử lý", time: "2026-03-19 15:00", location: "Hệ thống" },
    ]
  },
];

const statsCards = [
  { title: "Tổng giao hàng", value: "1,234", color: "text-blue-600", icon: Package },
  { title: "Đang vận chuyển", value: "89", color: "text-purple-600", icon: Truck },
  { title: "Đã giao thành công", value: "1,089", color: "text-green-600", icon: CheckCircle },
  { title: "Chờ xử lý", value: "56", color: "text-yellow-600", icon: Clock },
];

const statusConfig = {
  delivered: { 
    label: "Đã giao", 
    color: "bg-green-100 text-green-800",
    icon: CheckCircle
  },
  "in-transit": { 
    label: "Đang vận chuyển", 
    color: "bg-purple-100 text-purple-800",
    icon: Truck
  },
  preparing: { 
    label: "Đang chuẩn bị", 
    color: "bg-blue-100 text-blue-800",
    icon: Package
  },
  pending: { 
    label: "Chờ xử lý", 
    color: "bg-yellow-100 text-yellow-800",
    icon: Clock
  },
};

export function Shipping() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedShipment, setSelectedShipment] = useState<typeof shipments[0] | null>(null);

  const filteredShipments = filterStatus === "all" 
    ? shipments 
    : shipments.filter(shipment => shipment.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý vận chuyển</h1>
          <p className="text-gray-500 mt-1">Theo dõi và quản lý giao hàng</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                    <h3 className={`text-3xl font-bold ${stat.color}`}>{stat.value}</h3>
                  </div>
                  <div className={`w-12 h-12 ${stat.color.replace('text-', 'bg-').replace('-600', '-50')} rounded-lg flex items-center justify-center`}>
                    <Icon className={stat.color} size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <CardTitle>Danh sách vận chuyển</CardTitle>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  placeholder="Tìm kiếm mã vận đơn, đơn hàng..."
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
                  <SelectItem value="preparing">Đang chuẩn bị</SelectItem>
                  <SelectItem value="in-transit">Đang vận chuyển</SelectItem>
                  <SelectItem value="delivered">Đã giao</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mã vận đơn</TableHead>
                <TableHead>Khách hàng</TableHead>
                <TableHead>Đơn vị vận chuyển</TableHead>
                <TableHead>Ngày gửi</TableHead>
                <TableHead>Dự kiến giao</TableHead>
                <TableHead className="text-center">Trạng thái</TableHead>
                <TableHead className="text-center">Theo dõi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredShipments.map((shipment) => {
                const StatusIcon = statusConfig[shipment.status as keyof typeof statusConfig].icon;
                return (
                  <TableRow key={shipment.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{shipment.trackingNumber}</p>
                        <p className="text-xs text-gray-500">{shipment.orderId}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{shipment.customer}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin size={12} />
                          {shipment.destination.slice(0, 30)}...
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{shipment.carrier}</TableCell>
                    <TableCell className="text-sm">{shipment.shipDate}</TableCell>
                    <TableCell className="text-sm">{shipment.estimatedDate}</TableCell>
                    <TableCell className="text-center">
                      <Badge className={statusConfig[shipment.status as keyof typeof statusConfig].color}>
                        <StatusIcon size={14} className="mr-1" />
                        {statusConfig[shipment.status as keyof typeof statusConfig].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedShipment(shipment)}
                          >
                            Theo dõi
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Theo dõi vận chuyển</DialogTitle>
                            <DialogDescription>
                              Mã vận đơn: {shipment.trackingNumber}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-6 mt-4">
                            {/* Shipment Info */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-gray-500">Khách hàng</p>
                                  <p className="font-medium">{shipment.customer}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">Đơn vị vận chuyển</p>
                                  <p className="font-medium">{shipment.carrier}</p>
                                </div>
                                <div className="col-span-2">
                                  <p className="text-sm text-gray-500">Địa chỉ giao hàng</p>
                                  <p className="font-medium">{shipment.destination}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">Số sản phẩm</p>
                                  <p className="font-medium">{shipment.items} sản phẩm</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">Khối lượng</p>
                                  <p className="font-medium">{shipment.weight}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">Ngày gửi</p>
                                  <p className="font-medium">{shipment.shipDate}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">Dự kiến giao</p>
                                  <p className="font-medium">{shipment.estimatedDate}</p>
                                </div>
                              </div>
                            </div>

                            {/* Timeline */}
                            <div>
                              <h3 className="font-semibold mb-4">Lịch sử vận chuyển</h3>
                              <div className="relative">
                                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                                <div className="space-y-6">
                                  {shipment.timeline.map((event, index) => (
                                    <div key={index} className="relative flex gap-4 items-start">
                                      <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${
                                        index === 0 ? 'bg-green-500' : 'bg-gray-300'
                                      }`}>
                                        {index === 0 ? (
                                          <CheckCircle size={18} className="text-white" />
                                        ) : (
                                          <div className="w-3 h-3 bg-white rounded-full"></div>
                                        )}
                                      </div>
                                      <div className="flex-1 pb-4">
                                        <p className={`font-medium ${index === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                                          {event.status}
                                        </p>
                                        <p className="text-sm text-gray-500">{event.time}</p>
                                        <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                                          <MapPin size={12} />
                                          {event.location}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* Status Badge */}
                            <div className="flex justify-between items-center pt-4 border-t">
                              <p className="text-sm text-gray-500">Trạng thái hiện tại:</p>
                              <Badge className={statusConfig[shipment.status as keyof typeof statusConfig].color}>
                                {statusConfig[shipment.status as keyof typeof statusConfig].label}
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
