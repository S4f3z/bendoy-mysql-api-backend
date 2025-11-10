// src/models/product.model.js
const pool = require('../db');

class Product {
  static async findAll() {
    const query = 'SELECT * FROM products ORDER BY id';
    const { rows } = await pool.query(query);
    return rows;
  }

  static async create({ name, description, price }) {
    const query = `
      INSERT INTO products (name, description, price)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const { rows } = await pool.query(query, [name, description, price]);
    return rows[0];
  }

  static async update(id, { name, description, price }) {
    const query = `
      UPDATE products
      SET name = $1, description = $2, price = $3
      WHERE id = $4
      RETURNING *
    `;
    const { rows } = await pool.query(query, [name, description, price, id]);
    return rows[0];
  }

  static async delete(id) {
    const query = 'DELETE FROM products WHERE id = $1';
    await pool.query(query, [id]);
    return true;
  }
}

module.exports = Product;
