import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-section">
          <h2>🌿 FreshMart</h2>
          <p>Fresh groceries, easy shopping!</p>
          <p>Your daily needs, delivered fresh.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Products</p>
          <p>My Orders</p>
          <p>Favourites</p>
        </div>

        <div className="footer-section">
          <h3>Customer Support</h3>
          <p>Contact Us</p>
          <p>Privacy Policy</p>
          <p>Terms and Conditions</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 FreshMart. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer