export default function BookCard({ book, onAddToCart }) {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100">
        <div className="card-body text-center">
          <h5 className="card-title">{book.title}</h5>
          <img src={book.image} alt={book.title} width="120" />
          <p className="card-text">Author: {book.author}</p>
          <p className="card-text text-success fw-bold">${book.price}</p>
          
          <button 
            className="btn btn-custom w-100"
            onClick={() => onAddToCart(book)}
            disabled={book.stock <= 0}
          >
            {book.stock > 0 ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
}
