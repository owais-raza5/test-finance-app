"use client";

import { firebaseAuth, firebaseDb, googleAuthProvider } from "@/firebase";
import { notification } from "antd";
import {
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  getAdditionalUserInfo,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  verifyPasswordResetCode,
} from "firebase/auth";
import { collection, doc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";

import { readAllUsers, readUserDataSuccess } from "./authSlice";
import { RECORD_CATEGORIES } from "@/utils/constants";

const addUserData = async ({
  displayName,
  email,
  date,
  uid,
  providerId,
  user,
  router,
}) => {
  try {
    await setDoc(doc(firebaseDb, "users", uid), {
      displayName,
      email,
      date,
      uid,
      providerId,
      status: "active",
      accounts: [],
    });
    await setDoc(doc(firebaseDb, "categories", uid), {
      categories: [...RECORD_CATEGORIES],
      uid,
    });
    await startSession({ user, router });
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export const createUserViaPassword = async ({
  displayName,
  email,
  password,
  router,
}) => {
  try {
    const credential = await createUserWithEmailAndPassword(
      firebaseAuth,
      email,
      password
    );
    const { user } = credential;
    const { uid } = user;
    const { providerId } = getAdditionalUserInfo(credential);

    await addUserData({
      displayName,
      email,
      date: serverTimestamp(),
      uid,
      providerId,
      user,
      router,
    });
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export const continueWithGoogleApi = async ({ router }) => {
  await signInWithPopup(firebaseAuth, googleAuthProvider)
    .then(async (result) => {
      console.log("result -->", result);
      const { user, providerId } = result;
      const { uid, displayName, email } = user;
      const { isNewUser } = getAdditionalUserInfo(result);
      (await isNewUser)
        ? await addUserData({
            displayName,
            email,
            date: serverTimestamp(),
            uid,
            providerId,
            user,
            router,
          })
        : startSession({ user, router });
      return user;
    })
    .catch((error) => {
      console.error(error);
      const { code } = error;
      let errorMessage = code;

      if (errorMessage === "auth/popup-closed-by-user") {
        errorMessage = "User has cancelled the authentication request";
      }
      notification.error({
        message: "Error",
        description: errorMessage || "Something went wrong...",
      });
    });
};

export async function signInUsingEmailAndPassword({ router, email, password }) {
  const result = await signInWithEmailAndPassword(firebaseAuth, email, password)
    .then(async (userCredential) => {
      // Signed in
      const user = userCredential.user;
      await startSession({ user, router });
      return user;
    })
    .catch((error) => {
      console.log("error message", error);
      // Handle Errors here.
      const { code } = error;
      let errorMessage = code;

      if (errorMessage === "auth/user-not-found") {
        errorMessage = "User not found";
      } else if (errorMessage === "auth/wrong-password") {
        errorMessage = "Wrong Password";
      }
      notification.warning({
        message: "Error",
        description: errorMessage,
      });
    });
  return result;
}

const startSession = async ({ user, router, type }) => {
  console.log("Test");
  const idTokenResult = await user.getIdTokenResult();
  await fetch("/api/log-in", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${idTokenResult.token}`,
    },
  });
  router.push("/dashboard");
};

export async function fetchUserData({ uid, dispatch }) {
  try {
    onSnapshot(doc(firebaseDb, "users", uid), (doc) => {
      dispatch(readUserDataSuccess({ userData: { ...doc.data() } }));
    });
  } catch (error) {
    console.log(error);
  }
}

export const userForgotPasswordApi = async ({ email }) => {
  sendPasswordResetEmail(firebaseAuth, email)
    .then(() => {
      console.log("Email sent successfully");
      notification.success({
        message: "Email sent successfully",
      });
    })
    .catch((error) => {
      console.error(error);
      const { code } = error;
      notification.error({
        message: "Error",
        description: code || "Something went wrong...",
      });
    });
};

export const resetPasswordApi = async ({ password, actionCode, router }) => {
  try {
    verifyPasswordResetCode(firebaseAuth, actionCode)
      .then(() => {
        confirmPasswordReset(firebaseAuth, actionCode, password)
          .then(() => {
            console.log("Password reset succesfully");
            notification.success({
              message: "Email reset successfully!",
            });
            router.push("/login");
          })
          .catch((error) => {
            console.error(error);
            const { code } = error;
            notification.error({
              message: "Error",
              description: code || "Something went wrong...",
            });
          });
      })
      .catch((error) => {
        console.error(error);
        const { code } = error;
        notification.error({
          message: "Error",
          description: code || "Something went wrong...",
        });
      });
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export const logoutUserApi = ({ router }) => {
  try {
    signOut(firebaseAuth);
    fetch("/api/logout", {
      method: "GET",
    }).then(() => {
      router.push("/login", undefined, { shallow: true });
    });
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export async function fetchAllUsers({ dispatch }) {
  try {
    onSnapshot(collection(firebaseDb, "users"), (querySnapshot) => {
      const allUsers = [];
      querySnapshot.forEach((doc) => {
        allUsers.push({ ...doc.data() });
      });
      dispatch(readAllUsers(allUsers));
    });
  } catch (error) {
    console.log(error);
  }
}
