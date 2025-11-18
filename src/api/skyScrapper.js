const BASE_URL = 'https://sky-scrapper.p.rapidapi.com/api/v1/flights';
const RAPIDAPI_KEY = '283e04510bmsh9091d9f57798f6bp142570jsnd58a62b76641'; 
const RAPIDAPI_HOST = 'sky-scrapper.p.rapidapi.com';

/**
 * @param {Object} params
 * @param {string} params.origin 
 * @param {string} params.destination
 * @param {string} params.departDate 
 */
export async function searchFlights({ origin, destination, departDate }) {
  if (!origin || !destination || !departDate) {
    throw new Error('Please provide origin, destination, and departDate');
  }

  const url = `${BASE_URL}/searchFlights?origin=${origin}&destination=${destination}&date=${departDate}`;
  console.log('🔍 Fetching flights from:', url);

  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': RAPIDAPI_KEY,
      'X-RapidAPI-Host': 'sky-scrapper.p.rapidapi.com',
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }

  const data = await res.json();
  console.log('✈️ Flight data received:', data);
  return data;
}

/**

 * @param {Object} params
 * @param {string} params.sessionId - Session ID returned from searchFlights()
 * @param {string} params.legs - Legs value (flight identifier) from searchFlights()
 */
export async function getFlightDetails({ sessionId, legs }) {
  if (!sessionId || !legs) {
    throw new Error('Missing sessionId or legs from flight search results');
  }

  const url = `${BASE_URL}/getFlightDetails?sessionId=${sessionId}&legs=${legs}`;
  console.log('📄 Fetching flight details from:', url);

  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': RAPIDAPI_KEY,
      'X-RapidAPI-Host': 'sky-scrapper.p.rapidapi.com',
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }

  const data = await res.json();
  console.log('📘 Flight details received:', data);
  return data;
}
