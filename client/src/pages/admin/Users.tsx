import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Plus, Trash2, Users, UserCog, Shield } from "lucide-react";
import type { Customer } from "@shared/schema";

interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

export default function AdminUsers() {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin",
  });

  const { data: admins, isLoading: adminsLoading } = useQuery<AdminUser[]>({
    queryKey: ["/api/admin/users"],
  });

  const { data: customers, isLoading: customersLoading } = useQuery<Customer[]>({
    queryKey: ["/api/admin/customers"],
  });

  const createAdminMutation = useMutation({
    mutationFn: async (data: any) => apiRequest("POST", "/api/admin/users", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "Admin user created successfully" });
      setIsDialogOpen(false);
      setFormData({ name: "", email: "", password: "", role: "admin" });
    },
    onError: (error: any) => {
      toast({ title: error.message || "Failed to create admin", variant: "destructive" });
    },
  });

  const deleteAdminMutation = useMutation({
    mutationFn: async (id: string) => apiRequest("DELETE", `/api/admin/users/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "Admin user deleted successfully" });
    },
    onError: (error: any) => {
      toast({ title: error.message || "Failed to delete admin", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createAdminMutation.mutate(formData);
  };

  const formatDate = (date: string | Date | null) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-PK", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white" data-testid="text-users-title">User Management</h1>
        <p className="text-gray-400 mt-1">Manage admin users and view customers</p>
      </div>

      <Tabs defaultValue="admins" className="space-y-6">
        <TabsList className="bg-[#0d2847] border border-cyan-500/20">
          <TabsTrigger 
            value="admins" 
            className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
            data-testid="tab-admins"
          >
            <Shield className="h-4 w-4 mr-2" />
            Admin Users
          </TabsTrigger>
          <TabsTrigger 
            value="customers" 
            className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
            data-testid="tab-customers"
          >
            <Users className="h-4 w-4 mr-2" />
            Customers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="admins">
          <Card className="bg-[#0d2847] border-cyan-500/20">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-white flex items-center gap-2">
                <UserCog className="h-5 w-5 text-cyan-400" />
                Admin Users ({admins?.length || 0})
              </CardTitle>
              <Button 
                className="bg-cyan-500 hover:bg-cyan-600"
                onClick={() => setIsDialogOpen(true)}
                data-testid="button-add-admin"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Admin
              </Button>
            </CardHeader>
            <CardContent>
              {adminsLoading ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-16 bg-gray-700" />
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-cyan-500/20">
                        <TableHead className="text-gray-400">Name</TableHead>
                        <TableHead className="text-gray-400">Email</TableHead>
                        <TableHead className="text-gray-400">Role</TableHead>
                        <TableHead className="text-gray-400">Created</TableHead>
                        <TableHead className="text-gray-400">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {admins?.map((admin) => (
                        <TableRow key={admin.id} className="border-cyan-500/20">
                          <TableCell className="text-white font-medium">
                            {admin.name}
                          </TableCell>
                          <TableCell className="text-gray-400">
                            {admin.email}
                          </TableCell>
                          <TableCell>
                            <Badge className={
                              admin.role === "super_admin" 
                                ? "bg-purple-500/20 text-purple-400 border-purple-500/30"
                                : "bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
                            }>
                              {admin.role}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-400">
                            {formatDate(admin.createdAt)}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-red-400 hover:text-red-300"
                              onClick={() => {
                                if (confirm("Are you sure you want to delete this admin?")) {
                                  deleteAdminMutation.mutate(admin.id);
                                }
                              }}
                              data-testid={`button-delete-admin-${admin.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers">
          <Card className="bg-[#0d2847] border-cyan-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Users className="h-5 w-5 text-cyan-400" />
                Customers ({customers?.length || 0})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {customersLoading ? (
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-16 bg-gray-700" />
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-cyan-500/20">
                        <TableHead className="text-gray-400">Name</TableHead>
                        <TableHead className="text-gray-400">Email</TableHead>
                        <TableHead className="text-gray-400">Phone</TableHead>
                        <TableHead className="text-gray-400">Address</TableHead>
                        <TableHead className="text-gray-400">Total Orders</TableHead>
                        <TableHead className="text-gray-400">Total Spent</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {customers?.map((customer) => (
                        <TableRow key={customer.id} className="border-cyan-500/20">
                          <TableCell className="text-white font-medium">
                            {customer.name}
                          </TableCell>
                          <TableCell className="text-gray-400">
                            {customer.email}
                          </TableCell>
                          <TableCell className="text-gray-400">
                            {customer.phone || "-"}
                          </TableCell>
                          <TableCell className="text-gray-400 max-w-xs truncate">
                            {customer.address || "-"}
                          </TableCell>
                          <TableCell className="text-cyan-400">
                            {customer.totalOrders || 0}
                          </TableCell>
                          <TableCell className="text-cyan-400">
                            ₨ {(customer.totalSpent || 0).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-[#0d2847] border-cyan-500/20 text-white">
          <DialogHeader>
            <DialogTitle className="text-cyan-400">Add New Admin User</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-gray-300">Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[#0a1628] border-cyan-500/20 text-white"
                required
                data-testid="input-admin-name"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-300">Email</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-[#0a1628] border-cyan-500/20 text-white"
                required
                data-testid="input-admin-email"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-300">Password</Label>
              <Input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="bg-[#0a1628] border-cyan-500/20 text-white"
                required
                minLength={6}
                data-testid="input-admin-password"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-300">Role</Label>
              <Select 
                value={formData.role} 
                onValueChange={(value) => setFormData({ ...formData, role: value })}
              >
                <SelectTrigger className="bg-[#0a1628] border-cyan-500/20 text-white" data-testid="select-admin-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="super_admin">Super Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-cyan-500 hover:bg-cyan-600"
                disabled={createAdminMutation.isPending}
                data-testid="button-save-admin"
              >
                Create Admin
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
