import SearchBar from "@/components/SearchBar";
import Title from "@/components/Title";
import TransactionItem from "@/components/TransactionItem";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockTransactions } from "@/data/mockData";
import { RiExportFill } from "@remixicon/react";
import { Calendar, Filter } from "lucide-react";

export default function Transactions() {
  const allTransaction = mockTransactions;
  const incomeTransactions = mockTransactions.filter(
    (t) => t.type === "income"
  );
  const expenseTransactions = mockTransactions.filter(
    (t) => t.type === "expense"
  );
  return (
    <>
      {/* header */}
      <section className="space-y-6 sm:flex sm:justify-between sm:items-center gap-3">
        {/* Title */}
        <Title
          title="Transactions"
          text="View and manage all your transactions"
        />
        <Button>
          <span>
            <RiExportFill />
          </span>
          Export
        </Button>
      </section>

      {/* Tansactions list */}
      <Card className="space-y-8 mt-7">
        <CardHeader className="flex flex-wrap justify-between items-center gap-9">
          <CardTitle>All Transactions</CardTitle>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <SearchBar />
            <Button variant={"outline"}>
              <span>
                <Calendar />
              </span>
              Date Range
            </Button>
            <Button variant={"outline"}>
              <span>
                <Filter />
              </span>
              Category
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="max-w-xl w-full mb-5">
              {["all", "income", "expense"].map((label) => (
                <TabsTrigger value={label} className="capitalize" key={label}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {/* All Transactions */}
            <TabsContent value="all" className="space-y-2">
              {allTransaction.map((transaction) => (
                <TransactionItem key={transaction.id} {...transaction} />
              ))}
            </TabsContent>
            {/* Income Transactions */}
            <TabsContent value="income" className="space-y-2">
              {incomeTransactions.map((transaction) => (
                <TransactionItem key={transaction.id} {...transaction} />
              ))}
            </TabsContent>
            {/* All Transactions */}
            <TabsContent value="expense" className="space-y-2">
              {expenseTransactions.map((transaction) => (
                <TransactionItem key={transaction.id} {...transaction} />
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </>
  );
}
