const { retry } = require('./index');

async function runTests() {
  console.log('--- Test 1: Succeeds immediately ---');
  let result1 = await retry(async () => 'Success!');
  console.log('Result:', result1, '(expect Success!)');

  console.log('\n--- Test 2: Fails twice, then succeeds ---');
  let attempts2 = 0;
  let result2 = await retry(async () => {
    attempts2++;
    if (attempts2 < 3) {
      const err = new Error('Server Error');
      err.status = 500; // 500 is retryable
      throw err;
    }
    return 'Third time works!';
  }, { baseDelayMs: 10 }); // Short delay for testing
  console.log('Result:', result2, '(expect Third time works!)');
  console.log('Total attempts:', attempts2, '(expect 3)');

  console.log('\n--- Test 3: Fails with 400 (Bad Request) - should NOT retry ---');
  let attempts3 = 0;
  try {
    await retry(async () => {
      attempts3++;
      const err = new Error('Card Declined');
      err.status = 400; // 400 is NOT retryable
      throw err;
    }, { baseDelayMs: 10 });
  } catch (error) {
    console.log('Caught error:', error.message, '(expect Card Declined)');
    console.log('Total attempts:', attempts3, '(expect 1, because it should not retry)');
  }
}

runTests();
