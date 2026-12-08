import pool from "../../config/db.js";



// ========== Adding Categories ===================================
export const createCategory = async (
  category_name: string,
  display_order: number,
) => {
  const results = await pool.query(`
        INSERT INTO categories (category_name, display_order)
        VALUES ($1, $2)
        RETURNING category_id, category_name, display_order`,
        [category_name, display_order]
    );
    return results.rows;
};

export const isAlreadyExist = async (category_name: string) => {
  const results = await pool.query(`
        SELECT 1 FROM categories WHERE LOWER(BTRIM(category_name)) = LOWER(BTRIM($1))`,
        [category_name]
    );
    return !!results.rows[0];
};

// ============== Get Category =======================================
export const getAllCategory = async () =>{
  const results = await pool.query(`
    SELECT category_name, display_order FROM categories
    `)
  return results.rows;
}
