import ProductCard from "./components/ProductCard";
import "./index.css";

function App() {
  return (
    <div className="container">
      <ProductCard name="Laptop" price={55000} inStock={true} />
      <ProductCard name="Headphones" price={2000} inStock={false} />
      <ProductCard name="Mobile" price={15000} inStock={true} />
    </div>
  );
}

export default App;