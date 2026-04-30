function formatXml(input) {
  const xml = input.replace(/>\s*</g, "><").trim();

  if (!xml) {
    return "";
  }

  const tokens = xml.match(/<[^>]+>|[^<]+/g);

  if (!tokens) {
    throw new Error("No XML-like tokens found.");
  }

  let indent = 0;
  const lines = [];

  for (const token of tokens) {
    const value = token.trim();

    if (!value) {
      continue;
    }

    if (isClosingTag(value)) {
      indent = Math.max(indent - 1, 0);
    }

    lines.push(`${"  ".repeat(indent)}${value}`);

    if (isOpeningTag(value)) {
      indent += 1;
    }
  }

  return lines.join("\n");
}

function isClosingTag(value) {
  return /^<\//.test(value);
}

function isOpeningTag(value) {
  return /^<[^!?/][^>]*[^/]?>$/.test(value) && !/^<([^>\s]+)(?:\s[^>]*)?>.*<\/\1>$/.test(value);
}

module.exports = {
  formatXml
};
