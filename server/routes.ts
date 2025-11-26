import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { loginSchema, insertCategorySchema, insertProductSchema, insertAdminUserSchema } from "@shared/schema";
import { z } from "zod";

interface AdminSession {
  adminId?: string;
  adminEmail?: string;
  adminName?: string;
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const session = (req as any).session as AdminSession;
  if (!session?.adminId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      const admin = await storage.getAdminUserByEmail(email);
      
      if (!admin || !storage.verifyPassword(password, admin.password)) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      const session = (req as any).session;
      session.adminId = admin.id;
      session.adminEmail = admin.email;
      session.adminName = admin.name;

      res.json({ 
        success: true, 
        admin: { 
          id: admin.id, 
          email: admin.email, 
          name: admin.name, 
          role: admin.role 
        } 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    const session = (req as any).session;
    if (session?.destroy) {
      session.destroy((err: any) => {
        if (err) {
          return res.status(500).json({ error: "Logout failed" });
        }
        res.json({ success: true });
      });
    } else {
      res.json({ success: true });
    }
  });

  app.get("/api/admin/me", requireAdmin, async (req, res) => {
    const session = (req as any).session as AdminSession;
    const admin = await storage.getAdminUser(session.adminId!);
    if (!admin) {
      return res.status(404).json({ error: "Admin not found" });
    }
    res.json({ 
      id: admin.id, 
      email: admin.email, 
      name: admin.name, 
      role: admin.role 
    });
  });

  app.get("/api/admin/dashboard", requireAdmin, async (req, res) => {
    const stats = await storage.getDashboardStats();
    res.json(stats);
  });

  app.get("/api/admin/orders", requireAdmin, async (req, res) => {
    const orders = await storage.getAllOrders();
    res.json(orders);
  });

  app.get("/api/admin/orders/:id", requireAdmin, async (req, res) => {
    const order = await storage.getOrder(req.params.id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(order);
  });

  app.patch("/api/admin/orders/:id/status", requireAdmin, async (req, res) => {
    const { status } = req.body;
    const order = await storage.updateOrderStatus(req.params.id, status);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(order);
  });

  app.patch("/api/admin/orders/:id/payment", requireAdmin, async (req, res) => {
    const { status } = req.body;
    const order = await storage.updatePaymentStatus(req.params.id, status);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(order);
  });

  app.get("/api/admin/products", requireAdmin, async (req, res) => {
    const products = await storage.getAllProducts();
    res.json(products);
  });

  app.get("/api/admin/products/:id", requireAdmin, async (req, res) => {
    const product = await storage.getProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  });

  app.post("/api/admin/products", requireAdmin, async (req, res) => {
    try {
      const productData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(productData);
      res.status(201).json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: "Failed to create product" });
    }
  });

  app.put("/api/admin/products/:id", requireAdmin, async (req, res) => {
    const product = await storage.updateProduct(req.params.id, req.body);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  });

  app.delete("/api/admin/products/:id", requireAdmin, async (req, res) => {
    const success = await storage.deleteProduct(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ success: true });
  });

  app.patch("/api/admin/products/:id/visibility", requireAdmin, async (req, res) => {
    const product = await storage.toggleProductVisibility(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  });

  app.get("/api/admin/categories", requireAdmin, async (req, res) => {
    const categories = await storage.getAllCategories();
    res.json(categories);
  });

  app.post("/api/admin/categories", requireAdmin, async (req, res) => {
    try {
      const categoryData = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(categoryData);
      res.status(201).json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: "Failed to create category" });
    }
  });

  app.put("/api/admin/categories/:id", requireAdmin, async (req, res) => {
    const category = await storage.updateCategory(req.params.id, req.body);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json(category);
  });

  app.delete("/api/admin/categories/:id", requireAdmin, async (req, res) => {
    const success = await storage.deleteCategory(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json({ success: true });
  });

  app.get("/api/admin/customers", requireAdmin, async (req, res) => {
    const customers = await storage.getAllCustomers();
    res.json(customers);
  });

  app.get("/api/admin/users", requireAdmin, async (req, res) => {
    const admins = await storage.getAllAdminUsers();
    res.json(admins.map(a => ({ id: a.id, email: a.email, name: a.name, role: a.role, createdAt: a.createdAt })));
  });

  app.post("/api/admin/users", requireAdmin, async (req, res) => {
    try {
      const adminData = insertAdminUserSchema.parse(req.body);
      const existingAdmin = await storage.getAdminUserByEmail(adminData.email);
      if (existingAdmin) {
        return res.status(400).json({ error: "Email already exists" });
      }
      const admin = await storage.createAdminUser(adminData);
      res.status(201).json({ id: admin.id, email: admin.email, name: admin.name, role: admin.role });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors[0].message });
      }
      res.status(500).json({ error: "Failed to create admin user" });
    }
  });

  app.delete("/api/admin/users/:id", requireAdmin, async (req, res) => {
    const session = (req as any).session as AdminSession;
    if (req.params.id === session.adminId) {
      return res.status(400).json({ error: "Cannot delete yourself" });
    }
    const success = await storage.deleteAdminUser(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Admin not found" });
    }
    res.json({ success: true });
  });

  const httpServer = createServer(app);
  return httpServer;
}
