function decodeJwt(input) {
  const token = input.trim();
  const parts = token.split(".");

  if (parts.length < 2) {
    throw new Error("JWT must contain at least header and payload parts.");
  }

  const header = parseBase64UrlJson(parts[0], "header");
  const payload = parseBase64UrlJson(parts[1], "payload");

  return JSON.stringify(
    {
      header,
      payload,
      signature: parts[2] ? "[present]" : "[missing]"
    },
    null,
    2
  );
}

function parseBase64UrlJson(value, partName) {
  try {
    return JSON.parse(decodeBase64Url(value));
  } catch (error) {
    throw new Error(`Invalid JWT ${partName}: ${error.message}`);
  }
}

function decodeBase64Url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), "=");
  return Buffer.from(padded, "base64").toString("utf8");
}

module.exports = {
  decodeJwt
};
