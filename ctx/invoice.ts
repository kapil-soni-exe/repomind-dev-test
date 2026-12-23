import { getConnection } from "./pool";

export async function saveInvoice(userId: string, amount: number) {
  const conn = await getConnection();
  const result = await conn.query(
    "INSERT INTO invoices (user_id, amount) VALUES ($1, $2)",
    [userId, amount],
  );
  if (result.rowCount === 0) {
    throw new Error("Invoice not saved");
  }
  conn.release();
  return result.rowCount;
}
