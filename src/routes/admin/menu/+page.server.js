import { createConnection } from '$lib/database/mysql';
import { redirect } from '@sveltejs/kit';

export async function load({locals}) {
  if (!locals.user || locals.user.role !== 'admin') {
		redirect(302, '/login');
	}
  const connection = await createConnection();
  const [drinks] = await connection.execute('SELECT * FROM drinks ORDER BY category, name');
  connection.release();

  return { drinks };
}