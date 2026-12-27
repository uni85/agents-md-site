import Link from "next/link";

import ContentPage from "@/components/ContentPage";

export default function ResourcesPage() {
  return (
    <ContentPage
      title="Resources"
      description="Find AGENTS.md documentation and ways to contact the team."
    >
      <section aria-labelledby="resources-docs">
        <h2 id="resources-docs" className="text-2xl font-semibold tracking-tight">
          Documentation
        </h2>
        <p>
          Start with the{" "}
          <Link href="/docs" className="underline hover:no-underline">
            Docs
          </Link>{" "}
          for the AGENTS.md format, its core conventions, and practical examples.
        </p>
      </section>

      <section aria-labelledby="resources-contact">
        <h2 id="resources-contact" className="text-2xl font-semibold tracking-tight">
          Contact the team
        </h2>
        <p>
          For questions about the project or community, visit the{" "}
          <Link href="/contact" className="underline hover:no-underline">
            Contact Us
          </Link>{" "}
          page to find the right next step.
        </p>
      </section>
    </ContentPage>
  );
}
