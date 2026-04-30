# Formalint DevKit

Formalint DevKit brings everyday data and integration utilities into VS Code. It is built for developers who work with JSON, XML, SQL, JWTs, ERP payloads, APIs, logs, and sensitive business data.

## Features

- Format and minify JSON
- Decode JWT header and payload
- Format common SQL keywords
- Format XML-like payloads
- Mask secrets, tokens, keys, emails, and Turkish identity-style numbers

All MVP commands run locally. No selected text is sent to a server.

## Usage

1. Open a file in VS Code.
2. Select the text you want to transform. If nothing is selected, the command uses the whole file.
3. Run a command from the Command Palette:
   - `Formalint: Format JSON`
   - `Formalint: Minify JSON`
   - `Formalint: Decode JWT`
   - `Formalint: Format SQL`
   - `Formalint: Format XML`
   - `Formalint: Mask Secrets`

The transformed text replaces the selected range or the whole document.

## Development

Open this folder in VS Code and press `F5`. VS Code will start an Extension Development Host where the commands are available.

This first version intentionally uses plain JavaScript and no runtime dependencies so it is easy to test, package, and publish.

## Roadmap

- SQL risk checks for ERP/reporting queries
- UBL/e-invoice XML validation profiles
- Saved project and team rules
- CI-friendly CLI package
- Pro license support for advanced validation packs
