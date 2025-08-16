import AnniversarySection from "@/components/Anniversary";
import BabyShowerSection from "@/components/BabyShower";
import BirthdaySection from "@/components/Birthday";
import WhyChooseUs from "@/components/ChooseUs";
import DecorationServiceSection from "@/components/Decor-Service";
import FAQSection from "@/components/Faq";
import FeaturedDecorationsSection from "@/components/FeaturedDecoration";
import HomeBannerSection from "@/components/Homebanner";
import MSection from "@/components/Map";
import Review from "@/components/Review";
import CategoryGridSection from "@/components/RoundSection";
import HaldiSection from "@/components/Haldi";
import MehendiDecorationsSection from "@/components/Mehendi";
import IndependenceDecorationsSection from "@/components/Independence";
import AchievementsSection from "@/components/Achievements";

export default function Home() {
  return (
    <>
    <HomeBannerSection/>
    <CategoryGridSection/>
    {/* <DecorationServiceSection/> */}
    <FeaturedDecorationsSection/>
    <IndependenceDecorationsSection/>
    <BirthdaySection/>
    <AnniversarySection/>
    <BabyShowerSection/>
    <MehendiDecorationsSection/>
    <HaldiSection/>
    <AchievementsSection/>
    <WhyChooseUs/>
    <FAQSection/>
    <MSection/>
    <Review/>
    </>
  );
}
