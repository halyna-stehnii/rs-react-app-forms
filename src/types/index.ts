export interface Country {
  code: string;
  name: string;
}

export interface FormSubmissionData {
  name: string;
  age: number;
  email: string;
  password: string;
  confirmPassword: string;
  gender: string;
  country: string;
  acceptTerms: boolean;
  picture?: string | null;
}

export interface StoredFormData {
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

export interface UncontrolledFormProps {
  onSubmit: (data: FormSubmissionData) => void;
}

export interface HookFormProps {
  onSubmit: (data: FormSubmissionData) => void;
}

export interface ModalProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
}
