import { useState } from 'react';

// Custom hook for password strength validation
export const usePasswordStrength = (password: string) => {
  const getPasswordStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/(?=.*[a-z])/.test(pwd)) score++;
    if (/(?=.*[A-Z])/.test(pwd)) score++;
    if (/(?=.*\d)/.test(pwd)) score++;
    if (/(?=.*[!@#$%^&*(),.?":{}|<>])/.test(pwd)) score++;

    if (score <= 2) return { score: 1, label: 'Weak', class: 'password-weak' };
    if (score <= 4)
      return { score: 2, label: 'Medium', class: 'password-medium' };
    return { score: 3, label: 'Strong', class: 'password-strong' };
  };

  return getPasswordStrength(password);
};

// Custom hook for file validation
export const useFileValidation = () => {
  const validateFile = (file: File): string | null => {
    const maxSize = 5 * 1024 * 1024;
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];

    if (file.size > maxSize) {
      return 'File size must be less than 5MB';
    }

    if (!allowedTypes.includes(file.type)) {
      return 'Only PNG and JPEG files are allowed';
    }

    return null;
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  };

  return { validateFile, convertToBase64 };
};

// Custom hook for form validation (uncontrolled forms)
export const useFormValidation = () => {
  const validateName = (name: string): string | null => {
    if (!/^[A-Z]/.test(name)) {
      return 'Name must start with an uppercase letter';
    }
    if (name.length < 2) {
      return 'Name must be at least 2 characters';
    }
    return null;
  };

  const validateAge = (age: number): string | null => {
    if (age < 1 || age > 120) {
      return 'Age must be between 1 and 120';
    }
    return null;
  };

  const validateEmail = (email: string): string | null => {
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return 'Please enter a valid email address';
    }
    return null;
  };

  const validatePassword = (password: string): string | null => {
    const hasLower = /(?=.*[a-z])/.test(password);
    const hasUpper = /(?=.*[A-Z])/.test(password);
    const hasNumber = /(?=.*\d)/.test(password);
    const hasSpecial = /(?=.*[!@#$%^&*(),.?":{}|<>])/.test(password);

    if (password.length < 8) {
      return 'Password must be at least 8 characters';
    }
    if (!hasLower) {
      return 'Password must contain at least one lowercase letter';
    }
    if (!hasUpper) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!hasNumber) {
      return 'Password must contain at least one number';
    }
    if (!hasSpecial) {
      return 'Password must contain at least one special character';
    }
    return null;
  };

  const validatePasswordMatch = (
    password: string,
    confirmPassword: string
  ): string | null => {
    if (password !== confirmPassword) {
      return 'Passwords do not match';
    }
    return null;
  };

  return {
    validateName,
    validateAge,
    validateEmail,
    validatePassword,
    validatePasswordMatch,
  };
};

// Custom hook for modal state management
export const useModal = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen((prev) => !prev);

  return {
    isOpen,
    open,
    close,
    toggle,
  };
};
