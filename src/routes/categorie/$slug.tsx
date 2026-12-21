import { createFileRoute, notFound, useNavigate } from "@tanstack/react-router";

import { CategoryHero } from "@/components/shop/category-hero";
import { ProductListing } from "@/components/shop/listing";
import { categoryBySlug } from "@/lib/catalog";
import { cleanSearch, listingSearchSchema, type ListingSearch } from "@/lib/search-schema";

export const Route = createFileRoute("/categorie/$slug")({
  validateSearch: listingSearchSchema,
  loader: ({ params }) => {
    const category = categoryBySlug(params.slug);
    if (!category) throw notFound();
    return { name: category.name };
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.name ?? "Catégorie"} · Detroit Computer` }] }),
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/categorie/$slug" });
  const category = categoryBySlug(slug)!;
  const onSearch = (next: Partial<ListingSearch>) =>
    void navigate({ search: (prev) => cleanSearch({ ...prev, ...next }) as ListingSearch, replace: true, resetScroll: false });

  return (
    <>
      <CategoryHero category={category} />
      <section className="container-site relative pb-20 pt-10 md:pb-28 md:pt-14">
        <ProductListing search={search} onSearch={onSearch} scope={{ category }} />
      </section>
      <div className="h-12" />
    </>
  );
}
