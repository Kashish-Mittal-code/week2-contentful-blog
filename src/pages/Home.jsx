import { useEffect, useState } from "react";
import client from "../contentful";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BlogCard from "../components/BlogCard";
import Footer from "../components/Footer";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    client
      .getEntries({
        content_type: "blogPost",
        include: 2,
      })
      .then((response) => {
        setPosts(response.items);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load blogs.");
        setLoading(false);
      });
  }, []);

  const filteredPosts = posts.filter((post) =>
    post.fields.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section id="home">
        <Hero />
      </section>

      {/* Blogs */}
      <section id="blogs">
        <div className="container">

          {/* Section Heading */}
          <div className="section-heading">
            <h2>Latest Blogs</h2>
            <p>
              Discover tutorials, guides and articles on React, Vite and
              Contentful CMS.
            </p>
          </div>

          {/* Search */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Search blogs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Error */}
          {error && <div className="error">{error}</div>}

          {/* Loading */}
          {loading ? (
            <div className="loader-container">
              <div className="loader"></div>
              <p>Loading Blogs...</p>
            </div>
          ) : (
            <div className="posts">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <BlogCard key={post.sys.id} post={post} />
                ))
              ) : (
                <div className="empty-state">
                  <h2>No Blogs Found</h2>
                  <p>Try searching with another keyword.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <div className="container">
          <h2>About This Blog</h2>

          <p>
            Welcome to <strong>Contentful Blog</strong>, a modern blogging
            platform built using <strong>React</strong>, <strong>Vite</strong>,
            and <strong>Contentful CMS</strong>. This project demonstrates how a
            headless CMS can be integrated with React to build fast, scalable,
            and dynamic websites.
          </p>

          <div className="about-features">
            <div className="feature">
              <h3>⚛️ React</h3>
              <p>
                Build fast, interactive and reusable user interfaces using
                modern React components.
              </p>
            </div>

            <div className="feature">
              <h3>⚡ Vite</h3>
              <p>
                Lightning-fast development server with optimized production
                builds.
              </p>
            </div>

            <div className="feature">
              <h3>📝 Contentful CMS</h3>
              <p>
                Manage blog content dynamically without changing your React
                application.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Home;