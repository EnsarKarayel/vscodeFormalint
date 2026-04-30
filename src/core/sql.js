const BREAK_BEFORE = [
  "SELECT",
  "FROM",
  "WHERE",
  "GROUP BY",
  "ORDER BY",
  "HAVING",
  "LIMIT",
  "OFFSET",
  "VALUES",
  "SET",
  "RETURNING"
];

const BREAK_AROUND = [
  "INNER JOIN",
  "LEFT JOIN",
  "RIGHT JOIN",
  "FULL JOIN",
  "CROSS JOIN",
  "JOIN",
  "UNION ALL",
  "UNION"
];

function formatSql(input) {
  let sql = input.replace(/\s+/g, " ").trim();

  if (!sql) {
    return "";
  }

  sql = uppercaseKeywords(sql);

  for (const keyword of BREAK_AROUND) {
    sql = breakBefore(sql, keyword);
  }

  for (const keyword of BREAK_BEFORE) {
    sql = breakBefore(sql, keyword);
  }

  sql = sql
    .replace(/\s*,\s*/g, ",\n  ")
    .replace(/\s+AND\s+/g, "\n  AND ")
    .replace(/\s+OR\s+/g, "\n  OR ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .split("\n")
    .map((line) => line.trimEnd())
    .filter(Boolean)
    .join("\n")
    .trim();

  return `${sql}\n${buildSqlWarnings(sql)}`.trimEnd();
}

function uppercaseKeywords(sql) {
  const keywords = [
    "select",
    "from",
    "where",
    "group by",
    "order by",
    "having",
    "limit",
    "offset",
    "values",
    "set",
    "returning",
    "inner join",
    "left join",
    "right join",
    "full join",
    "cross join",
    "join",
    "union all",
    "union",
    "insert into",
    "update",
    "delete from",
    "and",
    "or",
    "as",
    "on"
  ];

  let output = sql;

  for (const keyword of keywords) {
    const expression = new RegExp(`\\b${keyword.replace(" ", "\\s+")}\\b`, "gi");
    output = output.replace(expression, keyword.toUpperCase());
  }

  return output;
}

function breakBefore(sql, keyword) {
  const expression = new RegExp(`\\s+${keyword.replace(" ", "\\s+")}\\b`, "g");
  return sql.replace(expression, `\n${keyword}`);
}

function buildSqlWarnings(sql) {
  const warnings = [];
  const compact = sql.replace(/\s+/g, " ").toUpperCase();

  if (/\bSELECT\s+\*/.test(compact)) {
    warnings.push("SELECT * found. Prefer explicit columns for ERP reports and integrations.");
  }

  if (/^UPDATE\b/.test(compact) && !/\bWHERE\b/.test(compact)) {
    warnings.push("UPDATE without WHERE can change every row.");
  }

  if (/^DELETE FROM\b/.test(compact) && !/\bWHERE\b/.test(compact)) {
    warnings.push("DELETE without WHERE can remove every row.");
  }

  if (!warnings.length) {
    return "";
  }

  return `\n\n-- Formalint warnings:\n${warnings.map((warning) => `-- - ${warning}`).join("\n")}`;
}

module.exports = {
  formatSql
};
