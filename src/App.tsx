import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Home } from "./pages/Home";
import { Articles } from "./pages/Articles";
import { ArticleDetail } from "./pages/ArticleDetail";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <Link to="/" className="site-header__brand">
          Between Two Changes
        </Link>
        <nav className="site-header__nav">
          <Link to="/articles">Articles</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
