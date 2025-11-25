import BarChartCategory from "@/components/BarChartCategory";
import IncomeExpenseChart from "@/components/IncomeExpenseChart";
import LineChartAnalytics from "@/components/LineChartAnalytics";
import RadialChartAnalytics from "@/components/RadialChartAnalytics";
import StatsCard from "@/components/StatsCard";
import Title from "@/components/Title";
import { analyticsStatsCardItems } from "@/data/data";

export default function Analytics() {
  return (
    <>
      <section className="">
        {/* Title */}
        <Title
          title="Analytics"
          text="Detailed insights into your financial activity"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {analyticsStatsCardItems.map((item) => (
            <StatsCard key={item.id} {...item} />
          ))}
        </div>

        {/* Main Charts Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mt-5 sm:mt-7">
          <IncomeExpenseChart />
          <RadialChartAnalytics />
        </div>

        {/* Secondary charts grid */}
        <div className="grid lg:grid-cols-2 gap-6 mt-5 sm:mt-7">
          <LineChartAnalytics />
          <BarChartCategory />
        </div>
      </section>
    </>
  );
}
