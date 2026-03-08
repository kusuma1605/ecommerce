import ProductList from "../components/ProductList";

function Home({ addToCart }) {
  return (
    <div>
      <h2 style={{textAlign:"center"}}>Our Products</h2>
      <ProductList addToCart={addToCart} />
    </div>
  );
}

export default Home;