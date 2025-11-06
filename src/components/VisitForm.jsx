import { useState } from 'react';

function VisitForm({ onSubmit }) {
  const [countryCode, setCountryCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = countryCode.trim().toLowerCase();

    // check if valid
    if (code.length === 2) {
      onSubmit(code);
      setCountryCode(''); // reset input
    } else {
      alert('Please enter a valid 2-letter country code');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="visit-form">
      <input
        type="text"
        placeholder="Country code (e.g., US, RU, IT)"
        value={countryCode}
        onChange={(e) => setCountryCode(e.target.value)}
        maxLength={2}
        required
      />
      <button type="submit" className="btn btn-primary">
        Record Visit
      </button>
    </form>
  );
}

export default VisitForm;
