const axios = require('axios');

async function createUser() {
  try {
    const response = await axios.post('http://localhost:3000/users', {
      email: 'test@example.com',
      name: 'Test User',
      password: 'password123'
    });
    console.log(response.data);
    return response.data.id;
  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
  }
}

async function getUsers() {
  try {
    const response = await axios.get('http://localhost:3000/users');
    console.log(response.data);
  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
  }
}

async function deleteUser(userId) {
  try {
    const response = await axios.delete(`http://localhost:3000/users/${userId}`);
    console.log(response.data);
  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
  }
}

(async () => {
  const userId = await createUser();
  getUsers();
  if (userId) {
    deleteUser(userId);
  }
})();