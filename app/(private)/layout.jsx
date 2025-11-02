"use client";

import AddAccountModal from "@/components/addAccountModal";
import AppLayout from "../appLayout";
import { firebaseAuth } from "@/firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { readAllUsersData, readUser } from "app/redux/features/auth/authSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAccounts } from "app/redux/features/account/accountSlice";
import AddRecordModal from "@/components/addRecordModal";
import {
  fetchCategories,
  fetchRecords,
} from "app/redux/features/records/recordsSlice";
import AddCategoryModal from "@/components/addCategoryModal";
import AddSubcategoryModal from "@/components/addSubcategoryModal";
import EditAccountModal from "@/components/editAccountModal";
import EditRecordModal from "@/components/editRecordModal";
import ShareAccountModal from "@/components/shareAccountModal";

const PrivateLayout = ({ children }) => {
  const dispatch = useDispatch();
  const [user] = useAuthState(firebaseAuth);
  const { userData } = useSelector((state) => state.auth);
  console.log("userData", userData);

  useEffect(() => {
    if (user) {
      const { uid } = user;
      console.log("uid", uid);
      dispatch(readUser({ uid }));
      dispatch(readAllUsersData());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    if (userData) {
      const { uid } = userData;
      dispatch(fetchAccounts({ userAccounts: userData?.accounts }));
      dispatch(fetchRecords({ userAccounts: userData?.accounts }));
      dispatch(fetchCategories({ uid }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userData]);

  return (
    <AppLayout>
      {children}
      <AddAccountModal />
      <AddRecordModal />
      <AddCategoryModal />
      <AddSubcategoryModal />
      <EditAccountModal />
      <EditRecordModal />
      <ShareAccountModal />
    </AppLayout>
  );
};

export default PrivateLayout;
