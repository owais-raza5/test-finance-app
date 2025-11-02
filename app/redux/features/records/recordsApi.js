"use client";

import { firebaseDb, firebaseStorage } from "@/firebase";
import { message, notification } from "antd";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import {
  addRecord,
  editRecord,
  readCategories,
  readRecords,
  setOpenAddCategoryModal,
  setOpenAddRecordModal,
  setOpenAddSubcategoryModal,
  setOpenEditRecordModal,
} from "./recordsSlice";
import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";

export const addRecordApi = async ({
  recordData,
  recordId,
  uid,
  // images,
  dispatch,
}) => {
  try {
    await setDoc(
      doc(firebaseDb, "records", recordId),
      {
        ...recordData,
        recordId,
        uid,
        // images,
      },
      { merge: true }
    );
    notification.success({
      message: "Record added successfully",
    });
    dispatch(setOpenAddRecordModal(false));
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export const editRecordApi = async ({
  recordData,
  recordId,
  // images,
  dispatch,
}) => {
  try {
    await setDoc(
      doc(firebaseDb, "records", recordId),
      {
        ...recordData,
        // images,
      },
      { merge: true }
    );
    notification.success({
      message: "Record edited successfully",
    });
    dispatch(setOpenEditRecordModal(false));
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export const deleteRecordApi = async ({ recordId }) => {
  try {
    await deleteDoc(doc(firebaseDb, "records", recordId));
    notification.success({
      message: "Record deleted successfully",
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

export const addCategoryApi = async ({ categories, uid, dispatch }) => {
  try {
    await setDoc(
      doc(firebaseDb, "categories", uid),
      {
        categories: categories,
      },
      { merge: true }
    );
    notification.success({
      message: "Category added successfully",
    });
    dispatch(setOpenAddCategoryModal(false));
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export const addSubcategoryApi = async ({ categories, uid, dispatch }) => {
  try {
    await setDoc(
      doc(firebaseDb, "categories", uid),
      {
        categories: categories,
      },
      { merge: true }
    );
    notification.success({
      message: "Subcategory added successfully",
    });
    dispatch(setOpenAddSubcategoryModal(false));
  } catch (error) {
    console.error(error);
    const { code } = error;
    notification.error({
      message: "Error",
      description: code || "Something went wrong...",
    });
  }
};

export async function fetchRecordsApi({ userAccounts, dispatch }) {
  try {
    const q = query(collection(firebaseDb, "records"));
    onSnapshot(q, (querySnapshot) => {
      const allRecords = [];
      querySnapshot.forEach((doc) => {
        if (userAccounts?.includes(doc.data().accountId)) {
          allRecords.push({ ...doc.data() });
        }
      });
      dispatch(readRecords(allRecords));
    });
  } catch (error) {
    console.log(error);
  }
}

export async function fetchCategoriesApi({ uid, dispatch }) {
  try {
    onSnapshot(doc(firebaseDb, "categories", uid), (doc) => {
      dispatch(readCategories([...doc.data().categories]));
    });
  } catch (error) {
    console.log(error);
  }
}

export async function addFilesInFireStore({
  // fileList,
  // setFileList,
  recordData,
  recordId,
  dispatch,
  type,
  uid,
}) {
  try {
    // const uploadFiles = [];
    // const fileListWithFileObject = fileList.filter((file) =>
    //   Object.prototype.hasOwnProperty.call(file, "originFileObj")
    // );
    // const fileListWithoutFileObject = fileList.filter(
    //   (file) => !Object.prototype.hasOwnProperty.call(file, "originFileObj")
    // );

    // await Promise.all(
    //   fileListWithFileObject.map(
    //     (file) =>
    //       new Promise((resolve, reject) => {
    //         console.log("file", file);
    //         const imagesRef = ref(firebaseStorage, `${uid}-${file.name}`);

    //         // Set initial status to "uploading"
    //         setFileList((prevFileList) =>
    //           prevFileList.map((f) =>
    //             f.name === file.name
    //               ? { ...f, status: "uploading", percent: 2 }
    //               : f
    //           )
    //         );

    //         try {
    //           const uploadTask = uploadBytesResumable(
    //             imagesRef,
    //             file.originFileObj
    //           );

    //           uploadTask.on(
    //             "state_changed",
    //             (snapshot) => {
    //               // Get progress percentage
    //               const percent =
    //                 (snapshot.bytesTransferred / snapshot.totalBytes) * 100;

    //               // Update status and progress
    //               setFileList((prevFileList) =>
    //                 prevFileList.map((f) =>
    //                   f.name === file.name
    //                     ? {
    //                         ...f,
    //                         status: "uploading",
    //                         percent: Math.floor(percent),
    //                       }
    //                     : f
    //                 )
    //               );
    //             },
    //             (error) => {
    //               // Handle upload error
    //               setFileList((prevFileList) =>
    //                 prevFileList.map((f) =>
    //                   f.name === file.name
    //                     ? { ...f, status: "error", percent: 0 }
    //                     : f
    //                 )
    //               );
    //               message.error(
    //                 `Error uploading ${file.name}: ${error.message}`,
    //                 2
    //               );
    //               reject(error); // Reject the promise on error
    //             },
    //             async () => {
    //               // Handle successful upload
    //               const downloadUrl = await getDownloadURL(
    //                 uploadTask.snapshot.ref
    //               );

    //               if (downloadUrl) {
    //                 uploadFiles.push(downloadUrl);

    //                 setFileList((prevFileList) =>
    //                   prevFileList.map((f) =>
    //                     f.name === file.name
    //                       ? {
    //                           ...f,
    //                           status: "done",
    //                           percent: 100,
    //                           url: downloadUrl,
    //                         }
    //                       : f
    //                   )
    //                 );

    //                 message.success(`${file.name} uploaded successfully`);
    //                 resolve(); // Resolve the promise on successful upload
    //               }
    //             }
    //           );
    //         } catch (e) {
    //           setFileList((prevFileList) =>
    //             prevFileList.map((f) =>
    //               f.name === file.name
    //                 ? { ...f, status: "error", percent: 0 }
    //                 : f
    //             )
    //           );
    //           message.error(`Error uploading ${file.name}: ${e.message}`, 2);
    //           reject(e); // Reject the promise on catch
    //         }
    //       })
    //   )
    // );
    // if (uploadFiles.every((url) => url)) {
      // console.log("uploadFiles", uploadFiles);
      if (type === "edit") {
        await dispatch(
          editRecord({
            recordData,
            recordId,
            // images: [...fileListWithoutFileObject, ...uploadFiles],
          })
        );
      } else {
        await dispatch(
          addRecord({
            recordData,
            recordId,
            uid,
            // images: [...fileListWithoutFileObject, ...uploadFiles],
          })
        );
      }
    // } else {
    //   console.error("Not all images were uploaded successfully.");
    //   message.error("Not all images were uploaded successfully.");
    // }
  } catch (error) {
    console.error(error);
    message.error(`Error uploading images: ${error.message}`, 2);
  }
}
