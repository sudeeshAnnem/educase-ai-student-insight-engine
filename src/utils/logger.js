// Simple logger used across the application
// Keeps logs consistent and timestamped

function log(message) {

  console.log(
    `[AI MODULE] ${new Date().toISOString()} - ${message}`
  );

}

function error(message) {

  console.error(
    `[AI MODULE ERROR] ${new Date().toISOString()} - ${message}`
  );

}

module.exports = {
  log,
  error
};