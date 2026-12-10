import { pageMetadata } from "#shared/seo";
import { ToolPage } from "#shared/ui";
import { site } from "../../site.config";

const SLUG = "csv-to-markdown-table";
export const metadata = pageMetadata(site, SLUG);

export default function Page() {
  return (
    <ToolPage site={site} slug={SLUG}>
      <p className="tk-muted">
        Coming soon. Build this tool in app/csv-to-markdown-table/page.tsx, then set ready: true for it in site.config.ts.
      </p>
    </ToolPage>
  );
}
