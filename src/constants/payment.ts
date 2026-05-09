import type { Currency } from "@/types/payment";

export const SUPPORTED_CURRENCIES: readonly Currency[] = ["INR", "USD"] as const;

export const PAYMENT_TIMEOUT_MS = 6_000;
export const GATEWAY_TIMEOUT_SIMULATION_MS = 8_000;
export const MAX_RETRY_ATTEMPTS = 3;

