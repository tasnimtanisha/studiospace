import Banner from "@/components/Banner";
import FeaturedStudios from "@/components/FeaturedStudios";
import Footer from "@/components/Footer";
import StudioCategories from "@/components/StudioCategories";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Banner />
        <StudioCategories />
        <FeaturedStudios />
      </main>
      <Footer />
    </>
  );
}
