const axios = require('axios');

const testTenantRegistration = async () => {
  try {
    const response = await axios.post('http://localhost:3000/api/auth/register/tenant', {
      email: 'testtenant@example.com',
      password: 'password123',
      name: 'Test Tenant',
      roomNumber: '101'
    });

  // Test script executed; response received
  } catch (error) {
    if (error.response) {
      console.error('Error Response:', error.response.data);
    } else {
      console.error('Error:', error.message);
    }
  }
};

testTenantRegistration();