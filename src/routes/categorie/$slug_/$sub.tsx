import { createFileRoute, notFound, useNavigate } from "@tanstack/react-router";

import { CategoryHero } from "@/components/shop/category-hero";
import { ProductListing } from "@/components/shop/listing";
import { categoryBySlug, subcategoryBySlug } from "@/lib/catalog";
import { cleanSearch, listingSearchSchema, type ListingSearch } from "@/lib/search-schema";

export const Route = createFileRoute("/categorie/$slug_/$sub")({
  validateSearch: listingSearchSchema,
  loader: ({ params }) => {
    const category = categoryBySlug(params.slug);
    const sub = category ? subcategoryBySlug(category, params.sub) : undefined;
    if (!category || !sub) throw notFound();
    return { name: sub.name, category: category.name };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.name ?? "Sous-catégorie"} · ${loaderData?.category ?? "Catalogue"} · Detroit Computer` }],
  }),
  component: SubcategoryPage,
});

function SubcategoryPage() {
  const { slug, sub } = Route.useParams();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/categorie/$slug/$sub" });
  const category = categoryBySlug(slug)!;
  const subcategory = subcategoryBySlug(category, sub)!;
  const onSearch = (next: Partial<ListingSearch>) =>
    void navigate({ search: (prev) => cleanSearch({ ...prev, ...next }) as ListingSearch, replace: true, resetScroll: false });

  return (
    <>
      <CategoryHero category={category} sub={subcategory} />
      <section className="container-site relative pb-20 pt-10 md:pb-28 md:pt-14">
        <ProductListing search={search} onSearch={onSearch} scope={{ category, sub: subcategory.slug }} />
      </section>
      <div className="h-12" />
    </>
  );
}
