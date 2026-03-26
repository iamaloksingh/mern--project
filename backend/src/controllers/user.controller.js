import pool from "../db/index.js";

export const createUser = async (req, res) => {
  const { name, email, phone } = req.body;

  const result = await pool.query(
    "INSERT INTO users(name, email, phone) VALUES($1,$2,$3) RETURNING *",
    [name, email, phone]
  );

  res.json(result.rows[0]);
};