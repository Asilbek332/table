const API_BASE_URL = 'https://jsonplaceholder.typicode.com/users';

export const userService = {
  async getAll() {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) throw new Error("Serverdan ma'lumotlarni olishda xatolik yuz berdi");
    return response.json();
  },

  async create(payload) {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error("Yangi foydalanuvchi yaratishda xatolik yuz berdi");
    return response.json();
  },

  async update(id, payload) {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error("Ma'lumotlarni yangilashda xatolik yuz berdi");
    return response.json();
  },

  async remove(id) {
    const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error("O'chirishda xatolik yuz berdi");
    return true;
  },
};
