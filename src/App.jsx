import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./style.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image_url: ""
  });

  useEffect(() => {
    loadProducts();

    supabase.auth.getSession().then(({ data }) => {
      checkAdmin(data.session?.user || null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        checkAdmin(session?.user || null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  async function checkAdmin(currentUser) {
    setUser(currentUser);

    if (!currentUser) {
      setIsAdmin(false);
      setLoading(false);
      return;
    }

    const { data } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", currentUser.id)
      .maybeSingle();

    setIsAdmin(!!data);
    setLoading(false);
  }

  async function loadProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (!error) setProducts(data || []);
  }

  async function login(e) {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) alert(error.message);
  }

  async function logout() {
    await supabase.auth.signOut();
    setIsAdmin(false);
    setUser(null);
  }

  async function addProduct(e) {
    e.preventDefault();

    const { error } = await supabase.from("products").insert({
      name: form.name,
      description: form.description,
      price: Number(form.price),
      image_url: form.image_url,
      is_active: true
    });

    if (error) {
      alert(error.message);
      return;
    }

    setForm({
      name: "",
      description: "",
      price: "",
      image_url: ""
    });

    loadProducts();
    alert("Product added successfully!");
  }

  async function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) alert(error.message);
    else loadProducts();
  }

  if (loading) {
    return <div className="loading">Loading MARATHI TADKA...</div>;
  }

  return (
    <div className="app">
      <header className="navbar">
        <h2>MARATHI <span>TADKA</span></h2>
        <button onClick={() => setShowLogin(!showLogin)}>
          {isAdmin ? "ADMIN PANEL" : "ADMIN LOGIN"}
        </button>
      </header>

      <section className="hero">
        <p className="gold">WELCOME TO</p>
        <h1>MARATHI <span>TADKA</span></h1>
        <p>Premium Editing Materials & Digital Products</p>
      </section>

      {showLogin && !isAdmin && (
        <form className="login-box" onSubmit={login}>
          <h2>Admin Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit">LOGIN</button>
        </form>
      )}

      {isAdmin && (
        <section className="admin-panel">
          <h2>Admin Dashboard</h2>
          <button onClick={logout}>LOGOUT</button>

          <h3>Add New Product</h3>
          <form onSubmit={addProduct}>
            <input
              placeholder="Product name"
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
              required
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={e => setForm({...form, description: e.target.value})}
            />
            <input
              type="number"
              placeholder="Price ₹"
              value={form.price}
              onChange={e => setForm({...form, price: e.target.value})}
              required
            />
            <input
              placeholder="Image URL"
              value={form.image_url}
              onChange={e => setForm({...form, image_url: e.target.value})}
            />
            <button type="submit">ADD PRODUCT</button>
          </form>
        </section>
      )}

      <main className="products">
        <h2>OUR <span>PRODUCTS</span></h2>

        <div className="product-grid">
          {products.map(product => (
            <article className="product-card" key={product.id}>
              {product.image_url && (
                <img src={product.image_url} alt={product.name} />
              )}
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <strong>₹{product.price}</strong>
              {isAdmin && (
                <button onClick={() => deleteProduct(product.id)}>
                  DELETE
                </button>
              )}
              {!isAdmin && (
                <button onClick={() => alert("Payment gateway setup pending.")}>
                  BUY NOW
                </button>
              )}
            </article>
          ))}
        </div>

        {products.length === 0 && (
          <p className="empty">Products coming soon...</p>
        )}
      </main>

      <footer>
        © 2026 MARATHI TADKA. All Rights Reserved.
      </footer>
    </div>
  );
}
