import type { Copy } from "@/content/types";
import styles from "./RichText.module.css";

const inline = (text: string) =>
  text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

const List = ({ items }: { items: string[] }) => (
  <ul className={styles.list}>
    {items.map((item) => <li key={item}>{inline(item)}</li>)}
  </ul>
);

/** In a paragraph, lines that start with "- " become a list under its first line */
function Paragraph({ text }: { text: string }) {
  const [lead, ...rest] = text.split("\n");
  if (!rest.length || !rest.every((line) => line.startsWith("- "))) return <p>{inline(text)}</p>;
  return (
    <div>
      <p>{inline(lead)}</p>
      <List items={rest.map((line) => line.slice(2))} />
    </div>
  );
}

export function RichText({ copy }: { copy: Copy }) {
  if (typeof copy !== "string") return <List items={copy} />;
  const paragraphs = copy.split(/\n{2,}/);
  if (paragraphs.length === 1) return <Paragraph text={copy} />;
  return (
    <div className={styles.paragraphs}>
      {paragraphs.map((text, i) => <Paragraph key={i} text={text} />)}
    </div>
  );
}
