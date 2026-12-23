import "./style.css";

export default function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h2>MARATHI <span>TADKA</span></h2>
        <button>ADMIN LOGIN</button>
      </header>

      <section className="hero">
        <p className="gold">WELCOME TO</p>
        <h1>MARATHI <span>TADKA</span></h1>
        <p>Premium Editing Materials & Digital Products</p>
      </section>

      <main className="products">
        <h2>OUR <span>PRODUCTS</span></h2>
        <p className="empty">Products coming soon...</p>
      </main>

      <footer>
        © 2026 MARATHI TADKA. All Rights Reserved.
      </footer>
    </div>
  );
}
