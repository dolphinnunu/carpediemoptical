const https = require('https');

const projectId = 'ht8911nz';
const token = 'sk4yqvgE7rMzgT5CvRCsBv3QeRP4NvDshQjV3DMVbcUJx3IqzkwN32iRaKhZjhmXXpwZ5u5BQMxsgzzgyI22zgq966YTUuORXyzoF85LWKt3bXbjLc0qi5wYONdEvAJcpOdITlv63ejueOZyLVlYz4np0J9Z3GZK6wONxDHyG22afnQBS2BK';

function apiRequest(method, path, body) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: `${projectId}.api.sanity.io`,
      path: `/v2024-01-01/projects/${projectId}${path}`,
      method,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        console.log(`${method} ${path} → ${res.statusCode}`);
        if (data) console.log(data);
        resolve({ status: res.statusCode, data });
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function main() {
  // Check current CORS origins
  console.log('--- Current CORS origins ---');
  await apiRequest('GET', '/cors');

  // Try adding CORS origins
  const origins = ['http://localhost:3000', 'http://localhost:3005'];
  for (const origin of origins) {
    console.log(`\n--- Adding ${origin} ---`);
    await apiRequest('POST', '/cors', { origin, allowCredentials: true });
  }

  // Verify
  console.log('\n--- Updated CORS origins ---');
  await apiRequest('GET', '/cors');
}

main().catch(console.error);
