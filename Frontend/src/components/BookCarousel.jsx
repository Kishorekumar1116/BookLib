export default function BookCarousel({ book }) {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Featured Books</h2>
      <div id="bookCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {book.map((book, index) => (
            <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={book.id}>
              <div className="d-flex justify-content-center">
                <div className="card" style={{ width: "18rem" }}>
                  <img 
                    src={book.image} 
                    className="card-img-top" 
                    alt={book.title} 
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title">{book.title}</h5>
                    <p className="card-text">₹{book.price}</p>
                    <button className="btn btn-primary">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#bookCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#bookCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}
