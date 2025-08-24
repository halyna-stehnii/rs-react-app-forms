import { useRef, useState } from 'react';
import type { UncontrolledFormProps, FormSubmissionData } from './types';
import CountryAutocomplete from './components/CountryAutocomplete';
import './components/Forms/Form.css';

function UncontrolledForm({ onSubmit }: UncontrolledFormProps) {
  const nameRef = useRef<HTMLInputElement>(null);
  const ageRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);
  const acceptTermsRef = useRef<HTMLInputElement>(null);
  const pictureRef = useRef<HTMLInputElement>(null);
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const validateForm = (): string | null => {
    const name = nameRef.current?.value || '';
    const age = parseInt(ageRef.current?.value || '0');
    const email = emailRef.current?.value || '';
    const password = passwordRef.current?.value || '';
    const confirmPassword = confirmPasswordRef.current?.value || '';
    const file = pictureRef.current?.files?.[0];

    // Validate name starts with uppercase
    if (!/^[A-Z]/.test(name)) {
      return 'Name must start with an uppercase letter';
    }

    // Validate age
    if (age < 1 || age > 120) {
      return 'Age must be between 1 and 120';
    }

    // Validate email format
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return 'Please enter a valid email address';
    }

    // Validate password strength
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

    // Validate passwords match
    if (password !== confirmPassword) {
      return 'Passwords do not match';
    }

    // Validate gender selection
    if (!selectedGender) {
      return 'Please select your gender';
    }

    // Validate country selection
    if (!selectedCountry) {
      return 'Please select your country';
    }

    // Validate file if uploaded
    if (file) {
      const maxSize = 5 * 1024 * 1024;
      const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];

      if (file.size > maxSize) {
        return 'File size must be less than 5MB';
      }
      if (!allowedTypes.includes(file.type)) {
        return 'File must be PNG or JPEG format';
      }
    }

    // Validate terms acceptance
    if (!acceptTermsRef.current?.checked) {
      return 'You must accept the Terms and Conditions';
    }

    return null;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setValidationError(validationError);
      return;
    }

    setValidationError(null);

    let base64Picture = null;
    const file = pictureRef.current?.files?.[0];
    if (file) {
      base64Picture = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    }

    const formData: FormSubmissionData = {
      name: nameRef.current?.value || '',
      age: parseInt(ageRef.current?.value || '0'),
      email: emailRef.current?.value || '',
      password: passwordRef.current?.value || '',
      confirmPassword: confirmPasswordRef.current?.value || '',
      gender: selectedGender,
      country: selectedCountry,
      acceptTerms: acceptTermsRef.current?.checked || false,
      picture: base64Picture,
    };

    onSubmit(formData);

    if (nameRef.current) nameRef.current.value = '';
    if (ageRef.current) ageRef.current.value = '';
    if (emailRef.current) emailRef.current.value = '';
    if (passwordRef.current) passwordRef.current.value = '';
    if (confirmPasswordRef.current) confirmPasswordRef.current.value = '';
    setSelectedGender('');
    setSelectedCountry('');
    if (acceptTermsRef.current) acceptTermsRef.current.checked = false;
    if (pictureRef.current) pictureRef.current.value = '';
  };

  return (
    <div className="form-container">
      <h2>Uncontrolled Form</h2>
      <p className="form-description">
        Using useRef hooks and direct DOM access
      </p>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="uncontrolled-name">Name:</label>
          <input
            type="text"
            id="uncontrolled-name"
            name="name"
            ref={nameRef}
            placeholder="Enter your full name"
            pattern="^[A-Z].*"
            title="Name must start with an uppercase letter"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="uncontrolled-age">Age:</label>
          <input
            type="number"
            id="uncontrolled-age"
            name="age"
            ref={ageRef}
            placeholder="Enter your age"
            min="1"
            max="120"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="uncontrolled-password">Password:</label>
          <input
            type="password"
            id="uncontrolled-password"
            name="password"
            ref={passwordRef}
            placeholder="Enter your password"
            minLength={8}
            pattern='^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|&lt;&gt;]).{8,}$'
            title="Password must contain: 8+ characters, 1 uppercase, 1 lowercase, 1 number, 1 special character"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="uncontrolled-email">Email:</label>
          <input
            type="email"
            id="uncontrolled-email"
            name="email"
            ref={emailRef}
            placeholder="Enter your email address"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="uncontrolled-confirm-password">
            Confirm Password:
          </label>
          <input
            type="password"
            id="uncontrolled-confirm-password"
            name="confirmPassword"
            ref={confirmPasswordRef}
            placeholder="Confirm your password"
            minLength={8}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="uncontrolled-gender">Gender:</label>
          <select
            id="uncontrolled-gender"
            name="gender"
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            required
          >
            <option value="">Select your gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="uncontrolled-country">Country:</label>
          <CountryAutocomplete
            value={selectedCountry}
            onChange={setSelectedCountry}
            name="uncontrolled-country"
          />
        </div>

        <div className="form-group">
          <label htmlFor="uncontrolled-picture">Profile Picture:</label>
          <input
            type="file"
            id="uncontrolled-picture"
            name="picture"
            ref={pictureRef}
            accept=".png,.jpg,.jpeg"
          />
          <small className="file-hint">Max 5MB, PNG/JPEG only</small>
        </div>

        <div className="form-group full-width checkbox-group">
          <input
            type="checkbox"
            id="uncontrolled-terms"
            name="acceptTerms"
            ref={acceptTermsRef}
            required
          />
          <label htmlFor="uncontrolled-terms">
            I accept the Terms and Conditions
          </label>
        </div>

        {validationError && (
          <div className="validation-status">
            <span className="validation-message">⚠️ {validationError}</span>
          </div>
        )}

        <button type="submit" className="submit-button">
          Submit Uncontrolled Form
        </button>
      </form>
    </div>
  );
}

export default UncontrolledForm;
