import { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import { ShoppingBag, Search, Plus, Minus, Trash2, ArrowLeft, Package, LayoutDashboard, X, CheckCircle2 } from 'lucide-react';

const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n || 0);
const emptyForm = {name:'',description:'',price:'',category:'',imageUrl:''};

export default function App() {
  const [products,setProducts]=useState([]);
  const [query,setQuery]=useState('');
  const [cart,setCart]=useState({});
  const [page,setPage]=useState('shop');
  const [selected,setSelected]=useState(null);
  const [notice,setNotice]=useState('');
  const [loading,setLoading]=useState(true);
  const [form,setForm]=useState(emptyForm);
  const [editing,setEditing]=useState(null);
  const [orders,setOrders]=useState([]);
  const [checkout,setCheckout]=useState({customerName:'',email:'',address:''});
  const [lastOrder,setLastOrder]=useState(null);
  const [busy,setBusy]=useState(false);

  async function loadProducts(search='') {
    setLoading(true);
    try { setProducts(await api.products(search)); }
    catch(e){setNotice(`API error: ${e.message}. Is the backend running and MongoDB connected?`);}
    finally{setLoading(false);}
  }
  useEffect(()=>{loadProducts();},[]);
  useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(''),4500);return()=>clearTimeout(t);},[notice]);

  const cartItems=useMemo(()=>Object.entries(cart).map(([id,qty])=>({product:products.find(p=>p._id===id),qty})).filter(x=>x.product),[cart,products]);
  const cartCount=cartItems.reduce((s,x)=>s+x.qty,0);
  const total=cartItems.reduce((s,x)=>s+x.product.price*x.qty,0);
  const categories=['All',...new Set(products.map(p=>p.category))];

  function add(p){setCart(c=>({...c,[p._id]:(c[p._id]||0)+1}));setNotice(`${p.name} added to your bag`);}
  function changeQty(id,qty){setCart(c=>{const n={...c};if(qty<=0)delete n[id];else n[id]=qty;return n;});}
  async function search(e){e?.preventDefault();await loadProducts(query);}
  async function openAdmin(){setPage('admin');try{setOrders(await api.orders());}catch(e){setNotice(e.message);}}
  function startNew(){setEditing(null);setForm(emptyForm);}
  function startEdit(p){setEditing(p._id);setForm({name:p.name,description:p.description,price:p.price,category:p.category,imageUrl:p.imageUrl});}
  async function saveProduct(e){e.preventDefault();setBusy(true);try{if(editing)await api.updateProduct(editing,form);else await api.createProduct(form);await loadProducts(query);setForm(emptyForm);setEditing(null);setNotice('Product saved successfully');}catch(e){setNotice(e.message);}finally{setBusy(false);}}
  async function deleteProduct(id){if(!confirm('Delete this product?'))return;try{await api.deleteProduct(id);await loadProducts(query);setNotice('Product deleted');}catch(e){setNotice(e.message);}}
  async function placeOrder(e){e.preventDefault();setBusy(true);try{const order=await api.createOrder({...checkout,items:cartItems.map(x=>({productId:x.product._id,quantity:x.qty}))});setLastOrder(order);setCart({});setPage('success');}catch(e){setNotice(e.message);}finally{setBusy(false);}}
  async function updateStatus(id,status){try{await api.updateOrder(id,status);setOrders(await api.orders());setNotice('Order status updated');}catch(e){setNotice(e.message);}}

  return <div className="app">
    <header className="nav"><button className="brand" onClick={()=>setPage('shop')}><span className="brand-icon">S</span> ShopSphere</button><nav><button className={page==='shop'?'active':''} onClick={()=>setPage('shop')}>Shop</button><button onClick={openAdmin}>Admin</button></nav><button className="bag" onClick={()=>setPage('cart')}><ShoppingBag size={18}/> Bag <b>{cartCount}</b></button></header>
    {notice&&<div className="toast"><span>{notice}</span><button onClick={()=>setNotice('')}><X size={16}/></button></div>}
    {page==='shop'&&<main className="wrap">
      <section className="hero"><div><span className="eyebrow">THE EVERYDAY EDIT</span><h1>Find something<br/><em>you'll love.</em></h1><p>Thoughtful picks for work, home and everywhere in between.</p><button className="primary" onClick={()=>document.getElementById('collection')?.scrollIntoView({behavior:'smooth'})}>Explore collection</button></div><div className="hero-circle"><span>S</span></div></section>
      <section id="collection"><div className="section-head"><div><span className="eyebrow">CURATED FOR YOU</span><h2>Shop our collection</h2><p>Useful things, chosen with care.</p></div><form className="search" onSubmit={search}><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..."/><button>Search</button></form></div>
      <div className="category-row">{categories.map(c=><button key={c} onClick={()=>{setQuery(c==='All'?'':c);loadProducts(c==='All'?'':c);}}>{c}</button>)}</div>
      {loading?<div className="empty">Loading products…</div>:<div className="product-grid">{products.map(p=><article className="product-card" key={p._id}><button className="image-button" onClick={()=>{setSelected(p);setPage('detail')}}><img src={p.imageUrl} alt={p.name} onError={e=>e.currentTarget.src='https://placehold.co/700x600?text=ShopSphere'}/></button><div className="product-info"><small>{p.category}</small><h3>{p.name}</h3><div className="product-bottom"><strong>{money(p.price)}</strong><button className="add" onClick={()=>add(p)}><Plus size={16}/> Add</button></div></div></article>)}</div>}
      {!loading&&!products.length&&<div className="empty">No products found. Try another search.</div>}</section>
    </main>}
    {page==='detail'&&selected&&<main className="wrap"><button className="back" onClick={()=>setPage('shop')}><ArrowLeft size={16}/> Back to shop</button><div className="detail"><img src={selected.imageUrl} alt={selected.name}/><div><span className="eyebrow">{selected.category}</span><h1>{selected.name}</h1><p>{selected.description}</p><h2>{money(selected.price)}</h2><button className="primary" onClick={()=>add(selected)}>Add to bag</button></div></div></main>}
    {page==='cart'&&<main className="wrap narrow"><span className="eyebrow">YOUR SELECTION</span><h1 className="page-title">Your bag</h1>{!cartItems.length?<div className="empty">Your bag is empty. <button className="text-btn" onClick={()=>setPage('shop')}>Continue shopping</button></div>:<><div className="cart-list">{cartItems.map(({product:p,qty})=><div className="cart-row" key={p._id}><img src={p.imageUrl} alt={p.name}/><div className="cart-name"><b>{p.name}</b><span>{money(p.price)}</span></div><div className="qty"><button onClick={()=>changeQty(p._id,qty-1)}><Minus size={14}/></button><b>{qty}</b><button onClick={()=>changeQty(p._id,qty+1)}><Plus size={14}/></button></div><strong>{money(p.price*qty)}</strong><button className="remove" onClick={()=>changeQty(p._id,0)}><Trash2 size={17}/></button></div>)}</div><div className="checkout-total"><div><span>Subtotal</span><b>{money(total)}</b></div><small>Demo checkout · No real payment is collected.</small><button className="primary full" onClick={()=>setPage('checkout')}>Continue to checkout</button></div></>}</main>}
    {page==='checkout'&&<main className="wrap narrow"><button className="back" onClick={()=>setPage('cart')}><ArrowLeft size={16}/> Back to bag</button><span className="eyebrow">ALMOST YOURS</span><h1 className="page-title">Checkout</h1><div className="checkout-layout"><form className="panel form" onSubmit={placeOrder}><label>Full name<input required value={checkout.customerName} onChange={e=>setCheckout({...checkout,customerName:e.target.value})}/></label><label>Email address<input type="email" required value={checkout.email} onChange={e=>setCheckout({...checkout,email:e.target.value})}/></label><label>Delivery address<textarea rows="3" required value={checkout.address} onChange={e=>setCheckout({...checkout,address:e.target.value})}/></label><button className="primary full" disabled={busy}>{busy?'Placing order…':'Place demo order'}</button></form><aside className="panel"><h3>Order summary</h3>{cartItems.map(x=><p className="summary-line" key={x.product._id}><span>{x.product.name} × {x.qty}</span><b>{money(x.product.price*x.qty)}</b></p>)}<hr/><div className="summary-line"><b>Total</b><b>{money(total)}</b></div><small>Payment is not processed in this demo.</small></aside></div></main>}
    {page==='success'&&lastOrder&&<main className="wrap narrow"><section className="success panel"><CheckCircle2 size={52}/><span className="eyebrow">ORDER CONFIRMED</span><h1>Thank you!</h1><p>Your demo order has been placed.</p><h3>Order #{lastOrder._id.slice(-7).toUpperCase()}</h3><h2>{money(lastOrder.total)}</h2><p className="muted">Status: {lastOrder.status}</p><button className="primary" onClick={()=>setPage('shop')}>Continue shopping</button></section></main>}
    {page==='admin'&&<main className="wrap"><div className="admin-head"><div><span className="eyebrow">STORE CONTROL</span><h1 className="page-title">Admin dashboard</h1></div><button className="primary" onClick={startNew}><Plus size={17}/> Add product</button></div><div className="warning">Demo admin area: admin endpoints are not protected by login. Do not expose publicly before adding authentication.</div>
      {form!==emptyForm&&<form className="panel admin-form" onSubmit={saveProduct}><div className="form-title"><h3>{editing?'Edit product':'New product'}</h3><button type="button" className="remove" onClick={()=>{setForm(emptyForm);setEditing(null)}}><X/></button></div><div className="form-grid"><label>Product name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Category<input required value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/></label><label>Price (₹)<input type="number" min="0.01" step="0.01" required value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label><label>Image URL<input value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})}/></label><label className="wide">Description<textarea rows="2" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label></div><button className="primary" disabled={busy}>{busy?'Saving…':'Save product'}</button></form>}
      <div className="admin-section"><h2><Package size={20}/> Products ({products.length})</h2><div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Actions</th></tr></thead><tbody>{products.map(p=><tr key={p._id}><td>{p.name}</td><td>{p.category}</td><td>{money(p.price)}</td><td><button className="table-action" onClick={()=>startEdit(p)}>Edit</button><button className="table-action danger" onClick={()=>deleteProduct(p._id)}>Delete</button></td></tr>)}</tbody></table></div></div>
      <div className="admin-section"><h2><LayoutDashboard size={20}/> Recent orders ({orders.length})</h2><div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Update</th></tr></thead><tbody>{orders.map(o=><tr key={o._id}><td>#{o._id.slice(-7).toUpperCase()}</td><td>{o.customerName}<small className="block">{o.email}</small></td><td>{money(o.total)}</td><td><span className="status">{o.status}</span></td><td><select value={o.status} onChange={e=>updateStatus(o._id,e.target.value)}>{['PLACED','PROCESSING','SHIPPED','DELIVERED','CANCELLED'].map(s=><option key={s}>{s}</option>)}</select></td></tr>)}</tbody></table>{!orders.length&&<p className="empty">No orders yet.</p>}</div></div>
    </main>}
    <footer>© 2026 ShopSphere <span>·</span> Everyday finds, thoughtfully chosen.</footer>
  </div>;
}
