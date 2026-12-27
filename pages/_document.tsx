import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <Html lang="en">
      <Head>
        <link
          rel="icon"
          href={`${basePath}/favicon-light.png`}
          media="(prefers-color-scheme: light)"
        />
        <link
          rel="icon"
          href={`${basePath}/favicon-dark.png`}
          media="(prefers-color-scheme: dark)"
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
