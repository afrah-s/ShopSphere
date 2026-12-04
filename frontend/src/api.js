const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
async function request(path, options={}) {
  const response = await fetch(`${API}${path}`, {headers:{'Content-Type':'application/json',...(options.headers||{})},...options});
  const data = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}
export const api = {
  products: (q='') => request(`/products${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  createProduct: (data) => request('/products',{method:'POST',body:JSON.stringify(data)}),
  updateProduct: (id,data) => request(`/products/${id}`,{method:'PUT',body:JSON.stringify(data)}),
  deleteProduct: (id) => request(`/products/${id}`,{method:'DELETE'}),
  createOrder: (data) => request('/orders',{method:'POST',body:JSON.stringify(data)}),
  orders: () => request('/orders'),
  updateOrder: (id,status) => request(`/orders/${id}/status`,{method:'PATCH',body:JSON.stringify({status})})
};
