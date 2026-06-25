/**
 * Test data builder for the Contact List integration test.
 *
 * Returns a fresh, uniquely-keyed user + contact on every call (the timestamp
 * keeps each run self-contained and repeatable).
 */
function buildContactTestData() {
  const stamp = Date.now();

  const user = {
    firstName: 'QA',
    lastName: 'Bot',
    email: `qa_${stamp}@example.com`,
    password: 'Password123',
  };

  const contact = {
    firstName: 'Alice',
    lastName: `Wonder${stamp}`,
    email: 'alice@example.com',
    birthdate: '1990-01-01',
  };

  return {
    user,
    contact,
    fullName: `${contact.firstName} ${contact.lastName}`,
  };
}

module.exports = { buildContactTestData };
