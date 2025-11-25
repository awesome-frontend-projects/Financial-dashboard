import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import WalletCard from "@/components/CreditCard";
import {
  RiAddFill,
  RiArrowRightLongLine,
  RiMoneyDollarCircleLine,
} from "@remixicon/react";
import React from "react";
import CreditCard from "@/components/CreditCard";
import BalanceCard from "@/components/BalanceCard";
import StatsCard from "@/components/StatsCard";
import {
  quickActionItems,
  recentActivityItems,
  StatsCardItems,
} from "@/data/data";
import { mockTransactions } from "@/data/mockData";
import TransactionItem from "@/components/TransactionItem";
import IncomeExpenseChart from "@/components/IncomeExpenseChart";
import CategoryChart from "@/components/CategoryChart";
import Title from "@/components/Title";
import { Plus } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Welcome Section */}
      <section className="flex flex-wrap items-center justify-between gap-5">
        {/* Title */}
        <Title
          title="Welcome back,John!👋"
          text="Here's what's happening with your money today"
        />
        {/* Btn */}
        <Button size={"lg"}>
          <span>
            <RiAddFill />
          </span>
          Add Transaction
        </Button>
      </section>

      {/* Main Grid */}
      <section className="grid lg:grid-cols-3 gap-6 mt-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-4">
          {/* Stats Cards */}
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {StatsCardItems.map((item) => (
              <StatsCard key={item.id} {...item} />
            ))}
          </div>
          {/* Charts */}
          <div className="space-y-6">
            <IncomeExpenseChart />
            <CategoryChart />
          </div>
          {/* Recent Transactions */}
          <Card className="border-none">
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Recent Transactions</CardTitle>
              <Button
                variant={"ghost"}
                className="text-violet-600 hover:text-violet-700 hover:bg-violet-50"
              >
                View All
                <span>
                  <RiArrowRightLongLine />
                </span>
              </Button>
            </CardHeader>

            <CardContent className="space-y-2">
              {mockTransactions.slice(0, 5).map((transaction) => (
                <TransactionItem key={transaction.id} {...transaction} />
              ))}
            </CardContent>
          </Card>
        </div>
        {/* Right column */}
        <div className="lg:col-span-1 space-y-6">
          {/* Cards */}
          <Card>
            <CardHeader>
              <CardTitle>My Cards</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <CreditCard visa="visa" />
              <CreditCard mastercard="mastercard" />
            </CardContent>
            <CardFooter>
              <Button className="w-full" size={"lg"}>
                <span>
                  <Plus />
                </span>
                Add New Card
              </Button>
            </CardFooter>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              {quickActionItems.map((item) => (
                <button
                  key={item.id}
                  className="flex items-center gap-2.5 bg-gray-100 hover:bg-gray-200 focus:bg-gray-200 transition-colors p-3.5 rounded-lg"
                >
                  <span className="shrink-0">
                    <item.icon />
                  </span>
                  {item.label}
                </button>
              ))}
            </CardContent>
          </Card>
          {/* Recent Activity */}
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivityItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 cursor-pointer transition"
                >
                  <span className="size-10 rounded-lg bg-violet-100 flex items-center justify-center text-xl">
                    {item.icon}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.action}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
