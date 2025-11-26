import { 
  type User, type InsertUser,
  type AdminUser, type InsertAdminUser,
  type Category, type InsertCategory,
  type Product, type InsertProduct,
  type Order, type InsertOrder,
  type Customer, type InsertCustomer,
  type OrderStatus, type PaymentStatus
} from "@shared/schema";
import { randomUUID, createHash } from "crypto";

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

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private adminUsers: Map<string, AdminUser>;
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private orders: Map<string, Order>;
  private customers: Map<string, Customer>;

  constructor() {
    this.users = new Map();
    this.adminUsers = new Map();
    this.categories = new Map();
    this.products = new Map();
    this.orders = new Map();
    this.customers = new Map();
    this.seedData();
  }

  private hashPassword(password: string): string {
    return createHash('sha256').update(password).digest('hex');
  }

  verifyPassword(inputPassword: string, storedHash: string): boolean {
    return this.hashPassword(inputPassword) === storedHash;
  }

  hashPasswordPublic(password: string): string {
    return this.hashPassword(password);
  }

  private seedData() {
    const adminId = randomUUID();
    this.adminUsers.set(adminId, {
      id: adminId,
      email: "admin@teqnest.pk",
      password: this.hashPassword("admin123"),
      name: "Achy Miya",
      role: "super_admin",
      createdAt: new Date(),
    });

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

    categoriesData.forEach(cat => {
      const id = randomUUID();
      this.categories.set(id, { 
        id, 
        name: cat.name, 
        slug: cat.slug, 
        description: cat.description, 
        image: null, 
        productCount: 0 
      });
    });

    const products: Omit<InsertProduct, "slug">[] = [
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

    products.forEach(prod => {
      const id = randomUUID();
      const slug = prod.name.toLowerCase().replace(/\s+/g, '-');
      this.products.set(id, { 
        id, 
        name: prod.name,
        slug,
        description: `High-quality ${prod.name} with premium features`,
        price: prod.price,
        originalPrice: prod.originalPrice || null,
        categoryId: null,
        categoryName: prod.categoryName || null,
        images: [],
        stock: prod.stock || 0,
        isVisible: prod.isVisible ?? true,
        rating: 5,
        ratingCount: Math.floor(Math.random() * 50) + 5,
        createdAt: new Date(),
      });
    });

    const customers: InsertCustomer[] = [
      { name: "Ahmed Khan", email: "ahmed@example.com", phone: "+92 300 1234567", address: "Karachi, Pakistan" },
      { name: "Sara Ali", email: "sara@example.com", phone: "+92 301 2345678", address: "Lahore, Pakistan" },
      { name: "Usman Malik", email: "usman@example.com", phone: "+92 302 3456789", address: "Islamabad, Pakistan" },
      { name: "Fatima Hassan", email: "fatima@example.com", phone: "+92 303 4567890", address: "Rawalpindi, Pakistan" },
    ];

    customers.forEach(cust => {
      const id = randomUUID();
      this.customers.set(id, { 
        id, 
        name: cust.name, 
        email: cust.email, 
        phone: cust.phone || null, 
        address: cust.address || null, 
        totalOrders: 0, 
        totalSpent: 0, 
        createdAt: new Date() 
      });
    });

    const productList = Array.from(this.products.values());
    const customerList = Array.from(this.customers.values());

    const orderStatuses: Array<"pending" | "processing" | "shipped" | "completed" | "cancelled"> = 
      ["pending", "processing", "shipped", "completed", "cancelled"];
    const paymentStatuses: Array<"pending" | "paid" | "failed" | "refunded"> = 
      ["pending", "paid", "paid", "paid"];

    for (let i = 1; i <= 12; i++) {
      const id = randomUUID();
      const customer = customerList[Math.floor(Math.random() * customerList.length)];
      const numItems = Math.floor(Math.random() * 3) + 1;
      const items = [];
      let subtotal = 0;

      for (let j = 0; j < numItems; j++) {
        const product = productList[Math.floor(Math.random() * productList.length)];
        const quantity = Math.floor(Math.random() * 2) + 1;
        items.push({
          productId: product.id,
          productName: product.name,
          quantity,
          price: product.price,
        });
        subtotal += product.price * quantity;
      }

      const shipping = 250;
      const total = subtotal + shipping;
      const orderStatus = orderStatuses[Math.floor(Math.random() * orderStatuses.length)];
      const paymentStatus = orderStatus === "cancelled" ? "refunded" : 
                           orderStatus === "pending" ? "pending" : "paid";

      this.orders.set(id, {
        id,
        orderNumber: `ORD-${String(1000 + i).padStart(4, '0')}`,
        customerId: customer.id || null,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone || null,
        shippingAddress: customer.address || null,
        items,
        subtotal,
        shipping,
        total,
        paymentStatus,
        orderStatus,
        notes: null,
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      });
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAdminUser(id: string): Promise<AdminUser | undefined> {
    return this.adminUsers.get(id);
  }

  async getAdminUserByEmail(email: string): Promise<AdminUser | undefined> {
    return Array.from(this.adminUsers.values()).find(admin => admin.email === email);
  }

  async getAllAdminUsers(): Promise<AdminUser[]> {
    return Array.from(this.adminUsers.values());
  }

  async createAdminUser(admin: InsertAdminUser): Promise<AdminUser> {
    const id = randomUUID();
    const newAdmin: AdminUser = { 
      id, 
      email: admin.email, 
      password: this.hashPassword(admin.password), 
      name: admin.name, 
      role: admin.role || "admin", 
      createdAt: new Date() 
    };
    this.adminUsers.set(id, newAdmin);
    return newAdmin;
  }

  async deleteAdminUser(id: string): Promise<boolean> {
    return this.adminUsers.delete(id);
  }

  async getAllCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const newCategory: Category = { 
      id, 
      name: category.name, 
      slug: category.slug, 
      description: category.description || null, 
      image: category.image || null, 
      productCount: 0 
    };
    this.categories.set(id, newCategory);
    return newCategory;
  }

  async updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined> {
    const existing = this.categories.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...category };
    this.categories.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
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
      stock: product.stock ?? 0,
      isVisible: product.isVisible ?? true,
      rating: 5, 
      ratingCount: 0, 
      createdAt: new Date() 
    };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...product };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async toggleProductVisibility(id: string): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, isVisible: !existing.isVisible };
    this.products.set(id, updated);
    return updated;
  }

  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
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
      shippingAddress: order.shippingAddress || null,
      items: order.items,
      subtotal: order.subtotal,
      shipping: order.shipping ?? 0,
      total: order.total,
      paymentStatus: order.paymentStatus || "pending",
      orderStatus: order.orderStatus || "pending",
      notes: order.notes || null,
      createdAt: new Date() 
    };
    this.orders.set(id, newOrder);
    return newOrder;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const existing = this.orders.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, orderStatus: status };
    this.orders.set(id, updated);
    return updated;
  }

  async updatePaymentStatus(id: string, status: string): Promise<Order | undefined> {
    const existing = this.orders.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, paymentStatus: status };
    this.orders.set(id, updated);
    return updated;
  }

  async getAllCustomers(): Promise<Customer[]> {
    return Array.from(this.customers.values());
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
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
      createdAt: new Date() 
    };
    this.customers.set(id, newCustomer);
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
    const orders = Array.from(this.orders.values());
    const products = Array.from(this.products.values());

    return {
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => o.orderStatus === "pending").length,
      completedOrders: orders.filter(o => o.orderStatus === "completed").length,
      totalProducts: products.length,
      lowStockProducts: products.filter(p => (p.stock || 0) <= 5).length,
      totalRevenue: orders.filter(o => o.paymentStatus === "paid").reduce((sum, o) => sum + o.total, 0),
    };
  }
}

export const storage = new MemStorage();
