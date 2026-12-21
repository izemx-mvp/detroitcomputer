import { Link, createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PostCard } from "@/components/blog/post-card";
import { Reveal, Stagger } from "@/components/site/motion";
import { PageHero } from "@/components/site/ui";
import { blogTopics, getPosts } from "@/lib/blog";
import { cn } from "@/lib/utils";

const blogSearchSchema = z.object({
  rubrique: z.enum(["guides-achat", "entreprises", "entretien"]).optional().catch(undefined),
});

export const Route = createFileRoute("/blog/")({
  validateSearch: blogSearchSchema,
  head: () => ({
    meta: [
      { title: "Blog · Detroit Computer" },
      { name: "description", content: "Guides d'achat, conseils d'entretien et idées d'équipement par l'équipe Detroit Computer, à Tanger." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { rubrique } = Route.useSearch();
  const posts = getPosts(rubrique);
  const [first, ...rest] = posts;
  const featured = rubrique ? undefined : first;
  const grid = rubrique ? posts : rest;

  return (
    <>
      <PageHero
        variant="mesh"
        className="!pb-12 md:!pb-16"
        crumbs={[{ label: "Blog" }]}
        eyebrow="Le blog"
        title={
          <>
            Bien choisir, <span className="text-gradient-cta">bien utiliser.</span>
          </>
        }
        lead="Guides d'achat, conseils d'entretien et idées d'équipement, écrits simplement par notre équipe."
      />

      <section className="container-site pb-20 pt-8 md:pb-28 md:pt-10">
        <nav aria-label="Rubriques du blog" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {[{ slug: undefined, name: "Tous les articles" }, ...blogTopics].map((t) => {
            const active = t.slug === rubrique;
            return (
              <Link
                key={t.name}
                to="/blog"
                search={t.slug ? { rubrique: t.slug } : {}}
                resetScroll={false}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "inline-flex h-11 shrink-0 items-center rounded-full border px-5 text-sm font-semibold transition-colors",
                  active ? "border-primary bg-primary text-white" : "border-border bg-white text-foreground hover:border-primary/40 hover:text-primary",
                )}
              >
                {t.name}
              </Link>
            );
          })}
        </nav>

        {featured && (
          <Reveal className="mt-8">
            <PostCard post={featured} featured />
          </Reveal>
        )}
        <Stagger key={rubrique ?? "tous"} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </Stagger>
      </section>
      <div className="h-12" />
    </>
  );
}
