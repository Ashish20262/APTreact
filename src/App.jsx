import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./assets/HOME/Header";
import Footer from "./assets/HOME/Footer";
import Form from "./assets/PAGES/Form";
import ProductList from "./assets/PAGES/ProductList";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  return (
    <BrowserRouter>
       <Header />

      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/product-list" element={<ProductList />} />
        <Route path="/edit/:productId" element={<Form />} />   {/* ✅ ADD THIS */}
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

