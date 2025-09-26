import BookCarousel from "../components/BookCarousel";
import BookCard from "./../components/BookCard";

const Books = 
  [
  { id: 1, title: "React Basics", author: "Dan Abramov", price: 15, stock: 10, image: "https://picsum.photos/200/300?random=1" },
  { id: 2, title: "Node.js Essentials", author: "Ryan Dahl", price: 20, stock: 12, image: "https://picsum.photos/200/300?random=2" },
  { id: 3, title: "JavaScript: The Good Parts", author: "Douglas Crockford", price: 18, stock: 8, image: "https://picsum.photos/200/300?random=3" },
  { id: 4, title: "Learning Python", author: "Mark Lutz", price: 25, stock: 14, image: "https://picsum.photos/200/300?random=4" },
  { id: 5, title: "Effective Java", author: "Joshua Bloch", price: 22, stock: 9, image: "https://picsum.photos/200/300?random=5" },
  { id: 6, title: "Clean Code", author: "Robert C. Martin", price: 30, stock: 11, image: "https://picsum.photos/200/300?random=6" },
  { id: 7, title: "You Don’t Know JS", author: "Kyle Simpson", price: 17, stock: 13, image: "https://picsum.photos/200/300?random=7" },
  { id: 8, title: "MongoDB in Action", author: "Kyle Banker", price: 28, stock: 10, image: "https://picsum.photos/200/300?random=8" },
  { id: 9, title: "Mastering Express.js", author: "Evan Hahn", price: 19, stock: 7, image: "https://picsum.photos/200/300?random=9" },
  { id: 10, title: "HTML & CSS: Design and Build Websites", author: "Jon Duckett", price: 16, stock: 15, image: "https://picsum.photos/200/300?random=10" },
  { id: 11, title: "Learning MySQL", author: "Seyed Tahaghoghi", price: 21, stock: 9, image: "https://picsum.photos/200/300?random=11" },
  { id: 12, title: "Data Structures and Algorithms in Java", author: "Robert Lafore", price: 27, stock: 6, image: "https://picsum.photos/200/300?random=12" },
  { id: 13, title: "Fullstack MERN Guide", author: "Kishore Kumar", price: 24, stock: 10, image: "https://picsum.photos/200/300?random=13" },
  { id: 14, title: "The Pragmatic Programmer", author: "Andrew Hunt", price: 26, stock: 12, image: "https://picsum.photos/200/300?random=14" },
  { id: 15, title: "Head First Design Patterns", author: "Eric Freeman", price: 29, stock: 8, image: "https://picsum.photos/200/300?random=15" },
  { id: 16, title: "Pro Git", author: "Scott Chacon", price: 14, stock: 10, image: "https://picsum.photos/200/300?random=16" },
  { id: 17, title: "Deep Learning with Python", author: "François Chollet", price: 35, stock: 7, image: "https://picsum.photos/200/300?random=17" },
  { id: 18, title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", price: 40, stock: 6, image: "https://picsum.photos/200/300?random=18" },
  { id: 19, title: "Cracking the Coding Interview", author: "Gayle Laakmann McDowell", price: 32, stock: 9, image: "https://picsum.photos/200/300?random=19" },
  { id: 20, title: "Artificial Intelligence: A Modern Approach", author: "Stuart Russell", price: 45, stock: 5, image: "https://picsum.photos/200/300?random=20" }
];


export default function Home({ onAddToCart }) {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Book Catalog</h2>
      <div className="row">
       
        {Books.map((book) => (
          <BookCard key={book.id} book={book} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}
