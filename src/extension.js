const vscode = require("vscode");
const { formatJson, minifyJson } = require("./core/json");
const { decodeJwt } = require("./core/jwt");
const { formatSql } = require("./core/sql");
const { formatXml } = require("./core/xml");
const { maskSecrets } = require("./core/secrets");

function activate(context) {
  const commands = [
    ["formalint.formatJson", formatJson],
    ["formalint.minifyJson", minifyJson],
    ["formalint.decodeJwt", decodeJwt],
    ["formalint.formatSql", formatSql],
    ["formalint.formatXml", formatXml],
    ["formalint.maskSecrets", maskSecrets]
  ];

  for (const [commandId, transform] of commands) {
    context.subscriptions.push(
      vscode.commands.registerCommand(commandId, () => runTransform(transform))
    );
  }
}

async function runTransform(transform) {
  const editor = vscode.window.activeTextEditor;

  if (!editor) {
    vscode.window.showWarningMessage("Formalint: Open a file first.");
    return;
  }

  const document = editor.document;
  const selection = editor.selection;
  const range = selection.isEmpty
    ? new vscode.Range(document.positionAt(0), document.positionAt(document.getText().length))
    : selection;
  const input = document.getText(range);

  if (!input.trim()) {
    vscode.window.showWarningMessage("Formalint: Nothing to transform.");
    return;
  }

  try {
    const output = transform(input);

    await editor.edit((editBuilder) => {
      editBuilder.replace(range, output);
    });
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    vscode.window.showErrorMessage(`Formalint: ${message}`);
  }
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
