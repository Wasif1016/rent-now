import { Metadata } from "next";
import { HeroSection } from "@/components/hero/hero-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { BrowseByCity } from "@/components/home/browse-by-city";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { ListYourCar } from "@/components/home/list-your-car";
import { PopularRoutesSection } from "@/components/home/popular-routes-section";

export const metadata: Metadata = {
  title: "Pakistan's Most Transparent Car Rental Platform",
  description:
    "Compare daily & monthly car rental rates from verified agencies in Karachi, Lahore, Islamabad and 300+ Pakistani cities. Self-drive or with-driver — book online now.",
  alternates: {
    canonical: "https://www.rentnowpk.com",
  },
};

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <BrowseByCity />
      <WhyChooseUs />
      <PopularRoutesSection />
      <ListYourCar />
    </main>
  );
}
