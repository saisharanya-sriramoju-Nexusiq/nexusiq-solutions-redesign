import { useParams, useLocation, Link } from "react-router-dom";
import { getContent } from "@/data/content/registry";
import ContentPage from "@/components/page/ContentPage";

function buildBreadcrumb(basePath, fullPath) {
  const crumbs = [{ label: "Home", href: "/" }];
  const parts = fullPath.replace(basePath, "").split("/").filter(Boolean);
  let acc = basePath;
  const root = getContent(basePath);
  if (root) crumbs.push({ label: root.title, href: basePath });
  for (const p of parts) {
    acc = `${acc}/${p}`;
    const c = getContent(acc);
    if (c) crumbs.push({ label: c.title, href: acc });
  }
  return crumbs;
}

export default function ContentRoutePage({ basePath }) {
  const params = useParams();
  const location = useLocation();
  const splat = params["*"] || "";
  const fullPath = splat ? `${basePath}/${splat}` : basePath;
  const content = getContent(fullPath);

  if (!content) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 pt-40 text-center">
        <h1 className="font-heading text-3xl font-semibold text-nexus-text">Page not found</h1>
        <p className="text-nexus-muted">The page you're looking for doesn't exist.</p>
        <Link to={basePath} className="text-nexus-blue hover:underline">Return to {getContent(basePath)?.title || basePath}</Link>
      </div>
    );
  }

  const breadcrumb = buildBreadcrumb(basePath, location.pathname);

  return <ContentPage content={content} breadcrumb={breadcrumb} />;
}