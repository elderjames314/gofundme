import { db } from "../db";

export interface Customer {
  id?: number;
  first_name: string;
  last_name: string;
  age: number;
}

export const CustomerService = {
  async getAll(): Promise<Customer[]> {
    const [rows] = await db.query("SELECT * FROM customers");
    return rows as Customer[];
  },

  async create(data: Omit<Customer, "id">) {
    const { first_name, last_name, age } = data;
    const [result]: any = await db.query(
      "INSERT INTO customers (first_name, last_name, age) VALUES (?, ?, ?)",
      [first_name, last_name, age],
    );
    return { id: result.insertId, ...data };
  },

  async update(id: number, data: Partial<Customer>) {
    await db.query("UPDATE customers SET ? WHERE id = ?", [data, id]);
    return { id, ...data };
  },

  async delete(id: number) {
    await db.query("DELETE FROM customers WHERE id = ?", [id]);
    return { id };
  },
};
