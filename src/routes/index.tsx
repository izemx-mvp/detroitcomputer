import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/home/hero";
import {
  BrandsMarquee,
  BusinessBlock,
  CategoryBento,
  DealsBand,
  HomeFaq,
  ProductTabs,
  RecentlyViewed,
  ServicesBento,
  StatsBand,
  ValueStrip,
  WhyUs,
} from "@/components/home/sections";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Detroit Computer · Matériel informatique à Tanger" }] }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <ValueStrip />
      <CategoryBento />
      <ProductTabs />
      <DealsBand />
      <BusinessBlock />
      <ServicesBento />
      <BrandsMarquee />
      <WhyUs />
      <StatsBand />
      <HomeFaq />
      <RecentlyViewed />
      <div className="h-16 md:h-24" />
    </>
  );
}
