import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import client from "../contentful";

function BlogDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    client
      .getEntry(id, {
        include: 2,
      })
      .then((response) => setPost(response))
      .catch(console.error);
  }, [id]);

  // Loading State
  if (!post) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          fontWeight: "600",
          color: "#2563eb",
          background: "#f8fafc",
        }}
      >
        Loading Blog...
      </div>
    );
  }

  const { title, image, body, date } = post.fields;

  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "No Date Available";

  return (
    <div
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "#fff",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 12px 35px rgba(0,0,0,0.08)",
        }}
      >
        <Link
          to="/"
          style={{
            display: "inline-block",
            marginBottom: "30px",
            textDecoration: "none",
            color: "#2563eb",
            fontWeight: "600",
            fontSize: "16px",
          }}
        >
          ← Back to Home
        </Link>

        <h1
          style={{
            fontSize: "42px",
            color: "#0f172a",
            lineHeight: "1.2",
            marginBottom: "15px",
          }}
        >
          {title}
        </h1>

        <p
          style={{
            display: "inline-block",
            background: "#dbeafe",
            color: "#2563eb",
            padding: "8px 16px",
            borderRadius: "30px",
            fontWeight: "600",
            marginBottom: "30px",
          }}
        >
          📅 {formattedDate}
        </p>

        {image?.fields?.file && (
          <img
            src={`https:${image.fields.file.url}`}
            alt={title}
            style={{
              width: "100%",
              borderRadius: "18px",
              marginBottom: "35px",
              boxShadow: "0 12px 30px rgba(0,0,0,.12)",
            }}
          />
        )}

        {body?.content?.length ? (
          body.content.map((paragraph, index) => (
            <p
              key={index}
              style={{
                fontSize: "18px",
                lineHeight: "1.9",
                color: "#475569",
                marginBottom: "20px",
              }}
            >
              {paragraph.content?.map((text) => text.value).join("")}
            </p>
          ))
        ) : (
          <p
            style={{
              color: "#64748b",
              fontStyle: "italic",
            }}
          >
            No content available.
          </p>
        )}
      </div>
    </div>
  );
}

export default BlogDetails;