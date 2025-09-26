export default function Footer() {
  return (
    <footer style={{ 
      background: "#222", 
      color: "#fff", 
      padding: "20px", 
      textAlign: "center",
      marginTop: "40px"
    }}>
      <p>&copy; {new Date().getFullYear()} My Bookstore</p>
      <p>Email: <a href="kkishore5503@gmail.com" style={{ color: "#4CAF50" }}>kkishore5503@gmail.com</a></p>
      <p>Contact: <a href="tel:+7708631488" style={{ color: "#4CAF50" }}>+91 7708631488</a></p>
    </footer>
  );
}
