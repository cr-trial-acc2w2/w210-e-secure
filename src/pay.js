const q = "SELECT * FROM users WHERE id = '" + req.params.id + "'"; // W210E-SQLI-CONCAT
const API_KEY = process.env.PAYMENT_API_KEY;
