import { blogPosts, blogTopics, type BlogPost, type BlogTopicSlug } from "@/data/blog";
import { categoryPhoto, photo } from "@/lib/images";

export type { BlogBlock, BlogPost, BlogSection, BlogTopicSlug } from "@/data/blog";
export { blogTopics } from "@/data/blog";

const sorted = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

/** Newest first. */
export function getPosts(topic?: BlogTopicSlug): BlogPost[] {
  return topic ? sorted.filter((p) => p.topic === topic) : sorted;
}

export function getPost(slug: string): BlogPost | undefined {
  return sorted.find((p) => p.slug === slug);
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const others = sorted.filter((p) => p.slug !== post.slug);
  return [...others.filter((p) => p.topic === post.topic), ...others.filter((p) => p.topic !== post.topic)].slice(0, limit);
}

export function topicName(slug: BlogTopicSlug): string {
  return blogTopics.find((t) => t.slug === slug)?.name ?? "Blog";
}

export function postCover(post: BlogPost, size: "lg" | "md" = "md"): string {
  return "photo" in post.cover ? photo(post.cover.photo, size) : (categoryPhoto(post.cover.category, size) ?? "");
}

const months = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/** "15 décembre 2026", built by hand so server and client render the same string. */
export function formatPostDate(iso: string): string {
  const [year = "", month = "1", day = "1"] = iso.split("-");
  const d = Number(day);
  return `${d === 1 ? "1er" : d} ${months[Number(month) - 1] ?? ""} ${year}`;
}

/** Minutes, at about 200 words per minute. */
export function readingTime(post: BlogPost): number {
  const text = post.sections
    .flatMap((s) => [
      s.title,
      ...s.blocks.map((b) => {
        if (b.type === "p") return b.text;
        if (b.type === "list") return b.items.join(" ");
        if (b.type === "table") return [b.head, ...b.rows].flat().join(" ");
        return `${b.title} ${b.text}`;
      }),
    ])
    .join(" ");
  return Math.max(1, Math.round(`${post.intro} ${text}`.split(/\s+/).length / 200));
}
