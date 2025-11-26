import { db } from "./db";
import {
  type User, type InsertUser,
  type AdminUser, type InsertAdminUser,
  type Category, type InsertCategory,
  type Product, type InsertProduct,
  type Order, type InsertOrder,
  type Customer, type InsertCustomer,
  type OrderStatus, type PaymentStatus,
  users,
  adminUsers,
  categories,
  products,
  orders,
  customers,
} from "@shared/schema";
import { createHash, randomUUID } from "crypto";
import { eq, and, lt } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getAdminUser(id: string): Promise<AdminUser | undefined>;
  getAdminUserByEmail(email: string): Promise<AdminUser | undefined>;
  getAllAdminUsers(): Promise<AdminUser[]>;
  createAdminUser(admin: InsertAdminUser): Promise<AdminUser>;
  deleteAdminUser(id: string): Promise<boolean>;

  getAllCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;

  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  toggleProductVisibility(id: string): Promise<Product | undefined>;

  getAllOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: OrderStatus): Promise<Order | undefined>;
  updatePaymentStatus(id: string, status: PaymentStatus): Promise<Order | undefined>;

  getAllCustomers(): Promise<Customer[]>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;

  getDashboardStats(): Promise<{
    totalOrders: number;
    pendingOrders: number;
    completedOrders: number;
    totalProducts: number;
    lowStockProducts: number;
    totalRevenue: number;
  }>;
}

export class DrizzleStorage implements IStorage {
  private hashPassword(password: string): string {
    return createHash('sha256').update(password).digest('hex');
  }

  verifyPassword(inputPassword: string, storedHash: string): boolean {
    return this.hashPassword(inputPassword) === storedHash;
  }

  hashPasswordPublic(password: string): string {
    return this.hashPassword(password);
  }

  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const id = randomUUID();
    const newUser: User = {
      id,
      username: user.username,
      password: this.hashPassword(user.password),
    };
    await db.insert(users).values(newUser);
    return newUser;
  }

  async getAdminUser(id: string): Promise<AdminUser | undefined> {
    const result = await db.select().from(adminUsers).where(eq(adminUsers.id, id)).limit(1);
    return result[0];
  }

  async getAdminUserByEmail(email: string): Promise<AdminUser | undefined> {
    const result = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
    return result[0];
  }

  async getAllAdminUsers(): Promise<AdminUser[]> {
    return await db.select().from(adminUsers);
  }

  async createAdminUser(admin: InsertAdminUser): Promise<AdminUser> {
    const id = randomUUID();
    const hashedPassword = this.hashPassword(admin.password);
    const newAdmin: AdminUser = {
      id,
      email: admin.email,
      password: hashedPassword,
      name: admin.name,
      role: admin.role || "admin",
      createdAt: new Date(),
    };
    await db.insert(adminUsers).values(newAdmin);
    return newAdmin;
  }

  async deleteAdminUser(id: string): Promise<boolean> {
    const result = await db.delete(adminUsers).where(eq(adminUsers.id, id));
    return true;
  }

  async getAllCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async getCategory(id: string): Promise<Category | undefined> {
    const result = await db.select().from(categories).where(eq(categories.id, id)).limit(1);
    return result[0];
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const newCategory: Category = {
      id,
      name: category.name,
      slug: category.slug,
      description: category.description || null,
      image: category.image || null,
      productCount: 0,
    };
    await db.insert(categories).values(newCategory);
    return newCategory;
  }

  async updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined> {
    const result = await db.update(categories).set(category).where(eq(categories.id, id)).returning();
    return result[0];
  }

  async deleteCategory(id: string): Promise<boolean> {
    await db.delete(categories).where(eq(categories.id, id));
    return true;
  }

  async getAllProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
    return result[0];
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = {
      id,
      name: product.name,
      slug: product.slug,
      description: product.description || null,
      price: product.price,
      originalPrice: product.originalPrice || null,
      categoryId: product.categoryId || null,
      categoryName: product.categoryName || null,
      images: product.images || [],
      stock: product.stock || 0,
      isVisible: product.isVisible ?? true,
      rating: 5,
      ratingCount: 0,
      createdAt: new Date(),
    };
    await db.insert(products).values(newProduct);
    return newProduct;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const result = await db.update(products).set(product).where(eq(products.id, id)).returning();
    return result[0];
  }

  async deleteProduct(id: string): Promise<boolean> {
    await db.delete(products).where(eq(products.id, id));
    return true;
  }

  async toggleProductVisibility(id: string): Promise<Product | undefined> {
    const product = await this.getProduct(id);
    if (!product) return undefined;
    const result = await db.update(products).set({ isVisible: !product.isVisible }).where(eq(products.id, id)).returning();
    return result[0];
  }

  async getAllOrders(): Promise<Order[]> {
    return await db.select().from(orders);
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
    return result[0];
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const newOrder: Order = {
      id,
      orderNumber: order.orderNumber,
      customerId: order.customerId || null,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone || null,
      city: order.city || null,
      shippingAddress: order.shippingAddress || null,
      items: order.items,
      subtotal: order.subtotal,
      shipping: order.shipping || 0,
      total: order.total,
      paymentMethod: order.paymentMethod || "cod",
      paymentStatus: order.paymentStatus || "pending",
      orderStatus: order.orderStatus || "pending",
      notes: order.notes || null,
      createdAt: new Date(),
    };
    await db.insert(orders).values(newOrder);
    return newOrder;
  }

  async updateOrderStatus(id: string, status: OrderStatus): Promise<Order | undefined> {
    const result = await db.update(orders).set({ orderStatus: status }).where(eq(orders.id, id)).returning();
    return result[0];
  }

  async updatePaymentStatus(id: string, status: PaymentStatus): Promise<Order | undefined> {
    const result = await db.update(orders).set({ paymentStatus: status }).where(eq(orders.id, id)).returning();
    return result[0];
  }

  async getAllCustomers(): Promise<Customer[]> {
    return await db.select().from(customers);
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    const result = await db.select().from(customers).where(eq(customers.id, id)).limit(1);
    return result[0];
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const newCustomer: Customer = {
      id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone || null,
      address: customer.address || null,
      totalOrders: 0,
      totalSpent: 0,
      createdAt: new Date(),
    };
    await db.insert(customers).values(newCustomer);
    return newCustomer;
  }

  async getDashboardStats(): Promise<{
    totalOrders: number;
    pendingOrders: number;
    completedOrders: number;
    totalProducts: number;
    lowStockProducts: number;
    totalRevenue: number;
  }> {
    const allOrders = await this.getAllOrders();
    const allProducts = await this.getAllProducts();

    return {
      totalOrders: allOrders.length,
      pendingOrders: allOrders.filter(o => o.orderStatus === "pending").length,
      completedOrders: allOrders.filter(o => o.orderStatus === "completed").length,
      totalProducts: allProducts.length,
      lowStockProducts: allProducts.filter(p => (p.stock || 0) <= 5).length,
      totalRevenue: allOrders.filter(o => o.paymentStatus === "paid").reduce((sum, o) => sum + o.total, 0),
    };
  }
}

