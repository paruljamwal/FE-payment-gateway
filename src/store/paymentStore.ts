import { create } from "zustand";

import type { PaymentStatus, TransactionRecord } from "@/types/payment";

interface PaymentState {
  status: PaymentStatus;
  activeTransactionId: string | null;
  attempt: number;
  lastErrorMessage: string | null;
  history: TransactionRecord[];
}

interface PaymentActions {
  reset: () => void;
  startPayment: (transactionId: string) => void;
  setAttempt: (attempt: number) => void;
  setStatus: (status: PaymentStatus) => void;
  setError: (message: string | null) => void;
  addHistoryRecord: (record: TransactionRecord) => void;
  setHistory: (records: TransactionRecord[]) => void;
}

export type PaymentStore = PaymentState & PaymentActions;

const initialState: PaymentState = {
  status: "idle",
  activeTransactionId: null,
  attempt: 0,
  lastErrorMessage: null,
  history: [],
};

export const usePaymentStore = create<PaymentStore>((set) => ({
  ...initialState,
  reset: () => set(initialState),
  startPayment: (transactionId) =>
    set({
      status: "processing",
      activeTransactionId: transactionId,
      attempt: 1,
      lastErrorMessage: null,
    }),
  setAttempt: (attempt) => set({ attempt }),
  setStatus: (status) => set({ status }),
  setError: (message) => set({ lastErrorMessage: message }),
  addHistoryRecord: (record) =>
    set((state) => ({
      history: [record, ...state.history],
    })),
  setHistory: (records) => set({ history: records }),
}));

