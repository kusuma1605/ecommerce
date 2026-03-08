import { Link } from "react-router-dom";

function Cart({ cart }) {

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">

      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="cart-item">
            <span>{item.name}</span>
            <span>₹{item.price}</span>
          </div>
        ))
      )}

      <h3>Total: ₹{total}</h3>

      {/* Checkout Button */}
      {cart.length > 0 && (
        <Link to="/checkout">
          <button style={{marginTop:"20px"}}>
            Proceed to Checkout
          </button>
        </Link>
      )}

    </div>
  );
}

export default Cart;