"use client";

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addCategoryApi,
  addFilesInFireStore,
  addRecordApi,
  addSubcategoryApi,
  deleteRecordApi,
  editRecordApi,
  fetchCategoriesApi,
  fetchRecordsApi,
} from "./recordsApi";

const initialState = {
  openAddRecordModal: false,
  openEditRecordModal: false,
  openAddCategoryModal: false,
  openAddSubcategoryModal: false,
  addRecordLoader: false,
  editRecordLoader: false,
  addCategoryLoader: false,
  addSubcategoryLoader: false,
  allRecords: [],
  userCategories: [],
  selectedRecord: null,
};

export const addRecord = createAsyncThunk(
  "records/addRecord",
  async ({
    recordData,
    recordId,
    uid,
    // images
  }, { dispatch }) => {
    return await addRecordApi({
      recordData,
      recordId,
      uid,
      // images,
      dispatch,
    });
  }
);

export const addFilesinfireStoreSlice = createAsyncThunk(
  "records/upload",
  async (
    {
      // fileList,
      // setFileList,
      recordData,
      recordId,
      uid,
      type
    },
    { dispatch }
  ) => {
    await addFilesInFireStore({
      // fileList,
      // setFileList,
      recordData,
      recordId,
      dispatch,
      type,
      uid,
    });
  }
);

export const editRecord = createAsyncThunk(
  "records/editRecord",
  async ({
    recordData,
    recordId,
    // images
  }, { dispatch }) => {
    return await editRecordApi({
      recordData,
      recordId,
      // images,
      dispatch,
    });
  }
);

export const deleteRecord = createAsyncThunk(
  "records/deleteRecord",
  async ({ recordId }) => {
    return await deleteRecordApi({
      recordId,
    });
  }
);

export const addCategory = createAsyncThunk(
  "records/addCategory",
  async ({ categories, uid }, { dispatch }) => {
    return await addCategoryApi({
      categories,
      uid,
      dispatch,
    });
  }
);

export const addSubcategory = createAsyncThunk(
  "records/addSubcategory",
  async ({ categories, uid }, { dispatch }) => {
    return await addSubcategoryApi({
      categories,
      uid,
      dispatch,
    });
  }
);

export const fetchRecords = createAsyncThunk(
  "records/fetchRecords",
  async ({ userAccounts }, { dispatch }) => {
    return await fetchRecordsApi({
      userAccounts,
      dispatch,
    });
  }
);

export const fetchCategories = createAsyncThunk(
  "records/fetchCategories",
  async ({ uid }, { dispatch }) => {
    return await fetchCategoriesApi({
      uid,
      dispatch,
    });
  }
);

const recordsSlice = createSlice({
  name: "records",
  initialState,
  reducers: {
    setOpenAddRecordModal: (state, { payload }) => {
      state.openAddRecordModal = payload;
    },
    setOpenEditRecordModal: (state, { payload }) => {
      state.openEditRecordModal = payload;
    },
    setOpenAddCategoryModal: (state, { payload }) => {
      state.openAddCategoryModal = payload;
    },
    setOpenAddSubcategoryModal: (state, { payload }) => {
      state.openAddSubcategoryModal = payload;
    },
    readRecords: (state, { payload }) => {
      state.allRecords = payload;
    },
    readCategories: (state, { payload }) => {
      state.userCategories = payload;
    },
    setSelectedRecord: (state, { payload }) => {
      state.selectedRecord = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addFilesinfireStoreSlice.pending, (state) => {
        state.addRecordLoader = true;
      })
      .addCase(addFilesinfireStoreSlice.fulfilled, (state) => {
        state.addRecordLoader = false;
      })
      .addCase(addFilesinfireStoreSlice.rejected, (state) => {
        state.addRecordLoader = false;
      })
      .addCase(addRecord.pending, (state) => {
        state.addRecordLoader = true;
      })
      .addCase(addRecord.fulfilled, (state) => {
        state.addRecordLoader = false;
      })
      .addCase(addRecord.rejected, (state) => {
        state.addRecordLoader = false;
      })
      .addCase(addCategory.pending, (state) => {
        state.addCategoryLoader = true;
      })
      .addCase(addCategory.fulfilled, (state) => {
        state.addCategoryLoader = false;
      })
      .addCase(addCategory.rejected, (state) => {
        state.addCategoryLoader = false;
      })
      .addCase(addSubcategory.pending, (state) => {
        state.addSubcategoryLoader = true;
      })
      .addCase(addSubcategory.fulfilled, (state) => {
        state.addSubcategoryLoader = false;
      })
      .addCase(addSubcategory.rejected, (state) => {
        state.addSubcategoryLoader = false;
      })
      .addCase(editRecord.pending, (state) => {
        state.editRecordLoader = true;
      })
      .addCase(editRecord.fulfilled, (state) => {
        state.editRecordLoader = false;
      })
      .addCase(editRecord.rejected, (state) => {
        state.editRecordLoader = false;
      });
  },
});

export const {
  setOpenAddRecordModal,
  readRecords,
  readCategories,
  setOpenAddCategoryModal,
  setOpenAddSubcategoryModal,
  setOpenEditRecordModal,
  setSelectedRecord,
} = recordsSlice.actions;

export default recordsSlice.reducer;
