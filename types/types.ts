export interface statsCardProps {
  label: string;
  value: number | string;
  Icon: any;
}
export interface creditCardProps {
  visa?: string;
  mastercard?: string;
}
export interface TransactionItemProps {
  id: number;
  title: string;
  category: string;
  amount: number;
  type: "income" | "expense";
  date: string;
  icon: string;
}

export interface titleProps {
  title: string;
  text: string;
}
