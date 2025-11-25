import SendMoneyForm from "@/components/SendMoneyForm";
import Title from "@/components/Title";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { recentTransfers, sendMoneyQuickActionItems } from "@/data/data";

export default function SendMoney() {
  return (
    <>
      {/* Title */}
      <Title
        title="Send Money"
        text="Transfer money to your contacts instantly"
      />

      <section className="mt-6 grid lg:grid-cols-3 gap-6">
        {/* Send money form */}
        <SendMoneyForm />
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Balance card */}
          <Card>
            <CardContent>
              <p className="text-sm mb-1">Available Balance</p>
              <p className="text-3xl font-bold mb-4">$12,458.50</p>
              <Badge variant={"outline"}>Mastercard *** 5678</Badge>
            </CardContent>
          </Card>
          {/* Recent Transfers */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transfers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentTransfers.map((transfer) => (
                <div
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/50 transition cursor-pointer"
                  key={transfer.name}
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="size-10">
                      <AvatarImage src={transfer.img} />
                      <AvatarFallback>{transfer.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{transfer.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {transfer.date}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-sm">-${transfer.amount}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          {/* Quick actions */}
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              {sendMoneyQuickActionItems.map((item) => (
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
        </div>
      </section>
    </>
  );
}
