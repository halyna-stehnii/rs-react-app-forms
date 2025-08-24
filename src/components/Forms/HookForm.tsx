import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { HookFormProps } from '../../types';
import { formValidationSchema } from '../../validation/schemas';
import { usePasswordStrength } from '../../hooks';
import CountryAutocomplete from '../CountryAutocomplete';
import './Form.css';

type FormData = z.infer<typeof formValidationSchema>;

function HookForm({ onSubmit }: HookFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
    watch,
    control,
  } = useForm<FormData>({
    resolver: zodResolver(formValidationSchema),
    mode: 'onChange',
    defaultValues: {
      acceptTerms: false,
    },
  });

  const selectedFile = watch('picture');
  const password = watch('password');

  const passwordStrength = usePasswordStrength(password || '');

  const onFormSubmit = async (data: FormData) => {
    try {
      let base64Picture = null;
      if (data.picture?.[0]) {
        const file = data.picture[0];
        base64Picture = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      }

      const fileData = {
        ...data,
        picture: base64Picture,
      };

      onSubmit(fileData);
      reset();
    } catch {
      // Handle submission error silently
    }
  };

  return (
    <div className="form-container">
      <h2>React Hook Form</h2>

      <form onSubmit={handleSubmit(onFormSubmit)} className="form">
        <div className="form-group">
          <label htmlFor="hook-name">Name:</label>
          <input
            type="text"
            id="hook-name"
            {...register('name')}
            placeholder="Enter your full name"
            className={errors.name ? 'error' : ''}
          />
          {errors.name && (
            <span className="error-message">{errors.name.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="hook-age">Age:</label>
          <input
            type="number"
            id="hook-age"
            {...register('age', { valueAsNumber: true })}
            placeholder="Enter your age"
            min="1"
            max="120"
            className={errors.age ? 'error' : ''}
          />
          {errors.age && (
            <span className="error-message">{errors.age.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="hook-password">Password:</label>
          <input
            type="password"
            id="hook-password"
            {...register('password')}
            placeholder="Enter your password"
            className={errors.password ? 'error' : ''}
          />
          {password && (
            <div className="password-strength">
              <div
                className={`password-strength-bar ${passwordStrength.class}`}
              ></div>
              <span
                className={`password-strength-label ${passwordStrength.class}`}
              >
                {passwordStrength.label}
              </span>
            </div>
          )}
          {errors.password && (
            <span className="error-message">{errors.password.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="hook-email">Email:</label>
          <input
            type="email"
            id="hook-email"
            {...register('email')}
            placeholder="Enter your email address"
            className={errors.email ? 'error' : ''}
          />
          {errors.email && (
            <span className="error-message">{errors.email.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="hook-confirm-password">Confirm Password:</label>
          <input
            type="password"
            id="hook-confirm-password"
            {...register('confirmPassword')}
            placeholder="Confirm your password"
            className={errors.confirmPassword ? 'error' : ''}
          />
          {errors.confirmPassword && (
            <span className="error-message">
              {errors.confirmPassword.message}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="hook-gender">Gender:</label>
          <select
            id="hook-gender"
            {...register('gender')}
            className={errors.gender ? 'error' : ''}
          >
            <option value="">Select your gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
          {errors.gender && (
            <span className="error-message">{errors.gender.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="hook-country">Country:</label>
          <Controller
            name="country"
            control={control}
            render={({ field }) => (
              <CountryAutocomplete
                value={field.value || ''}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={errors.country?.message}
                name="hook-country"
              />
            )}
          />
        </div>

        <div className="form-group">
          <label htmlFor="hook-picture">Profile Picture:</label>
          <input
            type="file"
            id="hook-picture"
            {...register('picture')}
            accept=".png,.jpg,.jpeg"
            className={errors.picture ? 'error' : ''}
          />
          <small className="file-hint">Max 5MB, PNG/JPEG only</small>
          {selectedFile?.[0] && (
            <span className="file-info">Selected: {selectedFile[0].name}</span>
          )}
          {errors.picture && (
            <span className="error-message">
              {String(errors.picture.message)}
            </span>
          )}
        </div>

        <div className="form-group full-width checkbox-group">
          <input
            type="checkbox"
            id="hook-terms"
            {...register('acceptTerms')}
            className={errors.acceptTerms ? 'error' : ''}
          />
          <label htmlFor="hook-terms">I accept the Terms and Conditions</label>
          {errors.acceptTerms && (
            <span className="error-message">{errors.acceptTerms.message}</span>
          )}
        </div>

        {!isValid && Object.keys(errors).length > 0 && (
          <div className="validation-status">
            <span className="validation-message">
              ⚠️ Please fix the errors above to submit the form
            </span>
          </div>
        )}

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting || !isValid}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}

export default HookForm;
