import { Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import Products from "./pages/Products.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
    </Routes>
  );
}

export default App;
