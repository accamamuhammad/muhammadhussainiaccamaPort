import { footer, site } from "@/lib/data";

export function Footer() {
  return (
    <footer id="contact">
      <span
        className="eyebrow"
        style={{ color: "var(--cyan)", justifyContent: "center" }}
      >
        {footer.eyebrow}
      </span>
      <h2 style={{ marginTop: 12 }}>
        {footer.headingLine1}
        <br />
        {footer.headingLine2}
      </h2>
      <a className="btn solid" href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <div className="footer-bottom">
        <span>© 2026 {site.title.split("|")[0].trim()}</span>
        <span>{site.location === "Abuja, NG" ? "Abuja, Nigeria" : site.location}</span>
      </div>
      <div className="pixel-strip" aria-hidden="true" />
    </footer>
  );
}
