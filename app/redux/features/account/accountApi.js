"use client";

import { firebaseDb } from "@/firebase";
import { notification } from "antd";
import {
  arrayUnion,
  collection,
  doc,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import {
  readAccounts,
  setOpenAddAccountModal,
  setOpenEditAccountModal,
} from "./accountSlice";

export const addAccountApi = async ({
  accountId,
  accountName,
  labelColor,
  accountType,
  amount,
  currency,
  exclude,
  uid,
  dispatch,
}) => {
  try {
    await updateDoc(doc(firebaseDb, "users", uid), {
      accounts: arrayUnion(accountId),
    });
    await setDoc(doc(firebaseDb, "accounts", accountId), {
      accountId,
      accountName,
      labelColor,
      accountType,
      amount,
      currency,
      exclude,
      uid,
    });
    notification.success({
      message: "Account added successfully",
    });
    dispatch(setOpenAddAccountModal(false));
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export const editAccountApi = async ({
  accountId,
  accountName,
  labelColor,
  accountType,
  amount,
  currency,
  exclude,
  dispatch,
}) => {
  try {
    await updateDoc(doc(firebaseDb, "accounts", accountId), {
      accountId,
      accountName,
      labelColor,
      accountType,
      amount,
      exclude,
      currency,
    });
    notification.success({
      message: "Account edited successfully",
    });
    dispatch(setOpenEditAccountModal(false));
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export async function fetchAccountsApi({ userAccounts, dispatch }) {
  try {
    const q = query(collection(firebaseDb, "accounts"));
    onSnapshot(q, (querySnapshot) => {
      const allAccounts = [];
      querySnapshot.forEach((doc) => {
        if (userAccounts?.includes(doc.data().accountId)) {
          allAccounts.push({ ...doc.data() });
        }
      });
      dispatch(readAccounts(allAccounts));
    });
  } catch (error) {
    console.log(error);
  }
}

export async function addSharedAccountApi({ uid, accountId }) {
  try {
    await updateDoc(doc(firebaseDb, "users", uid), {
      accounts: arrayUnion(accountId),
    });
    notification.success({
      message: "User successfully added in account",
    });
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
}
