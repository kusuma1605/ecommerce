import { useNavigate } from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();

  const handleOrder = () => {
    alert("🎉 Order placed successfully!");
    navigate("/"); // go back to home page
  };

  return (
    <div className="checkout-form">

      <h2>Checkout</h2>

      <input placeholder="Full Name" />
      <input placeholder="Address" />
      <input placeholder="Phone Number" />
      

      <button onClick={handleOrder}>
        Place Order
      </button>

    </div>
  );
}

export default Checkout;