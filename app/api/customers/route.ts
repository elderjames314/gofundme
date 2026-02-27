// app/api/customers/route.ts
import { NextResponse } from "next/server";
import { CustomerService } from "../../lib/services/customerService";

export async function GET() {
  const customers = await CustomerService.getAll();
  return NextResponse.json(customers);
}

export async function POST(req: Request) {
  const body = await req.json();
  const newCustomer = await CustomerService.create(body);
  return NextResponse.json(newCustomer);
}
