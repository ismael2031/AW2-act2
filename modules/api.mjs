export async function getUsers() {
  try {
    const res = await fetch('https://api.escuelajs.co/api/v1/users');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
  }
}