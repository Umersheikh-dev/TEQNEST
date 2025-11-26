import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  FolderTree, 
  Users, 
  LogOut, 
  Menu, 
  X,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logoImg from "@assets/Screenshot_20251031_205515_1764169361852.jpg";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/users", label: "Users", icon: Users },
];

interface AdminLayoutProps {
  children: React.ReactNode;
  adminName?: string;
  onLogout: () => void;
}

export default function AdminLayout({ children, adminName = "Admin", onLogout }: AdminLayoutProps) {
  const [location] = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#0d2847] border-r border-cyan-500/20 transform transition-transform duration-300 lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-cyan-500/20">
            <Link href="/admin" className="flex items-center gap-3">
              <img src={logoImg} alt="Teqnest Logo" className="h-10 w-10 object-contain rounded" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white leading-tight">Teqnest Admin</span>
                <span className="text-xs text-cyan-400">Control Panel</span>
              </div>
            </Link>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href || 
                (item.href !== "/admin" && location.startsWith(item.href));
              
              return (
                <Link key={item.href} href={item.href}>
                  <a
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors",
                      isActive 
                        ? "bg-cyan-500/20 text-cyan-400" 
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    )}
                    onClick={() => setIsSidebarOpen(false)}
                    data-testid={`link-admin-${item.label.toLowerCase()}`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                    {isActive && <ChevronRight className="h-4 w-4 ml-auto" />}
                  </a>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-cyan-500/20">
            <div className="flex items-center gap-3 px-3 py-2 mb-2">
              <div className="h-8 w-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <span className="text-cyan-400 text-sm font-semibold">
                  {adminName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{adminName}</p>
                <p className="text-xs text-gray-400">Administrator</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-gray-400 hover:text-red-400 hover:bg-red-500/10"
              onClick={onLogout}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 h-16 bg-[#0d2847] border-b border-cyan-500/20 flex items-center px-4 gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            data-testid="button-toggle-sidebar"
          >
            {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          
          <div className="flex-1" />
          
          <Link href="/">
            <a className="text-sm text-cyan-400 hover:text-cyan-300" data-testid="link-view-store">
              View Store
            </a>
          </Link>
        </header>

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
