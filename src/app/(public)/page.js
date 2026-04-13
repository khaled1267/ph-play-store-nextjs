import Banner from "@/components/Homepage";
import Stats from "@/components/Star";
import TrendingApps from "@/components/Trendingapp";

export default function Home() {
  return (
    <div className="text-4xl">
    <Banner />
    <Stats />
 <TrendingApps  filter="apps" />
    </div>
  );
}
