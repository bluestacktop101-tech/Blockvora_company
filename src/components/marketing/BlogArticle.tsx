import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { LinkCards } from "./LinkCards";
import { PageCta } from "./PageCta";
import { blogCards } from "@/content/related";
import type { BlogPost, BlogSection } from "@/content/types";

function formatDate(iso: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  try {
    const date = match
      ? new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
      : new Date(iso);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(date);
  } catch {
    return iso;
  }
}

function ArticleSection({ section }: { section: BlogSection }) {
  return (
    <>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{section.heading}</h2>
      <div className="mt-4 space-y-4">
        <p className="text-muted-foreground text-base leading-relaxed sm:text-lg">{section.body}</p>
        {section.paragraphs?.map((paragraph) => (
          <p key={paragraph} className="text-muted-foreground text-base leading-relaxed sm:text-lg">
            {paragraph}
          </p>
        ))}
        {section.table ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-left text-sm sm:text-base">
              <caption className="text-muted-foreground mb-3 text-left text-sm">
                {section.table.caption}
              </caption>
              <thead>
                <tr className="border-border border-b">
                  {section.table.headers.map((header, index) => (
                    <th
                      key={header}
                      scope="col"
                      className={
                        section.table?.align?.[index] === "right"
                          ? "px-3 py-2 text-right font-medium"
                          : "px-3 py-2 text-left font-medium"
                      }
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.table.rows.map((row) => (
                  <tr key={row.join("|")} className="border-border/70 border-b">
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        className={
                          section.table?.align?.[index] === "right"
                            ? "text-muted-foreground px-3 py-2 text-right tabular-nums"
                            : "text-muted-foreground px-3 py-2 text-left"
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {section.after?.map((paragraph) => (
          <p key={paragraph} className="text-muted-foreground text-base leading-relaxed sm:text-lg">
            {paragraph}
          </p>
        ))}
        {section.links?.length ? (
          <ul className="space-y-2">
            {section.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-foreground underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
}

export function BlogArticle({ post }: { post: BlogPost }) {
  const related = blogCards(post.relatedPosts);

  return (
    <>
      <PageHeader
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        meta={
          <>
            <span>
              <span className="text-foreground font-medium">{post.author}</span>
              <span className="text-muted-foreground"> · {post.authorRole}</span>
            </span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span>{post.readTime} read</span>
          </>
        }
      />

      <Section tone="dark" size="narrow" id="article">
        <article>
          {post.image ? (
            <img
              src={post.image.src}
              alt={post.image.alt}
              className="mb-12 aspect-video w-full rounded-xl object-cover"
            />
          ) : null}
          <div className="space-y-12">
            {post.sections.map((section, index) => (
              <Reveal key={section.heading} delay={index * 0.04}>
                <ArticleSection section={section} />
              </Reveal>
            ))}
          </div>
        </article>
        {post.links?.length ? (
          <nav aria-label="Further reading" className="mt-14">
            <h2 className="text-lg font-semibold tracking-tight">Further reading</h2>
            <ul className="mt-4 space-y-2">
              {post.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-foreground underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <p className="text-muted-foreground mt-14 border-t border-border/70 pt-8 text-sm">
          Written by {post.author}, {post.authorRole}.{" "}
          <Link to="/blog" className="text-foreground underline-offset-4 hover:underline">
            Back to blog
          </Link>
        </p>
      </Section>

      {related.length > 0 ? (
        <Section tone="surface" id="related">
          <SectionHeading align="left" eyebrow="Related articles" title="Keep reading" />
          <LinkCards items={related} className="mt-12" columns={related.length === 2 ? 2 : 3} />
        </Section>
      ) : null}

      <PageCta
        title="Want help applying this?"
        description="We can walk your team through architecture, threat models and delivery plans in a working session."
        secondary={{ label: "All articles", to: "/blog" }}
      />
    </>
  );
}
