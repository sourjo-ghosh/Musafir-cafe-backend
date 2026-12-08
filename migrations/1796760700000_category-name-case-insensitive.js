/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 */
export const up = (pgm) => {
  pgm.sql(`
    CREATE UNIQUE INDEX categories_category_name_normalized_unique
    ON categories (LOWER(BTRIM(category_name)));
  `);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 */
export const down = (pgm) => {
  pgm.sql(`
    DROP INDEX categories_category_name_normalized_unique;
  `);
};
