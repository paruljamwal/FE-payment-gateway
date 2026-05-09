export type Currency = "INR" | "USD";

export type CardType = "visa" | "mastercard" | "amex" | "unknown";

export type PaymentStatus = "idle" | "processing" | "success" | "failed" | "timeout";

export type IsoDateTimeString = string;

export interface PaymentFormValues {
  cardholderName: string;
  cardNumber: string;
  expiry: string; // MM/YY
  cvv: string;
  amount: string; // keep as string for controlled input; parsed later
  currency: Currency;
}

export interface TransactionRecord {
  id: string;
  amount: number;
  currency: Currency;
  status: Exclude<PaymentStatus, "processing">;
  timestamp: IsoDateTimeString;
}

