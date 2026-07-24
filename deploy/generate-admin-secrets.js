// Generates the ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET values for .env.
// Usage: node deploy/generate-admin-secrets.js [password]
// If no password is given, a random one is generated and printed once.
const crypto = require("crypto");

const password = process.argv[2] || crypto.randomBytes(9).toString("base64url");
const salt = crypto.randomBytes(16).toString("hex");
const derived = crypto.scryptSync(password, salt, 64).toString("hex");
const hash = `${salt}:${derived}`;
const sessionSecret = crypto.randomBytes(32).toString("hex");

console.log("Admin password (save this — it will not be shown again):");
console.log("  " + password);
console.log("");
console.log("Add these to .env:");
console.log(`ADMIN_PASSWORD_HASH="${hash}"`);
console.log(`ADMIN_SESSION_SECRET="${sessionSecret}"`);
