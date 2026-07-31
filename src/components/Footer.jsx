
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <h3>Contentful Blog</h3>

        <p>
          Built with ❤️ using React, Vite & Contentful CMS.
        </p>

        <p className="copyright">
          © {new Date().getFullYear()} Contentful Blog. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;