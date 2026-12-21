import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { PixelCluster } from "@/components/site/brand";
import { PageHero, TrustChips } from "@/components/site/ui";
import { ProductListing } from "@/components/shop/listing";
import { getAllProducts, getBrands } from "@/lib/catalog";
import { cleanSearch, listingSearchSchema, type ListingSearch } from "@/lib/search-schema";
import { useUi } from "@/stores";

export const Route = createFileRoute("/catalogue")({
  validateSearch: listingSearchSchema,
  head: () => ({ meta: [{ title: "Catalogue · Detroit Computer" }] }),
  component: CataloguePage,
});

function CataloguePage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/catalogue" });
  const setSearchOpen = useUi((s) => s.setSearchOpen);
  const onSearch = (next: Partial<ListingSearch>) =>
    void navigate({ search: (prev) => cleanSearch({ ...prev, ...next }) as ListingSearch, replace: true, resetScroll: false });

  return (
    <>
      <PageHero
        crumbs={[{ label: "Catalogue" }]}
        eyebrow={`${getAllProducts().length} références · ${getBrands().length} marques`}
        title={
          search.q ? (
            <>
              Résultats pour <span className="text-gradient-cta">« {search.q} »</span>
            </>
          ) : (
            <>
              Tout le <span className="text-gradient-cta">catalogue</span>
            </>
          )
        }
        lead="Filtrez par univers, marque, budget ou disponibilité. Les prix sont affichés en dirhams TTC."
        aside={
          <div className="relative hidden lg:block">
            <PixelCluster size={18} tone="light" assemble className="ml-auto" />
          </div>
        }
      >
        <div className="flex flex-col gap-5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex w-full max-w-xl cursor-text items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-3.5 text-left text-white/65 backdrop-blur transition-colors hover:bg-white/15"
          >
            <Search className="h-5 w-5 text-cta" /> Rechercher un produit, une marque, une référence…
          </button>
          <TrustChips light compact />
        </div>
      </PageHero>
      <section className="container-site relative -mt-8 pb-20 md:pb-28">
        <ProductListing search={search} onSearch={onSearch} />
      </section>
      <div className="h-12" />
    </>
  );
}
