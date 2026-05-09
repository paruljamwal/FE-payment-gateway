import { createSlice } from "@reduxjs/toolkit";

import type { PayloadAction } from "@reduxjs/toolkit";

import type { PaymentStatus, TransactionRecord } from "@/types/payment";

export interface PaymentState {
  status: PaymentStatus;
  activeTransactionId: string | null;
  attempt: number;
  lastErrorMessage: string | null;
  history: TransactionRecord[];
}

const initialState: PaymentState = {
  status: "idle",
  activeTransactionId: null,
  attempt: 0,
  lastErrorMessage: null,
  history: [],
};

export const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    reset: () => initialState,
    startPayment: (state, action: PayloadAction<{ transactionId: string }>) => {
      state.status = "processing";
      state.activeTransactionId = action.payload.transactionId;
      state.attempt = 1;
      state.lastErrorMessage = null;
    },
    setAttempt: (state, action: PayloadAction<{ attempt: number }>) => {
      state.attempt = action.payload.attempt;
    },
    setStatus: (state, action: PayloadAction<{ status: PaymentStatus }>) => {
      state.status = action.payload.status;
    },
    setError: (state, action: PayloadAction<{ message: string | null }>) => {
      state.lastErrorMessage = action.payload.message;
    },
    addHistoryRecord: (state, action: PayloadAction<{ record: TransactionRecord }>) => {
      state.history = [action.payload.record, ...state.history];
    },
    setHistory: (state, action: PayloadAction<{ records: TransactionRecord[] }>) => {
      state.history = action.payload.records;
    },
  },
});

export const paymentActions = paymentSlice.actions;
export const paymentReducer = paymentSlice.reducer;

