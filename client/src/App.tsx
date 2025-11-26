import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminOrders from "@/pages/admin/Orders";
import AdminProducts from "@/pages/admin/Products";
import AdminCategories from "@/pages/admin/Categories";
import AdminUsers from "@/pages/admin/Users";
import AdminLayout from "@/components/admin/AdminLayout";

interface AdminData {
  id: string;
  email: string;
  name: string;
  role: string;
}

function AdminRouter({ admin, onLogout }: { admin: AdminData; onLogout: () => void }) {
  return (
    <AdminLayout adminName={admin.name} onLogout={onLogout}>
      <Switch>
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/admin/orders" component={AdminOrders} />
        <Route path="/admin/products" component={AdminProducts} />
        <Route path="/admin/categories" component={AdminCategories} />
        <Route path="/admin/users" component={AdminUsers} />
        <Route component={AdminDashboard} />
      </Switch>
    </AdminLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [location, setLocation] = useLocation();
  const [admin, setAdmin] = useState<AdminData | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    if (location.startsWith("/admin") && location !== "/admin/login") {
      checkAdminAuth();
    } else {
      setIsCheckingAuth(false);
    }
  }, [location]);

  const checkAdminAuth = async () => {
    try {
      const response = await fetch("/api/admin/me");
      if (response.ok) {
        const data = await response.json();
        setAdmin(data);
      } else {
        setAdmin(null);
      }
    } catch (error) {
      setAdmin(null);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const handleLogin = (adminData: AdminData) => {
    setAdmin(adminData);
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch (error) {
      console.error("Logout error:", error);
    }
    setAdmin(null);
    setLocation("/admin/login");
  };

  const isAdminRoute = location.startsWith("/admin");
  const isAdminLoginRoute = location === "/admin/login";

  if (isAdminRoute && !isAdminLoginRoute && isCheckingAuth) {
    return (
      <div className="min-h-screen bg-[#0a1628] flex items-center justify-center">
        <div className="text-cyan-400 text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        {isAdminRoute ? (
          admin && !isAdminLoginRoute ? (
            <AdminRouter admin={admin} onLogout={handleLogout} />
          ) : (
            <AdminLogin onLogin={handleLogin} />
          )
        ) : (
          <Router />
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
