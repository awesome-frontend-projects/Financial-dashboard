import { TransactionItemProps } from "@/types/types";

export interface Card {
  id: string;
  type: "mastercard" | "visa";
  number: string;
  holder: string;
  expiry: string;
  balance: number;
  gradient: string;
}

export const mockCard: Card = {
  id: "1",
  type: "mastercard",
  number: "4532 8765 1234 5678",
  holder: "JOHN ANDERSON",
  expiry: "12/28",
  balance: 12458.5,
  gradient: "from-purple-600 via-pink-600 to-blue-600",
};

export const mockTransactions: TransactionItemProps[] = [
  {
    id: 1,
    title: "Salary Deposit",
    category: "Income",
    amount: 5420.0,
    type: "income",
    date: "2024-11-18",
    icon: "💰",
  },
  {
    id: 2,
    title: "Netflix Subscription",
    category: "Entertainment",
    amount: -15.99,
    type: "expense",
    date: "2024-11-17",
    icon: "🎬",
  },
  {
    id: 3,
    title: "Grocery Shopping",
    category: "Food",
    amount: -124.5,
    type: "expense",
    date: "2024-11-16",
    icon: "🛒",
  },
  {
    id: 4,
    title: "Freelance Project",
    category: "Income",
    amount: 850.0,
    type: "income",
    date: "2024-11-15",
    icon: "💼",
  },
  {
    id: 5,
    title: "Electric Bill",
    category: "Utilities",
    amount: -89.2,
    type: "expense",
    date: "2024-11-14",
    icon: "⚡",
  },
  {
    id: 6,
    title: "Coffee Shop",
    category: "Food",
    amount: -12.5,
    type: "expense",
    date: "2024-11-13",
    icon: "☕",
  },
  {
    id: 7,
    title: "Investment Return",
    category: "Income",
    amount: 320.0,
    type: "income",
    date: "2024-11-12",
    icon: "📈",
  },
  {
    id: 8,
    title: "Uber Ride",
    category: "Transport",
    amount: -18.75,
    type: "expense",
    date: "2024-11-11",
    icon: "🚗",
  },
];

export const monthlyData = [
  { month: "Jan", income: 4200, expense: 2800 },
  { month: "Feb", income: 3800, expense: 3200 },
  { month: "Mar", income: 5100, expense: 2900 },
  { month: "Apr", income: 4600, expense: 3400 },
  { month: "May", income: 5400, expense: 3100 },
  { month: "Jun", income: 6200, expense: 3600 },
];

export const categoryExpenses = [
  { name: "Food", value: 850, color: "#8b5cf6" },
  { name: "Transport", value: 320, color: "#ec4899" },
  { name: "Entertainment", value: 240, color: "#3b82f6" },
  { name: "Utilities", value: 450, color: "#10b981" },
  { name: "Shopping", value: 680, color: "#f59e0b" },
];

export const savingData = [
  { month: "Jan", savings: 1400, fill: "var(--chart-1)" },
  { month: "Feb", savings: 600, fill: "var(--chart-1)" },
  { month: "Mar", savings: 2200, fill: "var(--chart-1)" },
  { month: "Apr", savings: 1200, fill: "var(--chart-1)" },
  { month: "May", savings: 2300, fill: "var(--chart-1)" },
  { month: "Jun", savings: 2600, fill: "var(--chart-1)" },
];

export const allCards: Card[] = [
  mockCard,
  {
    id: "2",
    type: "visa",
    number: "4916 7382 9104 5621",
    holder: "JOHN ANDERSON",
    expiry: "09/27",
    balance: 8234.75,
    gradient: "from-blue-600 via-indigo-600 to-purple-600",
  },
];

export const recentActivity = [
  { action: "Card Payment", time: "2 hours ago", status: "completed" },
  { action: "Money Received", time: "5 hours ago", status: "completed" },
  { action: "Transfer Sent", time: "1 day ago", status: "pending" },
  { action: "Bill Payment", time: "2 days ago", status: "completed" },
];
