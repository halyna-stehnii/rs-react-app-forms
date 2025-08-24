import { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import type { Country } from '../types';

interface CountryAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  placeholder?: string;
  name?: string;
}

function CountryAutocomplete({
  value,
  onChange,
  onBlur,
  error,
  placeholder = 'Search and select a country...',
  name = 'country',
}: CountryAutocompleteProps) {
  const countries = useSelector(
    (state: RootState) => state.countries.countries
  );
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);
    setIsOpen(true);

    const exactMatch = countries.find(
      (country) => country.name.toLowerCase() === newValue.toLowerCase()
    );
    if (exactMatch) {
      onChange(exactMatch.name);
    } else {
      onChange(newValue);
    }
  };

  const handleCountrySelect = (country: Country) => {
    setSearchTerm(country.name);
    onChange(country.name);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleFocus = () => {
    setIsOpen(true);
  };

  const handleBlur = (e: React.FocusEvent) => {
    if (dropdownRef.current?.contains(e.relatedTarget as Node)) {
      return;
    }

    setIsOpen(false);
    onBlur?.();

    const matchingCountry = countries.find(
      (country) => country.name.toLowerCase() === searchTerm.toLowerCase()
    );
    if (!matchingCountry && searchTerm) {
      setSearchTerm(searchTerm);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  useEffect(() => {
    setSearchTerm(value);
  }, [value]);

  return (
    <div className="autocomplete-container">
      <input
        ref={inputRef}
        type="text"
        name={name}
        value={searchTerm}
        onChange={handleInputChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={`autocomplete-input ${error ? 'error' : ''}`}
        autoComplete="off"
      />

      {isOpen && filteredCountries.length > 0 && (
        <div ref={dropdownRef} className="autocomplete-dropdown">
          {filteredCountries.slice(0, 10).map((country) => (
            <div
              key={country.code}
              className="autocomplete-option"
              onMouseDown={(e) => {
                e.preventDefault();
                handleCountrySelect(country);
              }}
            >
              <span className="country-name">{country.name}</span>
              <span className="country-code">({country.code})</span>
            </div>
          ))}
          {filteredCountries.length > 10 && (
            <div className="autocomplete-info">
              +{filteredCountries.length - 10} more countries...
            </div>
          )}
        </div>
      )}

      {error && <div className="field-error">{error}</div>}
    </div>
  );
}

export default CountryAutocomplete;
