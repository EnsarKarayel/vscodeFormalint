function formatJson(input) {
  return JSON.stringify(JSON.parse(input), null, 2);
}

function minifyJson(input) {
  return JSON.stringify(JSON.parse(input));
}

module.exports = {
  formatJson,
  minifyJson
};
