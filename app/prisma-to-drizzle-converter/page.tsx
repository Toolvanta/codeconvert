import { pageMetadata } from "#shared/seo";
import { ToolPage } from "#shared/ui";
import { site } from "../../site.config";

const SLUG = "prisma-to-drizzle-converter";
export const metadata = pageMetadata(site, SLUG);

export default function Page() {
  return (
    <ToolPage site={site} slug={SLUG}>
      <p className="tk-muted">
        Coming soon. Build this tool in app/prisma-to-drizzle-converter/page.tsx, then set ready: true for it in site.config.ts.
      </p>
    </ToolPage>
  );
}
