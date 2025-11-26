export type { IStorage } from "./drizzle-storage";

// Re-export DrizzleStorage and initialization function
export { DrizzleStorage, initializeDatabase } from "./drizzle-storage";
import { DrizzleStorage, initializeDatabase } from "./drizzle-storage";

// Initialize database and use DrizzleStorage for persistence
export const storage = new DrizzleStorage();

// Initialize database on module load
initializeDatabase().catch(console.error);
