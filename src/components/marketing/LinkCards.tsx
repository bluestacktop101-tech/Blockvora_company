import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { cn } from "@/lib/utils";

export type LinkCardItem = {
  title: string;
  description: string;
  to: string;
  meta?: string;
  image?: { src: string; alt: string };
};

export function LinkCards({
  items,
  columns = 3,
  className,
}: {
  items: LinkCardItem[];
  columns?: 2 | 3;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-4",
        columns === 2 ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {items.map((item, index) => (
        <Reveal as="li" key={item.to} delay={index * 0.04}>
          <Link
            to={item.to}
            className={cn(
              "border-border/70 bg-card/30 hover:border-primary/40 hover:bg-card focus-visible:ring-ring group flex h-full flex-col overflow-hidden rounded-3xl border transition-colors duration-500 focus-visible:ring-2 focus-visible:outline-none",
              item.image ? "p-0" : "p-6",
            )}
          >
            {item.image ? (
              <img
                src={item.image.src}
                alt={item.image.alt}
                className="aspect-video w-full object-cover"
              />
            ) : null}
            <div className={item.image ? "flex flex-1 flex-col p-6" : "contents"}>
              {item.meta ? (
                <span className="text-muted-foreground font-mono text-[0.65rem] tracking-[0.2em] uppercase">
                  {item.meta}
                </span>
              ) : null}
              <div className="mt-3 flex items-start justify-between gap-3">
                <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                <ArrowUpRight className="text-muted-foreground group-hover:text-foreground mt-1 size-4 shrink-0 transition-colors" />
              </div>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
