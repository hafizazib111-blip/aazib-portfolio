export function Accent({ text }: { text: string }) {
  return text
    .split("*")
    .map((part, index) =>
      index % 2 === 1 ? <em key={part}>{part}</em> : part,
    );
}
