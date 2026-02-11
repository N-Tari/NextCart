export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>NextCart</h3>

        <p>Your smart shopping destination.</p>

        <div className="footer-links">
          <span>Shop</span>
          <span>Cart</span>
          <span>Account</span>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} NextCart — React Final Project
        </p>
      </div>
    </footer>
  );
}
