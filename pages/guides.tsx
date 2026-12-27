import Link from "next/link";

import ContentPage from "@/components/ContentPage";

export default function GuidesPage() {
  return (
    <ContentPage
      title="Guides"
      description="Learn how to write useful AGENTS.md instructions and find the files and commands used in this project."
    >
      <section aria-labelledby="guides-writing">
        <h2 id="guides-writing" className="text-2xl font-semibold tracking-tight">
          How to write a good AGENTS.md
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Write short, actionable instructions that apply to this project.</li>
          <li>Put shared guidance in the root AGENTS.md; add a nested one only when a directory needs different rules.</li>
          <li>Give exact commands and note the directory or setup they require.</li>
          <li>State coding conventions and important behavior that changes must preserve.</li>
          <li>Update instructions when project files or workflows change.</li>
        </ul>
      </section>

      <section aria-labelledby="guides-contents">
        <h2 id="guides-contents" className="text-2xl font-semibold tracking-tight">
          What to include in AGENTS.md
        </h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Project context:</strong> <code>AGENTS.md</code> gives coding agents
            project-specific rules. <code>README.md</code> introduces the project and
            how people can work with it. <code>package.json</code> records dependencies
            and the commands this project provides.
          </li>
          <li>
            <strong>Where to look:</strong> routes live in <code>pages/</code>, reusable
            UI components live in <code>components/</code>, and shared styling is in
            <code>styles/globals.css</code>. Here, <code>components/Navbar.tsx</code>
            owns site navigation and <code>components/ContentPage.tsx</code> provides
            the common content page layout.
          </li>
          <li>
            <strong>Setup:</strong> run <code>pnpm dev</code> from the project folder
            to start the development server.
          </li>
          <li>
            <strong>Coding and validation:</strong> document relevant local coding
            conventions, then run <code>pnpm lint</code> and{" "}
            <code>pnpm typecheck</code> to validate changes.
          </li>
        </ul>
      </section>

      <p>
        Continue with the{" "}
        <Link href="/docs" className="underline hover:no-underline">
          Docs
        </Link>
        , browse{" "}
        <Link href="/resources" className="underline hover:no-underline">
          Resources
        </Link>
        , or return to the{" "}
        <Link href="/" className="underline hover:no-underline">
          home page
        </Link>
        .
      </p>
    </ContentPage>
  );
}
