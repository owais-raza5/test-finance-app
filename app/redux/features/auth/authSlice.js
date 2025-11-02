"use client";

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  continueWithGoogleApi,
  createUserViaPassword,
  fetchAllUsers,
  fetchUserData,
  logoutUserApi,
  resetPasswordApi,
  signInUsingEmailAndPassword,
  userForgotPasswordApi,
} from "./authApi";

const initialState = {
  signupViaPasswordStatus: false,
  continueWithGoogleStatus: false,
  authProfile: null,
  authLoader: false,
  userForgotPasswordStatus: false,
  userData: null,
  allUsers: [],
};

export const signupViaPassword = createAsyncThunk(
  "auth/signup-via-password",
  async ({ displayName, email, password, router }) => {
    return await createUserViaPassword({
      displayName,
      email,
      password,
      router,
    });
  }
);

export const continueWithGoogle = createAsyncThunk(
  "auth/continue-via-google",
  async ({ router }) => {
    return await continueWithGoogleApi({ router });
  }
);

export const authSignInWithEmail = createAsyncThunk(
  "auth/signInUsingEmail",
  async ({ router, email, password }) => {
    const response = await signInUsingEmailAndPassword({
      router,
      email,
      password,
    });
    return response;
  }
);

export const readUser = createAsyncThunk(
  "auth/readUserData",
  async ({ uid }, { dispatch }) => {
    fetchUserData({ uid, dispatch });
  }
);

export const readAllUsersData = createAsyncThunk(
  "auth/readAllUserData",
  async (_, { dispatch }) => {
    fetchAllUsers({ dispatch });
  }
);

export const userForgotPassword = createAsyncThunk(
  "auth/user-forgot-password",
  async ({ email }) => {
    return await userForgotPasswordApi({
      email,
    });
  }
);

export const resetPassword = createAsyncThunk(
  "auth/reset-password",
  async ({ password, actionCode, router }) => {
    return await resetPasswordApi({
      password,
      actionCode,
      router,
    });
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async ({ router }) => {
    return await logoutUserApi({
      router,
    });
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    readUserDataSuccess: (state, { payload }) => {
      state.userData = payload.userData;
    },
    readAllUsers: (state, { payload }) => {
      state.allUsers = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupViaPassword.pending, (state) => {
        state.signupViaPasswordStatus = true;
      })
      .addCase(signupViaPassword.fulfilled, (state, { payload }) => {
        state.signupViaPasswordStatus = false;
        state.authProfile = { ...payload };
      })
      .addCase(signupViaPassword.rejected, (state) => {
        state.signupViaPasswordStatus = false;
      })

      .addCase(continueWithGoogle.pending, (state) => {
        state.continueWithGoogleStatus = true;
      })
      .addCase(continueWithGoogle.fulfilled, (state) => {
        state.continueWithGoogleStatus = false;
      })
      .addCase(continueWithGoogle.rejected, (state) => {
        state.continueWithGoogleStatus = false;
      })

      .addCase(userForgotPassword.pending, (state) => {
        state.userForgotPasswordStatus = true;
      })
      .addCase(userForgotPassword.fulfilled, (state) => {
        state.userForgotPasswordStatus = false;
      })
      .addCase(userForgotPassword.rejected, (state) => {
        state.userForgotPasswordStatus = false;
      })

      .addCase(resetPassword.pending, (state) => {
        state.resetPasswordStatus = true;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.resetPasswordStatus = false;
      })
      .addCase(resetPassword.rejected, (state) => {
        state.resetPasswordStatus = false;
      })

      .addCase(authSignInWithEmail.pending, (state) => {
        state.authLoader = true;
      })
      .addCase(authSignInWithEmail.fulfilled, (state, { payload }) => {
        state.authLoader = false;
        state.authProfile = { ...payload };
      })
      .addCase(authSignInWithEmail.rejected, (state) => {
        state.authLoader = false;
      });
  },
});

export const { readUserDataSuccess, readAllUsers } = authSlice.actions;

export default authSlice.reducer;
