import { createConnection } from '$lib/database/mysql';
import { redirect } from '@sveltejs/kit';

export async function load({ locals }) {

  const connection = await createConnection();
  const [drinks] = await connection.execute('SELECT * FROM drinks ORDER BY category, name');
  connection.release();

  return { drinks };
}

export const actions = {
  addDrink: async ({ request }) => {
    const data = await request.formData();
    const name = data.get('name');
    const description = data.get('description');
    const price = data.get('price');
    const category = data.get('category');

    const connection = await createConnection();
    await connection.execute(
      'INSERT INTO drinks (name, description, price, category) VALUES (?, ?, ?, ?)',
      [name, description, price, category]
    );
    connection.release();

    return { success: true };
  },
  
  deleteDrink: async ({ request }) => {
    const data = await request.formData();
    const id = data.get('id');

    const connection = await createConnection();
    await connection.execute('DELETE FROM drinks WHERE id = ?', [id]);
    connection.release();

    return { success: true };
  }
};