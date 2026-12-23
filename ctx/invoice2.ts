import { getConnection } from "./pool";

export async function saveRefund(userId: string, amount: number) {
  const conn = await getConnection();
  try {
    const result = await conn.query(
      "INSERT INTO refunds (user_id, amount) VALUES ($1, $2)",
      [userId, amount],
    );
    if (result.rowCount === 0) {
      throw new Error("Refund not saved");
    }
    return result.rowCount;
  } finally {
    conn.release();
  }
}


