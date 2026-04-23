/* ----------------------------------------
   Enums / Literal Types
----------------------------------------- */

export type UserRole = String;   //"admin" | "user";

export type AccessLevel =String;
  // | "Super Admin"
  // | "Admin"
  // | "Manager";

export type Permission =String;
  // | "add_product"
  // | "delete_user"
  // | "manage_orders";

/* ----------------------------------------
   Reusable Base Entity
----------------------------------------- */

export interface BaseEntity {
  createdAt: Date;
  updatedAt?: Date;
}

/* ----------------------------------------
   User Stats Interface
----------------------------------------- */

export interface UserStats {
  orders: number;
  wishlist: number;
  cart: number;
  savedPayments: number;
  managedProducts: number;
  managedOrders: number;
}

/* ----------------------------------------
   Main User Interface
----------------------------------------- */

export interface User extends BaseEntity {
  id: number;                // Always recommended in real apps
  name: string;
  email: string;
  phone: string;

  role: UserRole;
  accessLevel: AccessLevel;
  permissions: Permission[];

  department?: string;       // Optional in scalable systems
  lastLogin?: Date;

  stats: UserStats;
}
