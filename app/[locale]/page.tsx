import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Menu from "@/components/sections/Menu";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import Reservation from "@/components/sections/Reservation";
import Location from "@/components/sections/Location";
import Footer from "@/components/sections/Footer";
import Marquee from "@/components/ui/Marquee";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <main>
      <Nav locale={locale} />
      <Hero />
      <Marquee bg="bg-espresso" textColor="text-cream/35" />
      <About />
      <Menu />
      <Marquee bg="bg-crema/50" textColor="text-espresso/30" />
      <Gallery />
      <Reviews />
      <Reservation />
      <Location />
      <Footer />
    </main>
  );
}