export async function initializeDatabase() {
  try {
    const existingAdmin = await new DrizzleStorage().getAdminUserByEmail("admin@teqnest.pk");
    if (!existingAdmin) {
      const storage = new DrizzleStorage();
      await storage.createAdminUser({
        email: "admin@teqnest.pk",
        password: "admin123",
        name: "Achy Miya",
        role: "super_admin",
      });

      // Seed categories
      const categoriesData = [
        { name: "AirPods", slug: "airpods", description: "Premium wireless earbuds" },
        { name: "SmartWatches", slug: "smartwatches", description: "Smart wearable devices" },
        { name: "Speakers", slug: "speakers", description: "Bluetooth speakers" },
        { name: "Phone Covers", slug: "phone-covers", description: "Protective phone cases" },
        { name: "HeadPhones", slug: "headphones", description: "Over-ear headphones" },
        { name: "Chargers", slug: "chargers", description: "Mobile chargers and cables" },
        { name: "Cooling Fans", slug: "cooling-fans", description: "Phone cooling accessories" },
        { name: "Power Banks", slug: "power-banks", description: "Portable power banks" },
      ];

      for (const cat of categoriesData) {
        await storage.createCategory(cat);
      }

      // Seed products
      const productsData = [
        { name: "HK10 Pro Max Smart Watch", price: 6449, originalPrice: 12299, categoryName: "SmartWatches", stock: 25, isVisible: true },
        { name: "JS Watch 7 Ultra 47mm", price: 4699, originalPrice: 9399, categoryName: "SmartWatches", stock: 15, isVisible: true },
        { name: "Premium Wireless Earbuds Pro", price: 4499, originalPrice: 8999, categoryName: "AirPods", stock: 30, isVisible: true },
        { name: "Pro Max Wireless Earbuds", price: 5999, originalPrice: 11999, categoryName: "AirPods", stock: 20, isVisible: true },
        { name: "Premium iPhone Case Gradient", price: 1499, originalPrice: 2999, categoryName: "Phone Covers", stock: 50, isVisible: true },
        { name: "Metal Protective iPhone Kit", price: 3149, originalPrice: 6299, categoryName: "Phone Covers", stock: 35, isVisible: true },
        { name: "Portable Bluetooth Speaker", price: 3999, originalPrice: 7999, categoryName: "Speakers", stock: 3, isVisible: true },
        { name: "Premium Over-Ear Headphones", price: 7999, originalPrice: 15999, categoryName: "HeadPhones", stock: 12, isVisible: true },
        { name: "65W Fast Charger", price: 1899, originalPrice: 3799, categoryName: "Chargers", stock: 45, isVisible: true },
        { name: "20000mAh Power Bank", price: 4299, originalPrice: 8599, categoryName: "Power Banks", stock: 2, isVisible: false },
      ];

      for (const prod of productsData) {
        await storage.createProduct({
          name: prod.name,
          slug: prod.name.toLowerCase().replace(/\s+/g, '-'),
          description: `High-quality ${prod.name} with premium features`,
          price: prod.price,
          originalPrice: prod.originalPrice,
          categoryName: prod.categoryName,
          categoryId: null,
          images: [],
          stock: prod.stock,
          isVisible: prod.isVisible,
        });
      }

      console.log("✅ Database initialized with seed data");
    }
  } catch (error) {
    console.error("Database initialization error:", error);
  }
}
