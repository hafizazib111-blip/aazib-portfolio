import { Reveal } from "@/components/reveal";
import type { RoleItem } from "@/content/site";

export function RoleList({
  items,
  numbered = false,
}: {
  items: readonly RoleItem[];
  numbered?: boolean;
}) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className={numbered ? "role-list role-list-numbered" : "role-list"}>
      {items.map((item, index) => (
        <Reveal as="li" className="role-item" index={index} key={item.title}>
          {numbered && (
            <span aria-hidden="true" className="role-number">
              {index + 1}
            </span>
          )}
          <div>
            <strong>{item.title}</strong>
            <p>{item.text}</p>
          </div>
        </Reveal>
      ))}
    </List>
  );
}
