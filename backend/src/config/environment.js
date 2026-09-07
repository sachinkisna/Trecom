const requiredVariables = ["MONGODB_URI", "JWT_SECRET", "IMAGEKIT_PRIVATE_KEY"];

function validateEnvironment() {
  const missing = requiredVariables.filter((name) => !process.env[name]);
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
}

module.exports = validateEnvironment;