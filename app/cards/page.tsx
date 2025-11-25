import CreditCard from "@/components/CreditCard";
import StatsCard from "@/components/StatsCard";
import Title from "@/components/Title";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cardFeatures, cardStats, StatsCardItems } from "@/data/data";
import { Plus } from "lucide-react";
import React from "react";

export default function Cards() {
  return (
    <>
      {/* Title */}
      <div className="sm:flex sm:items-center sm:justify-between gap-4 space-y-4">
        <Title title="My Cards" text="Manage your payment Cards" />
        <Button>
          <span>
            <Plus />
          </span>
          Add New Card
        </Button>
      </div>

      {/* main grid */}
      <div className="grid lg:grid-cols-3 mt-5 gap-5">
        {/* left side */}
        <div className="lg:col-span-2 mt-6 space-y-6">
          {/* Card Stats */}
          <div className="grid gap-3 sm:grid-cols-2">
            {cardStats.map((item) => (
              <Card key={item.id} className="w-ful">
                <CardContent className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground ">
                      {item.title}
                    </p>
                    <p className="text-2xl font-bold">{item.amount}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                  <span className="shrink-0 size-12 flex items-center justify-center bg-green-100 rounded-xl">
                    <item.icon />
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Card Features</CardTitle>
            </CardHeader>
            <CardContent className="gap-5 grid lg:grid-cols-2">
              {cardFeatures.map((feature) => (
                <div
                  key={feature.id}
                  className="p-4 rounded-xl bg-accent/50 hover:bg-accent transition space-y-2"
                >
                  <span className="text-3xl">{feature.icon}</span>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Left side */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Card Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5">
              <CreditCard visa="visa" />
              <CreditCard />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
