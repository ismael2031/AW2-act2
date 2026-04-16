import { getUsers } from './modules/api.mjs';
import { saveData, readData } from './modules/file.mjs';

async function main() {
  try {
    const data = await getUsers();

    const users = data.map(user => ({
      id: user.id,
      email: user.email,
      name: user.name
    }));

    await saveData(users);

    const result = await readData();
    console.log(result);

  } catch (error) {
    console.error('Error:', error);
  }
}

main();

