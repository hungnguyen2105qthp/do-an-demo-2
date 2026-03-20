import { createBrowserRouter } from "react-router";
import { MainLayout } from "./components/MainLayout";
import { Dashboard } from "./components/Dashboard";
import { Orders } from "./components/Orders";
import { Inventory } from "./components/Inventory";
import { Reports } from "./components/Reports";
import { Settings } from "./components/Settings";
import { Customers } from "./components/Customers";
import { Suppliers } from "./components/Suppliers";
import { Invoices } from "./components/Invoices";
import { Shipping } from "./components/Shipping";
import { Analytics } from "./components/Analytics";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "warehouse/customer/dashboard", element: <Dashboard /> },
      { path: "orders", element: <Orders /> },
      { path: "inventory", element: <Inventory /> },
      { path: "customers", element: <Customers /> },
      { path: "suppliers", element: <Suppliers /> },
      { path: "invoices", element: <Invoices /> },
      { path: "shipping", element: <Shipping /> },
      { path: "analytics", element: <Analytics /> },
      { path: "reports", element: <Reports /> },
      { path: "settings", element: <Settings /> },
    ],
  },
]);