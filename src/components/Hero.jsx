import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">
          🚀 Learn React • Vite • Contentful CMS
        </span>

        <h1>
          Build Modern <span>Blogs</span> with React &
          <br />
          Contentful CMS
        </h1>

        <p className="hero-text">
          Explore practical tutorials on React, JavaScript, Vite and
          Contentful CMS. Learn modern frontend development through
          real-world projects and build production-ready applications.
        </p>

        <a href="#blogs" className="hero-btn">
          Explore Blogs ↓
        </a>
      </div>
    </section>
  );
}

export default Hero;