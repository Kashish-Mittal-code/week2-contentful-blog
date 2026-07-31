import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <section
        id="about"
        style={{
          minHeight: "100vh",
          padding: "100px 20px",
          background: "#f8fafc",
          textAlign: "center",
        }}
      >
        <h1>About Us</h1>

        <p
          style={{
            maxWidth: "700px",
            margin: "20px auto",
            lineHeight: "1.8",
            color: "#555",
          }}
        >
          Welcome to Contentful Blog. This project is built using React,
          Vite and Contentful CMS. It demonstrates modern frontend
          development with dynamic content fetched from a headless CMS.
        </p>
      </section>
    </>
  );
}

export default About;