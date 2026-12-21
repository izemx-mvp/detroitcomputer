import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { Lightbulb, Link2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { PostCard, PostMeta } from "@/components/blog/post-card";
import { Reveal, Stagger } from "@/components/site/motion";
import { ProductRail } from "@/components/site/product-card";
import { AppLink, ArrowIcon, Breadcrumbs, PhotoFrame, SectionHeader, WhatsAppIcon, btn } from "@/components/site/ui";
import { getPost, getRelatedPosts, postCover, topicName, type BlogBlock, type BlogPost } from "@/lib/blog";
import { categoryBySlug, getProductsBySlugs } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { title: post.title, excerpt: post.excerpt, publishedAt: post.publishedAt };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} · Detroit Computer` },
            { name: "description", content: loaderData.excerpt },
            { property: "og:type", content: "article" },
            { property: "og:title", content: loaderData.title },
            { property: "og:description", content: loaderData.excerpt },
          ],
          scripts: [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: loaderData.title,
                description: loaderData.excerpt,
                datePublished: loaderData.publishedAt,
                inLanguage: "fr",
                author: { "@type": "Organization", name: "Detroit Computer" },
              }),
            },
          ],
        }
      : { meta: [{ title: "Article · Detroit Computer" }] },
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const post = getPost(slug)!;
  const products = getProductsBySlugs(post.products);

  return (
    <>
      <article key={post.slug}>
        <header className="relative isolate overflow-hidden bg-mesh-blue pb-12 pt-8 md:pb-16 md:pt-10">
          <div className="absolute inset-0 -z-10 bg-grid-dark mask-radial" aria-hidden />
          <div className="container-site">
            <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
            <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <div>
                <Link
                  to="/blog"
                  search={{ rubrique: post.topic }}
                  className="inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-bold text-primary shadow-soft transition-colors hover:bg-primary hover:text-white"
                >
                  {topicName(post.topic)}
                </Link>
                <h1 className="display-lg mt-5 text-balance">{post.title}</h1>
                <p className="mt-5 max-w-xl text-muted-foreground md:text-lg">{post.excerpt}</p>
                <PostMeta post={post} className="mt-6 text-sm" />
              </div>
              <PhotoFrame src={postCover(post, "lg")} alt={post.coverAlt} priority className="aspect-[4/3] w-full" />
            </div>
          </div>
        </header>

        <div className="container-site grid grid-cols-[minmax(0,1fr)] gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="max-w-[70ch]">
            <p className="text-lg font-medium leading-relaxed text-foreground md:text-xl">{post.intro}</p>
            {post.sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 pt-10">
                <h2 className="display-md">{s.title}</h2>
                <div className="mt-4 space-y-5 text-base leading-relaxed text-foreground/85 md:text-[17px]">
                  {s.blocks.map((b, i) => (
                    <Block key={i} block={b} />
                  ))}
                </div>
              </section>
            ))}
          </div>
          <PostAside post={post} />
        </div>
      </article>

      {products.length > 0 && (
        <section className="bg-white py-16 md:py-20">
          <div className="container-site">
            <SectionHeader title="Le matériel associé" className="!mb-8" />
            <ProductRail products={products} />
          </div>
        </section>
      )}

      <section className="container-site py-16 md:pb-28 md:pt-20">
        <SectionHeader
          title="À lire ensuite"
          className="!mb-8"
          action={
            <AppLink href="/blog" className={btn("outline", "md")}>
              Tous les articles <ArrowIcon />
            </AppLink>
          }
        />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {getRelatedPosts(post).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </Stagger>
      </section>
      <div className="h-12" />
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  if (block.type === "p") return <p>{block.text}</p>;
  if (block.type === "list") {
    const List = block.ordered ? "ol" : "ul";
    return (
      <List className={cn("space-y-2.5 pl-6 marker:font-bold marker:text-cta-hover", block.ordered ? "list-decimal" : "list-disc")}>
        {block.items.map((item) => (
          <li key={item} className="pl-1.5">
            {item}
          </li>
        ))}
      </List>
    );
  }
  if (block.type === "table")
    return (
      <div className="overflow-x-auto rounded-2xl border border-border bg-white" tabIndex={0} role="region" aria-label={block.head.join(", ")}>
        <table className="w-full min-w-[460px] text-left text-sm md:text-[15px]">
          <thead className="bg-primary-tint text-primary-deep">
            <tr>
              {block.head.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-bold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row[0]} className="border-t border-border align-top">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-4 py-3 font-semibold text-foreground">
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className="px-4 py-3">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return (
    <div className="flex gap-4 rounded-2xl bg-cta-tint p-5 md:p-6">
      <Lightbulb className="mt-0.5 h-6 w-6 shrink-0 text-cta-hover" aria-hidden />
      <div>
        <p className="font-bold text-foreground">{block.title}</p>
        <p className="mt-1">{block.text}</p>
      </div>
    </div>
  );
}

function PostAside({ post }: { post: BlogPost }) {
  const [active, setActive] = useState(post.sections[0]?.id);
  const category = categoryBySlug(post.category);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    for (const s of post.sections) {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, [post]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Lien copié");
    } catch {
      toast.error("Impossible de copier le lien");
    }
  };
  const shareWhatsapp = () =>
    window.open(`https://wa.me/?text=${encodeURIComponent(`${post.title}\n${window.location.href}`)}`, "_blank", "noopener,noreferrer");

  return (
    <aside className="lg:relative">
      <div className="space-y-6 lg:sticky lg:top-28">
        <nav aria-label="Dans cet article" className="hidden lg:block">
          <p className="text-sm font-bold">Dans cet article</p>
          <ul className="mt-3 border-l border-border">
            {post.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "location" : undefined}
                  className={cn(
                    "-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors",
                    active === s.id ? "border-cta font-bold text-foreground" : "border-transparent text-muted-foreground hover:text-primary",
                  )}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-bold">Partager</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={shareWhatsapp} className={btn("outline", "sm")}>
              <WhatsAppIcon /> WhatsApp
            </button>
            <button type="button" onClick={() => void copyLink()} className={btn("outline", "sm")}>
              <Link2 /> Copier le lien
            </button>
          </div>
        </div>

        <Reveal>
          <div className="rounded-2xl bg-deep p-6 text-white">
            <p className="font-display text-2xl font-bold leading-tight">Besoin d'un avis sur votre projet ?</p>
            <p className="mt-2 text-sm text-white/75">Décrivez votre besoin, nous vous répondons avec une offre chiffrée.</p>
            <AppLink href="/devis" className={btn("cta", "md", "mt-5 w-full")}>
              Demander un devis <ArrowIcon />
            </AppLink>
            {category && (
              <AppLink href={`/categorie/${category.slug}`} className="link-underline mt-4 inline-block text-sm font-semibold text-white/85 hover:text-white">
                Voir : {category.name}
              </AppLink>
            )}
          </div>
        </Reveal>
      </div>
    </aside>
  );
}
