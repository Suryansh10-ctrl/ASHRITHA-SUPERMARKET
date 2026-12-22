import { buildPageMetadata } from "@/lib/site";
import { HeroSection } from "@/components/home/HeroSection";
import { BrandIntroduction } from "@/components/home/BrandIntroduction";
import { DepartmentShowcase } from "@/components/home/DepartmentShowcase";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { EditorialFeature } from "@/components/home/EditorialFeature";
import { FeaturedStores } from "@/components/home/FeaturedStores";
import { CustomerAssistance } from "@/components/home/CustomerAssistance";

export const metadata = buildPageMetadata({
  title: "Ashritha Supermarket — Fresh everyday essentials, close to home",
  description:
    "Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group. Explore six everyday departments and our calm in-store experience.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroduction />
      <DepartmentShowcase />
      <ExperienceSection />
      <EditorialFeature />
      <FeaturedStores />
      <CustomerAssistance />
    </>
  );
}
