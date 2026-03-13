import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Products from "./Products";
import Contact from "./Contact";

function App() {
  return (
    <BrowserRouter>

      <nav>
        <Link to="/">Products</Link> |{" "}
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App; 