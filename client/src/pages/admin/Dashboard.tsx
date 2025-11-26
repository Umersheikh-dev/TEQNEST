import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ShoppingCart, 
  Clock, 
  CheckCircle, 
  Package, 
  AlertTriangle,
  DollarSign 
} from "lucide-react";

interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalProducts: number;
  lowStockProducts: number;
  totalRevenue: number;
}

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/admin/dashboard"],
  });

  const statCards = [
    { 
      title: "Total Orders", 
      value: stats?.totalOrders || 0, 
      icon: ShoppingCart, 
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10"
    },
    { 
      title: "Pending Orders", 
      value: stats?.pendingOrders || 0, 
      icon: Clock, 
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    { 
      title: "Completed Orders", 
      value: stats?.completedOrders || 0, 
      icon: CheckCircle, 
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    { 
      title: "Total Products", 
      value: stats?.totalProducts || 0, 
      icon: Package, 
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    { 
      title: "Low Stock Alerts", 
      value: stats?.lowStockProducts || 0, 
      icon: AlertTriangle, 
      color: "text-red-400",
      bgColor: "bg-red-500/10"
    },
    { 
      title: "Total Revenue", 
      value: `₨ ${(stats?.totalRevenue || 0).toLocaleString()}`, 
      icon: DollarSign, 
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10"
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white" data-testid="text-dashboard-title">Dashboard</h1>
        <p className="text-gray-400 mt-1">Welcome to the Teqnest admin panel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={index} 
              className="bg-[#0d2847] border-cyan-500/20"
              data-testid={`card-stat-${index}`}
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-md ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <Skeleton className="h-8 w-24 bg-gray-700" />
                ) : (
                  <p className={`text-2xl font-bold ${stat.color}`} data-testid={`text-stat-${index}`}>
                    {stat.value}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-[#0d2847] border-cyan-500/20">
          <CardHeader>
            <CardTitle className="text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <a 
              href="/admin/orders" 
              className="flex items-center gap-3 p-3 rounded-md bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition-colors"
              data-testid="link-quick-orders"
            >
              <ShoppingCart className="h-5 w-5" />
              <span>View Recent Orders</span>
            </a>
            <a 
              href="/admin/products" 
              className="flex items-center gap-3 p-3 rounded-md bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors"
              data-testid="link-quick-products"
            >
              <Package className="h-5 w-5" />
              <span>Manage Products</span>
            </a>
            {(stats?.lowStockProducts || 0) > 0 && (
              <a 
                href="/admin/products" 
                className="flex items-center gap-3 p-3 rounded-md bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                data-testid="link-quick-lowstock"
              >
                <AlertTriangle className="h-5 w-5" />
                <span>Check Low Stock Items ({stats?.lowStockProducts})</span>
              </a>
            )}
          </CardContent>
        </Card>

        <Card className="bg-[#0d2847] border-cyan-500/20">
          <CardHeader>
            <CardTitle className="text-white">System Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center p-3 rounded-md bg-white/5">
              <span className="text-gray-400">Platform</span>
              <span className="text-white">Teqnest E-Commerce</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-md bg-white/5">
              <span className="text-gray-400">Version</span>
              <span className="text-cyan-400">1.0.0</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-md bg-white/5">
              <span className="text-gray-400">Status</span>
              <span className="text-green-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                Online
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
