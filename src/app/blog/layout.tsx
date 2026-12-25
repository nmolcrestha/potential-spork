import { PageShell } from "@/components/layout/page-shell";
import { Container } from "@/components/ui/container";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <PageShell>
      <Container className="py-section">{children}</Container>
    </PageShell>
  );
}
