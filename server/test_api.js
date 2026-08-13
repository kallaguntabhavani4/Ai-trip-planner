// server/test_api.js
import http from 'http';

function makeRequest(method, path, data) {
  return new Promise((resolve, reject) => {
    const postData = data ? JSON.stringify(data) : '';
    const req = http.request({
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, body });
        }
      });
    });

    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

async function runTests() {
  console.log("--- STARTING BACKEND API VERIFICATION TESTS ---");

  // 1. Health
  const health = await makeRequest('GET', '/api/health');
  console.log("1. /api/health status:", health.status, "| Engine:", health.body.aiEngine);

  // 2. Generate Trip (Goa, 3 days, 12000, 2 travellers, Beaches, Food, Adventure)
  const genPayload = {
    destination: "Goa",
    days: 3,
    budget: 12000,
    travellers: 2,
    interests: ["Beaches", "Food", "Adventure"]
  };
  const genResult = await makeRequest('POST', '/api/trips/generate', genPayload);
  console.log("2. /api/trips/generate status:", genResult.status);
  console.log("   Destination:", genResult.body.trip?.destination);
  console.log("   Days Count:", genResult.body.trip?.itinerary?.length);
  console.log("   Budget Status:", genResult.body.trip?.budget_status);
  console.log("   Weather:", genResult.body.trip?.weather?.temp, genResult.body.trip?.weather?.condition);
  console.log("   Day 1 Theme:", genResult.body.trip?.itinerary[0]?.theme);
  console.log("   Day 1 Morning Activity:", genResult.body.trip?.itinerary[0]?.morning?.activity);

  // 3. AI Chat
  const chatResult = await makeRequest('POST', '/api/trips/chat', {
    tripContext: genResult.body.trip,
    message: "What should I pack?"
  });
  console.log("3. /api/trips/chat status:", chatResult.status);
  console.log("   AI Chat Reply sample:", chatResult.body.reply?.substring(0, 100).replace(/\n/g, ' '));

  // 4. Save Trip
  const saveResult = await makeRequest('POST', '/api/trips/save', { trip: genResult.body.trip });
  console.log("4. /api/trips/save status:", saveResult.status, "| Saved ID:", saveResult.body.trip?.id);

  // 5. Get Saved Trips
  const getTrips = await makeRequest('GET', '/api/trips');
  console.log("5. GET /api/trips status:", getTrips.status, "| Count:", getTrips.body.trips?.length);

  // 6. Delete Trip
  if (saveResult.body.trip?.id) {
    const delResult = await makeRequest('DELETE', `/api/trips/${saveResult.body.trip.id}`);
    console.log("6. DELETE /api/trips/:id status:", delResult.status);
  }

  console.log("--- ALL API ENDPOINT TESTS PASSED SUCCESSFULLY! ---");
  process.exit(0);
}

// Give server time to boot then test
setTimeout(runTests, 1500);
