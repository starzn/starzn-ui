import { Highlight } from "prism-react-renderer";
import { Fragment } from "react";

const cssTheme = { plain: {}, styles: [] };
const styledTokens = new Set([
  "plain",
  "comment",
  "prolog",
  "punctuation",
  "keyword",
  "boolean",
  "string",
  "attr-value",
  "tag",
  "class-name",
  "attr-name",
  "number",
  "function",
  "operator",
]);

// Prefer the most specific styled token, skipping Prism aliases such as "module".
function tokenClass(types: string[]) {
  return [...types].reverse().find((type) => styledTokens.has(type)) ?? "plain";
}

export function CodeBlock({
  code,
  className = "",
  language = "jsx",
}: {
  code: string;
  className?: string;
  language?: "jsx" | "tsx";
}) {
  return (
    <Highlight code={code} language={language} theme={cssTheme}>
      {({ tokens }) => (
        <pre
          className={`syntax-code ${className}`}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: Code blocks need keyboard access for horizontal scrolling.
          tabIndex={0}
        >
          <code className={`language-${language}`}>
            {tokens.map((line, lineIndex) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: Token positions identify static text, not stateful list items.
              <Fragment key={lineIndex}>
                {line.map((token, tokenIndex) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: Tokens are stateless spans regenerated from the complete code string.
                  <span key={tokenIndex} className={`token ${tokenClass(token.types)}`}>
                    {token.empty ? "" : token.content}
                  </span>
                ))}
                {lineIndex < tokens.length - 1 ? "\n" : null}
              </Fragment>
            ))}
          </code>
        </pre>
      )}
    </Highlight>
  );
}
