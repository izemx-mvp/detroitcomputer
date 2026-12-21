import { Clock } from "lucide-react";

import { AppLink, ArrowIcon } from "@/components/site/ui";
import { formatPostDate, postCover, readingTime, topicName, type BlogPost } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function PostMeta({ post, className }: { post: BlogPost; className?: string | undefined }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-muted-foreground", className)}>
      <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
      <span className="h-1 w-1 rounded-full bg-cta" aria-hidden />
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" /> {readingTime(post)} min de lecture
      </span>
    </p>
  );
}

/** Article card with a 4:3 cover. `featured` puts the cover beside the text on desktop. */
export function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group card-premium relative flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift",
        featured && "lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-primary-tint">
        <img
          src={postCover(post, featured ? "lg" : "md")}
          alt={post.coverAlt}
          decoding="async"
          loading={featured ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-primary shadow-soft">{topicName(post.topic)}</span>
      </div>
      <div className={cn("flex flex-1 flex-col p-5 md:p-6", featured && "lg:p-12")}>
        <PostMeta post={post} />
        <h2 className={cn("mt-3 text-balance font-bold", featured ? "display-md" : "text-[1.7rem] leading-[1.08]")}>
          <AppLink href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </AppLink>
        </h2>
        <p className={cn("mt-3 text-muted-foreground", featured ? "md:text-lg" : "text-sm leading-relaxed")}>{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-primary" aria-hidden>
          Lire l'article <ArrowIcon />
        </span>
      </div>
    </article>
  );
}
