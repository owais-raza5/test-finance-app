"use client";

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addAccountApi,
  addSharedAccountApi,
  editAccountApi,
  fetchAccountsApi,
} from "./accountApi";

const initialState = {
  openAddAccountModal: false,
  openEditAccountModal: false,
  openShareAccountModal: false,
  addAccountLoader: false,
  editAccountLoader: false,
  shareAccountLoader: false,
  allAccounts: [],
  selectedAccount: null,
};

export const addAccount = createAsyncThunk(
  "account/addAccount",
  async (
    {
      accountId,
      accountName,
      labelColor,
      accountType,
      amount,
      currency,
      exclude,
      uid,
    },
    { dispatch }
  ) => {
    return await addAccountApi({
      accountId,
      accountName,
      labelColor,
      accountType,
      amount,
      currency,
      exclude,
      uid,
      dispatch,
    });
  }
);

export const editAccount = createAsyncThunk(
  "account/editAccount",
  async (
    {
      accountId,
      accountName,
      labelColor,
      accountType,
      amount,
      exclude,
      currency,
    },
    { dispatch }
  ) => {
    return await editAccountApi({
      accountId,
      accountName,
      labelColor,
      accountType,
      amount,
      currency,
      exclude,
      dispatch,
    });
  }
);

export const fetchAccounts = createAsyncThunk(
  "account/fetchAccount",
  async ({ userAccounts }, { dispatch }) => {
    return await fetchAccountsApi({
      userAccounts,
      dispatch,
    });
  }
);

export const addSharedAccount = createAsyncThunk(
  "account/addSharedAccount",
  async ({ uid, accountId }) => {
    return await addSharedAccountApi({
      uid,
      accountId,
    });
  }
);

const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    setOpenAddAccountModal: (state, { payload }) => {
      state.openAddAccountModal = payload;
    },
    setOpenEditAccountModal: (state, { payload }) => {
      state.openEditAccountModal = payload;
    },
    setOpenShareAccountModal: (state, { payload }) => {
      state.openShareAccountModal = payload;
    },
    readAccounts: (state, { payload }) => {
      state.allAccounts = payload;
    },
    setSelectedAccount: (state, { payload }) => {
      state.selectedAccount = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addAccount.pending, (state) => {
        state.addAccountLoader = true;
      })
      .addCase(addAccount.fulfilled, (state) => {
        state.addAccountLoader = false;
      })
      .addCase(addAccount.rejected, (state) => {
        state.addAccountLoader = false;
      })
      .addCase(editAccount.pending, (state) => {
        state.editAccountLoader = true;
      })
      .addCase(editAccount.fulfilled, (state) => {
        state.editAccountLoader = false;
      })
      .addCase(editAccount.rejected, (state) => {
        state.editAccountLoader = false;
      })
      .addCase(addSharedAccount.pending, (state) => {
        state.shareAccountLoader = true;
      })
      .addCase(addSharedAccount.fulfilled, (state) => {
        state.shareAccountLoader = false;
      })
      .addCase(addSharedAccount.rejected, (state) => {
        state.shareAccountLoader = false;
      });
  },
});

export const {
  setOpenAddAccountModal,
  readAccounts,
  setSelectedAccount,
  setOpenEditAccountModal,
  setOpenShareAccountModal,
} = accountSlice.actions;

export default accountSlice.reducer;
