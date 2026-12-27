import Link from "next/link";
import { Reveal } from "@/components/reveal";
import type { CaseLink } from "@/content/site";

export function Rows({
  items,
  numbered = false,
  className = "",
  titleAs: Title = "strong",
}: {
  items: readonly CaseLink[];
  numbered?: boolean;
  className?: string;
  titleAs?: "strong" | "h3";
}) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className={`rows ${numbered ? "rows-numbered" : ""} ${className}`}>
      {items.map((item, index) => (
        <Reveal as="li" className="row" index={index} key={item.title}>
          {numbered && (
            <span aria-hidden="true" className="row-number">
              {index + 1}
            </span>
          )}
          <div className="row-body">
            <Title className="row-title">
              {item.href ? (
                <Link className="underlined" href={item.href}>
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </Title>
            {item.text && <p>{item.text}</p>}
          </div>
        </Reveal>
      ))}
    </List>
  );
}
