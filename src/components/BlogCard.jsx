import { Link } from "react-router-dom";

function BlogCard({ post }) {
  const { title, image, body, date } = post.fields;

  const preview =
    body?.content?.[0]?.content?.map((text) => text.value).join("") || "";

  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "No Date Available";

  return (
    <div className="card">
      {image?.fields?.file ? (
        <img
          src={`https:${image.fields.file.url}`}
          alt={title}
          loading="lazy"
        />
      ) : (
        <div className="no-image">No Image Available</div>
      )}

      <div className="body">
        <p className="date">{formattedDate}</p>

        <h2>{title}</h2>

        <p className="description">
          {preview.length > 150
            ? preview.substring(0, 150) + "..."
            : preview}
        </p>

        <Link className="read-btn" to={`/blog/${post.sys.id}`}>
          Read More →
        </Link>
      </div>
    </div>
  );
}

export default BlogCard;