import {
  RiBankCard2Line,
  RiBankCardLine,
  RiBarChart2Line,
  RiBarChartLine,
  RiDashboardLine,
  RiDownloadLine,
  RiExchangeDollarLine,
  RiFileChartLine,
  RiFileLine,
  RiLock2Fill,
  RiLogoutCircleLine,
  RiMoneyCnyBoxFill,
  RiMoneyDollarCircleLine,
  RiQuestionMark,
  RiSendPlaneLine,
  RiSettings3Line,
  RiTimeLine,
  RiUserLine,
} from "@remixicon/react";
import { ChartArea, CreditCard } from "lucide-react";

export const sidebarNavItems = [
  {
    id: 1,
    label: "Dashboard",
    href: "/",
    icon: RiDashboardLine,
  },
  {
    id: 2,
    label: "Transactions",
    href: "/transactions",
    icon: RiExchangeDollarLine,
  },
  { id: 3, label: "Analytics", href: "/analytics", icon: RiBarChart2Line },
  { id: 4, label: "Send Money", href: "/send-money", icon: RiSendPlaneLine },
  { id: 5, label: "Cards", href: "/cards", icon: RiBankCardLine },
  { id: 6, label: "Settings", href: "/settings", icon: RiSettings3Line },
];

export const mobileMenuItems = [
  {
    id: 1,
    href: "/",
    icon: RiDashboardLine,
  },
  {
    id: 2,
    href: "/transactions",
    icon: RiExchangeDollarLine,
  },
  { id: 3, href: "/analytics", icon: RiBarChart2Line },
  { id: 4, href: "/send-money", icon: RiSendPlaneLine },
  { id: 5, href: "/cards", icon: RiBankCardLine },
  { id: 6, href: "/settings", icon: RiSettings3Line },
];

export const StatsCardItems = [
  {
    id: 1,
    label: "Total Balance",
    value: "$12,458",
    Icon: RiMoneyDollarCircleLine,
  },
  {
    id: 2,
    label: "This Month",
    value: "+$2,340",
    Icon: RiBarChartLine,
  },
  {
    id: 3,
    label: "Transactions",
    value: "48",
    Icon: RiExchangeDollarLine,
  },
  {
    id: 4,
    label: "Active Cards",
    value: "2",
    Icon: RiBankCardLine,
  },
];

export const quickActionItems = [
  {
    id: 1,
    icon: RiMoneyDollarCircleLine,
    label: "Send Money",
  },
  {
    id: 2,
    icon: RiDownloadLine,
    label: "Request Money",
  },
  {
    id: 3,
    icon: RiBankCard2Line,
    label: "Add Card",
  },
  {
    id: 4,
    icon: RiFileChartLine,
    label: "View Reports",
  },
];

export const recentActivityItems = [
  {
    id: 1,
    action: "Card Payment",
    time: "2 hours ago",
    icon: "💳",
  },
  {
    id: 2,
    action: "Money Received",
    time: "5 hours ago",
    icon: "💰",
  },
  {
    id: 3,
    action: "Transfer Sent",
    time: "1 day ago",
    icon: "📥",
  },
  {
    id: 4,
    action: "Bill Payment",
    time: "2 days ago",
    icon: "🧾",
  },
];

export const analyticsStatsCardItems = [
  {
    id: 1,
    label: "Total Income",
    value: "$29.3k",
    Icon: RiMoneyDollarCircleLine,
  },
  {
    id: 2,
    label: "Total Expense",
    value: "$19.0k",
    Icon: RiExchangeDollarLine,
  },
  {
    id: 3,
    label: "Savings Rate",
    value: "35%",
    Icon: RiBarChart2Line,
  },
  {
    id: 4,
    label: "Avg Transaction",
    value: "$487",
    Icon: RiFileChartLine,
  },
];

