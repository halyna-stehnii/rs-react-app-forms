import { z } from 'zod';

export const formValidationSchema = z
  .object({
    name: z
      .string()
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name must be less than 50 characters')
      .regex(/^[A-Z]/, 'Name must start with an uppercase letter'),
    age: z
      .number()
      .min(1, 'Age must be at least 1')
      .max(120, 'Age must be less than 120'),
    email: z
      .string()
      .email('Invalid email address')
      .min(1, 'Email is required'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(
        /(?=.*[a-z])/,
        'Password must contain at least one lowercase letter'
      )
      .regex(
        /(?=.*[A-Z])/,
        'Password must contain at least one uppercase letter'
      )
      .regex(/(?=.*\d)/, 'Password must contain at least one number')
      .regex(
        /(?=.*[!@#$%^&*(),.?":{}|<>])/,
        'Password must contain at least one special character'
      ),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    gender: z.string().min(1, 'Please select your gender'),
    country: z.string().min(1, 'Please select your country'),
    acceptTerms: z
      .boolean()
      .refine(
        (val) => val === true,
        'You must accept the Terms and Conditions'
      ),
    picture: z
      .any()
      .optional()
      .refine((files) => {
        if (!files || files.length === 0) return true; // Optional field
        const file = files[0];
        return file.size <= 5 * 1024 * 1024; // 5MB limit
      }, 'File size must be less than 5MB')
      .refine((files) => {
        if (!files || files.length === 0) return true; // Optional field
        const file = files[0];
        return ['image/png', 'image/jpeg', 'image/jpg'].includes(file.type);
      }, 'Only PNG and JPEG files are allowed'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type FormValidationData = z.infer<typeof formValidationSchema>;
