import { useState } from "react";

export default function AdminDashboard() {
  const [book, setBook] = useState({ title: "", author: "", price: "", stock: "" });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    alert(`Book Added: ${book.title}`);
    setBook({ title: "", author: "", price: "", stock: "" });
  };

  return (
    <div className="container container-box">
      <h2>Admin Dashboard</h2>
      <input className="form-control" name="title" value={book.title} onChange={handleChange} placeholder="Book Title" />
      <input className="form-control" name="author" value={book.author} onChange={handleChange} placeholder="Author" />
      <input className="form-control" name="price" type="number" value={book.price} onChange={handleChange} placeholder="Price" />
      <input className="form-control" name="stock" type="number" value={book.stock} onChange={handleChange} placeholder="Stock" />
      <button className="btn btn-primary mt-3 w-100" onClick={handleSubmit}>Add Book</button>
    </div>
  );
}