export const quickContacts = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "SJ",
    img: "/images/avatar-1.png",
    email: "sarah@email.com",
    color: "bg-pink-500",
  },
  {
    id: 2,
    name: "Mike Chen",
    avatar: "MC",
    img: "/images/avatar-2.png",
    email: "mike@email.com",
    color: "bg-blue-500",
  },
  {
    id: 3,
    name: "Emma Wilson",
    avatar: "EW",
    img: "/images/avatar-3.png",
    email: "emma@email.com",
    color: "bg-purple-500",
  },
  {
    id: 4,
    name: "Alex Brown",
    avatar: "AB",
    img: "/images/avatar-4.png",
    email: "alex@email.com",
    color: "bg-green-500",
  },
  {
    id: 5,
    name: "Lisa Davis",
    avatar: "LD",
    img: "/images/avatar-5.png",
    email: "lisa@email.com",
    color: "bg-orange-500",
  },
  {
    id: 6,
    name: "Tom Miller",
    avatar: "TM",
    img: "/images/avatar-6.png",
    email: "tom@email.com",
    color: "bg-indigo-500",
  },
];

export const recentTransfers = [
  {
    name: "Sarah Johnson",
    amount: 150,
    date: "2 days ago",
    avatar: "SJ",
    img: "/images/avatar-1.png",
    color: "bg-pink-500",
  },
  {
    name: "Mike Chen",
    amount: 75,
    date: "5 days ago",
    avatar: "MC",
    img: "/images/avatar-2.png",
    color: "bg-blue-500",
  },
  {
    name: "Emma Wilson",
    amount: 200,
    date: "1 week ago",
    avatar: "EW",
    img: "/images/avatar-3.png",
    color: "bg-purple-500",
  },
];

export const sendMoneyQuickActionItems = [
  {
    id: 1,
    icon: RiDownloadLine,
    label: "Request Money",
  },
  {
    id: 2,
    icon: RiFileChartLine,
    label: "View Reports",
  },
  {
    id: 3,
    icon: RiUserLine,
    label: "Add Contact",
  },
];

export const notificationsItems = [
  {
    id: 1,
    title: "Email Notifications",
    desc: "Receive email about your account activity",
  },
  {
    id: 2,
    title: "Push Notifications",
    desc: "Receive push notifications on your device",
  },
  {
    id: 3,
    title: "Transaction Alerts",
    desc: "Get notified for every transaction",
  },
  {
    id: 4,
    title: "Monthly Reports",
    desc: "Receive monthly financial reports",
  },
];

export const quickLinks = [
  {
    id: 1,
    label: "Terms of Service",
    icon: RiFileLine,
  },
  {
    id: 2,
    label: "Privacy Policy",
    icon: RiLock2Fill,
  },
  {
    id: 3,
    label: "Help Center",
    icon: RiQuestionMark,
  },
  {
    id: 4,
    label: "Sign Out",
    icon: RiLogoutCircleLine,
  },
];

export const cardStats = [
  {
    id: 1,
    title: "Total Spending",
    amount: "3,245.80",
    label: "This month",
    icon: CreditCard,
  },
  {
    id: 2,
    title: "Transactions",
    amount: "127",
    label: "This month",
    icon: ChartArea,
  },
  {
    id: 3,
    title: "Cashback Earned",
    amount: "48.50",
    label: "This month",
    icon: RiMoneyCnyBoxFill,
  },
];

export const cardFeatures = [
  {
    id: 1,
    icon: "🔒",
    title: "Secure payments",
    desc: "Protected by encryption",
  },
  {
    id: 2,
    icon: "🌎",
    title: "Global Accenptance",
    desc: "Use anywhere worldwide",
  },
  {
    id: 3,
    icon: "💰",
    title: "Cashback Rewards",
    desc: "Earn on every purchase",
  },
  {
    id: 4,
    icon: "📱",
    title: "Mobile Payments",
    desc: "Apple Pay & Google Pay",
  },
];
