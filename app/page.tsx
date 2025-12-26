import type { Metadata } from "next";

/**
 * SEO METADATA
 * This helps search engines understand the page content.
 */
export const metadata: Metadata = {
  title: "Symfor Assignment – Clean CMS Content with Next.js",
  description:
    "SEO optimized Next.js page that cleans unstructured CMS HTML content and improves performance.",
};

/**
 * Simulated CMS content (dirty / unclean HTML)
 * This represents real-world CMS data.
 */
const rawCMSContent = `
  <div style="color:red;">
    <h1>Welcome to <span style="font-size:40px;">Symfor</span></h1>
    <p>&nbsp;</p>
    <p>This is <strong>unclean</strong> CMS content.</p>
    <script>alert("bad script")</script>
    <style>h1 { color: blue }</style>
    <p>Extra &nbsp; spaces &nbsp; &nbsp;</p>
  </div>
`;

/**
 * Function to clean CMS HTML content
 * - Removes script and style tags
 * - Removes inline styles
 * - Cleans extra spaces
 */
function cleanHTML(html: string): string {
  return html
    .replace(/<script[^>]*>.*?<\/script>/gi, "")
    .replace(/<style[^>]*>.*?<\/style>/gi, "")
    .replace(/style="[^"]*"/gi, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function HomePage() {
  const cleanedContent = cleanHTML(rawCMSContent);

  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Symfor – Full Stack Assignment</h1>

      <p>
        This page demonstrates handling of unclean CMS content, SEO optimization,
        and performance best practices using Next.js.
      </p>

      <section style={{ marginTop: "30px" }}>
        <h2>Cleaned CMS Content</h2>

        <div
          style={{
            marginTop: "15px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
          dangerouslySetInnerHTML={{ __html: cleanedContent }}
        />
      </section>

      <section style={{ marginTop: "40px" }}>
        <h2>Performance & SEO Highlights</h2>
        <ul>
          <li>Server-side rendering with Next.js App Router</li>
          <li>SEO-friendly metadata configuration</li>
          <li>Removal of unsafe scripts and inline styles</li>
          <li>Clean and lightweight HTML output</li>
        </ul>
      </section>
    </main>
  );
}
