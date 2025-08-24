import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface FormData {
  id: string;
  name: string;
  age: number;
  email: string;
  gender: string;
  country: string;
  acceptTerms: boolean;
  picture?: string | null;
  submittedAt: string;
  formType: 'uncontrolled' | 'hook-form';
}

interface FormState {
  submissions: FormData[];
}

const initialState: FormState = {
  submissions: [],
};

const formSlice = createSlice({
  name: 'forms',
  initialState,
  reducers: {
    addFormSubmission: (
      state,
      action: PayloadAction<Omit<FormData, 'id' | 'submittedAt'>>
    ) => {
      const newSubmission: FormData = {
        ...action.payload,
        id: crypto.randomUUID(),
        submittedAt: new Date().toISOString(),
      };
      state.submissions.push(newSubmission);
    },
    clearSubmissions: (state) => {
      state.submissions = [];
    },
    removeSubmission: (state, action: PayloadAction<string>) => {
      state.submissions = state.submissions.filter(
        (sub) => sub.id !== action.payload
      );
    },
  },
});

export const { addFormSubmission, clearSubmissions, removeSubmission } =
  formSlice.actions;
export default formSlice.reducer;
