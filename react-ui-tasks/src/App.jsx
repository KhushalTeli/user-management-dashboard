import "./style.css";

function App() {
  return (
    <div className="page">

      <header className="header">
        <h1>My React Layout</h1>
      </header>

      <main className="main">
        <div className="box">
          <h2>Welcome 👋</h2>
          <p>This content is perfectly centered using Flexbox</p>
        </div>
      </main>

      <footer className="footer">
        <p>© 2026 My Website</p>
      </footer>

    </div>
  );
}

export default App;
