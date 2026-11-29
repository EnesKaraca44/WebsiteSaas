import { Fragment } from "react";

// Başlığı kelimelere böler; kelimeler bir maskenin altından sırayla yükselir.
export function SplitWords({ text, delay = 0, step = 70 }: { text: string; delay?: number; step?: number }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={`${w}-${i}`}>
            <span className="word-mask">
              <span className="word-in" style={{ animationDelay: `${delay + i * step}ms` }}>
                {w}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}
