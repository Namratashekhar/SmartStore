import "./App.css";
import ProductCard from "./ProductCard";

function App() {
  return (
    <div className="products-container">
      <h1>Products</h1>

      <ProductCard
        title="Gaming Headphones"
        description="High-quality gaming headphones with surround sound"
        price={299.99}
        imageUrl="https://cdn.shopify.com/s/files/1/0057/8938/4802/products/main2_b66dce6b-710d-49cb-9d1c-2bc8c9c0ab15_600x.png"
      />

      <ProductCard
        title="Smart Watch"
        description="Advanced smartwatch with fitness tracking"
        price={349.99}
        imageUrl="https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/watch-card-40-se-202403?wid=680&hei=528&fmt=p-jpg&qlt=95&.v=1707854582476"
      />

      <ProductCard
        title="DSLR Camera"
        description="Professional camera for photography and videography"
        price={999.99}
        imageUrl="https://cdn.pixabay.com/photo/2016/11/29/05/08/adult-1867743_1280.jpg"
      />
    </div>
  );
}

export default App;c
