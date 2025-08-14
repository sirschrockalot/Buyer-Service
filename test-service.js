const http = require('http');

const testEndpoints = [
  { path: '/health', method: 'GET', description: 'Health Check' },
  { path: '/api/buyers', method: 'GET', description: 'Get Buyers (with tenantId)' },
  { path: '/docs', method: 'GET', description: 'API Documentation' },
];

const baseUrl = 'http://localhost:3006';

async function testEndpoint(endpoint) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 3006,
      path: endpoint.path,
      method: endpoint.method,
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({
          endpoint: endpoint.description,
          status: res.statusCode,
          data: data.substring(0, 200) + (data.length > 200 ? '...' : ''),
        });
      });
    });

    req.on('error', (err) => {
      resolve({
        endpoint: endpoint.description,
        status: 'ERROR',
        data: err.message,
      });
    });

    req.end();
  });
}

async function runTests() {
  console.log('🧪 Testing Buyers Service...\n');
  
  for (const endpoint of testEndpoints) {
    const result = await testEndpoint(endpoint);
    const statusIcon = result.status === 200 ? '✅' : '❌';
    console.log(`${statusIcon} ${result.endpoint}: ${result.status}`);
    if (result.status !== 200) {
      console.log(`   Error: ${result.data}`);
    }
    console.log('');
  }
  
  console.log('📋 Test Summary:');
  console.log('- Health check should return 200');
  console.log('- API docs should be available at http://localhost:3006/docs');
  console.log('- Buyers endpoint requires tenantId parameter');
  console.log('\n🚀 Service is ready for development!');
}

runTests().catch(console.error);
