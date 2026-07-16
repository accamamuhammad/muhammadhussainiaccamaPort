import { blog } from "@/lib/data";

export function BlogStop() {
  return (
    <div className="stop left" id="blog">
      <span className="waypoint">{blog.waypoint}</span>
      <span className="eyebrow">{blog.eyebrow}</span>
      <h2>{blog.heading}</h2>
      {blog.posts.map((post) => (
        <a
          className="post"
          href={post.url}
          target="_blank"
          rel="noopener"
          key={post.url}
        >
          <span className="date">{post.date}</span>
          <h4>{post.title}</h4>
        </a>
      ))}
    </div>
  );
}
