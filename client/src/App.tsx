import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "./lib/cartContext";
import AnnouncementBar from "@/components/AnnouncementBar";
import Home from "@/pages/Home";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import About from "@/pages/info/About";
import Contact from "@/pages/info/Contact";
import Policies from "@/pages/info/Policies";
import TrackOrder from "@/pages/service/TrackOrder";
import Help from "@/pages/service/Help";
import FAQ from "@/pages/service/FAQ";
import CategoryProducts from "@/pages/categories/CategoryProducts";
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
      <Route path="/cart" component={Cart} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/shipping-policy" component={Policies} />
      <Route path="/return-policy" component={Policies} />
      <Route path="/privacy-policy" component={Policies} />
      <Route path="/terms-conditions" component={Policies} />
      <Route path="/track-order" component={TrackOrder} />
      <Route path="/help" component={Help} />
      <Route path="/faqs" component={FAQ} />
      <Route path="/category/:slug" component={CategoryProducts} />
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
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          {!isAdminRoute && <AnnouncementBar />}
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
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
