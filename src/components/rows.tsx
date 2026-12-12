import { Reveal } from "@/components/reveal";
import type { RoleItem } from "@/content/site";

export function Rows({
  items,
  numbered = false,
  className = "",
  titleAs: Title = "strong",
}: {
  items: readonly RoleItem[];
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
            <Title className="row-title">{item.title}</Title>
            {item.text && <p>{item.text}</p>}
          </div>
        </Reveal>
      ))}
    </List>
  );
}
