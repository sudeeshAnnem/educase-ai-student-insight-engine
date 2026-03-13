// Standard success response format
function success(data) {
  return {
    status: "success",
    data
  };
}

// Standard error response format
function error(message) {
  return {
    status: "error",
    message
  };
}

module.exports = {
  success,
  error
};