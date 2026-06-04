const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Dynamically extract the base backend URL by removing the '/api' suffix
const BACKEND_BASE_URL = API_URL.endsWith('/api') ? API_URL.slice(0, -4) : API_URL;

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const api = {
  // Auth
  async signup(name, email, password) {
    const res = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Signup failed');
    return data;
  },

  async signin(email, password) {
    const res = await fetch(`${API_URL}/auth/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Signin failed');
    return data;
  },

  async adminSignin(email, password) {
    const res = await fetch(`${API_URL}/auth/admin-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Admin Login failed');
    return data;
  },

  async getMe() {
    const res = await fetch(`${API_URL}/auth/me`, {
      method: 'GET',
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) {
      localStorage.removeItem('token');
      throw new Error(data.message || 'Session expired');
    }
    return data;
  },

  // Products
  async getProducts() {
    const res = await fetch(`${API_URL}/products`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch products');
    // Prepend the backend host if paths are relative /uploads/...
    return data.map(product => {
      let image = product.image;
      let image2 = product.image2 || '';
      let image3 = product.image3 || '';
      let video = product.video;
      if (image && image.startsWith('/uploads/')) {
        image = `${BACKEND_BASE_URL}${image}`;
      }
      if (image2 && image2.startsWith('/uploads/')) {
        image2 = `${BACKEND_BASE_URL}${image2}`;
      }
      if (image3 && image3.startsWith('/uploads/')) {
        image3 = `${BACKEND_BASE_URL}${image3}`;
      }
      if (video && video.startsWith('/uploads/')) {
        video = `${BACKEND_BASE_URL}${video}`;
      }
      return { ...product, image, image2, image3, video };
    });
  },

  async updateProduct(productId, productData) {
    const res = await fetch(`${API_URL}/products/${productId}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(productData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update product');
    return data;
  },

  async uploadFile(file) {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`${API_URL}/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'File upload failed');
    return data;
  },

  async createProduct(productData) {
    const res = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(productData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create product');
    return data;
  },

  // Orders
  async getOrders() {
    const res = await fetch(`${API_URL}/orders`, {
      method: 'GET',
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch orders');
    return data;
  },

  async placeOrder(orderItems, total) {
    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ items: orderItems, total }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to place order');
    return data;
  },

  async getAllOrders() {
    const res = await fetch(`${API_URL}/orders/all`, {
      method: 'GET',
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch all orders');
    return data;
  },

  async updateOrderStatus(orderId, status) {
    const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update order status');
    return data;
  },

  async cancelOrderItem(orderId, productId) {
    const res = await fetch(`${API_URL}/orders/${orderId}/cancel-item`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ productId }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to cancel item');
    return data;
  },
};
export default api;
