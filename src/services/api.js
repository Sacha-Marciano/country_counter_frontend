const API_BASE_URL = '/api';

// function to record visit
export const recordVisit = async (countryCode) => {
  const response = await fetch(`${API_BASE_URL}/visit/${countryCode}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to record visit');
  }

  return response.json();
};

// get statistics from backend
export const getStats = async () => {
  const response = await fetch(`${API_BASE_URL}/stats`);

  if (!response.ok) {
    throw new Error('Failed to fetch statistics');
  }

  return response.json();
};

// clear all the stats
export const clearStats = async () => {
  const response = await fetch(`${API_BASE_URL}/stats`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to clear statistics');
  }

  return response.json();
};
