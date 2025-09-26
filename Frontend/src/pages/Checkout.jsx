export default function Checkout({ cart }) {
  const total = cart.reduce((sum, book) => sum + book.price, 0);

  return (
    <div className="container container-box">
      <h2>Checkout</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((book, idx) => (
            <div key={idx} className="d-flex justify-content-between">
              <span>{book.title}</span>
              <span>${book.price}</span>
            </div>
          ))}
          <hr />
          <div className="d-flex justify-content-between fw-bold">
            <span>Total</span>
            <span>${total}</span>
          </div>
          <button className="btn btn-success mt-3 w-100">Mock Payment</button>
        </>
      )}
    </div>
  );
}
