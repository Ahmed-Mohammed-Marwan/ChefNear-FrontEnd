import axios from 'axios';

const API_BASE_URL = 'https://chefnear.runasp.net/api';

const fetchingApi = async (method, endpoint, data = null) => {
  
try {
  const response = await axios[method](`${API_BASE_URL}/${endpoint}`, data);
  return response.data;
} catch (error) {
  console.error('Error fetching data:', error);
  throw error;
}

  }

/**
 * Registers a new user.
 * @param {object} userData - The user data for registration.
 * @param {string} userData.email - The user's email.
 * @param {string} userData.password - The user's password.
 * @param {string} userData.confirmPassword - The user's password confirmation.
 * @param {string} userData.displayName - The user's display name.
 * @param {string} userData.phoneNumber - The user's phone number.
 * @param {number} userData.role - The user's role (1 for Chef, 2 for User).
 * @returns {Promise<any>} The response from the API.
 */
export const registerUser = (userData) => {
  // return axios.post(`${API_BASE_URL}/v1/Auth/register`, userData);
  return fetchingApi('post', 'v1/Auth/register', userData);
};

export const loginUser = async(userData) => {
return fetchingApi('post', 'v1/Auth/login', userData);
};

//////////////////////////////////////////////////////////////////


export const getCategories = async (CategoriesData) => {
  
// try {
//   const response = await axios.get(`${API_BASE_URL}/Categories`);
//   return response.data;
// } catch (error) {
//   console.error('Error fetching categories:', error);
//   throw error;
// }
return fetchingApi('get', 'Categories', CategoriesData);

  }


