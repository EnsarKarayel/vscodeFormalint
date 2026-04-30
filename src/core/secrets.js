const SECRET_PATTERNS = [
  {
    name: "authorization bearer token",
    expression: /(Authorization\s*:\s*Bearer\s+)[A-Za-z0-9._~+/-]+=*/gi,
    replacement: "$1[REDACTED]"
  },
  {
    name: "api key assignment",
    expression: /\b(api[_-]?key|secret|token|password)\b(\s*[:=]\s*)(["']?)[^"',\s}]+(\3)/gi,
    replacement: "$1$2$3[REDACTED]$4"
  },
  {
    name: "email",
    expression: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
    replacement: "[EMAIL_REDACTED]"
  },
  {
    name: "turkish identity number",
    expression: /\b[1-9][0-9]{10}\b/g,
    replacement: "[TCKN_REDACTED]"
  },
  {
    name: "iban",
    expression: /\bTR[0-9]{2}(?:\s?[0-9]{4}){5}\s?[0-9]{2}\b/gi,
    replacement: "[IBAN_REDACTED]"
  }
];

function maskSecrets(input) {
  return SECRET_PATTERNS.reduce(
    (output, pattern) => output.replace(pattern.expression, pattern.replacement),
    input
  );
}

module.exports = {
  maskSecrets
};
