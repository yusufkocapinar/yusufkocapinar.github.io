import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F8F5F0",
        surface: "#F2EDE5",
        ink: "#2E2A27",
        muted: "#6B6259",
        line: "#DDD4C7",
      },
      fontFamily: {
        heading: ["var(--font-newsreader)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "68ch",
        archive: "1120px",
      },
      typography: () => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": "#2E2A27",
            "--tw-prose-headings": "#2E2A27",
            "--tw-prose-links": "#2E2A27",
            "--tw-prose-bold": "#2E2A27",
            "--tw-prose-quotes": "#6B6259",
            "--tw-prose-quote-borders": "#DDD4C7",
            "--tw-prose-captions": "#6B6259",
            "--tw-prose-code": "#2E2A27",
            "--tw-prose-hr": "#DDD4C7",
            maxWidth: "68ch",
            fontSize: "1.125rem",
            lineHeight: "1.8",
            a: {
              textUnderlineOffset: "3px",
              fontWeight: "400",
            },
            "h1,h2,h3": {
              fontFamily: "var(--font-newsreader)",
              fontWeight: "500",
            },
            blockquote: {
              fontStyle: "normal",
              fontFamily: "var(--font-newsreader)",
              fontSize: "1.25rem",
            },
          },
        },
      }),
    },
  },
  plugins: [typography],
};

export default config;
