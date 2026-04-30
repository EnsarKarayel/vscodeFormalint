# VS Code Marketplace Publishing Guide

This is the short publishing path for Formalint DevKit.

## 1. Prepare accounts

You need:

- A Microsoft account
- An Azure DevOps organization
- A Visual Studio Marketplace publisher account
- A Personal Access Token for publishing

Official guide: https://code.visualstudio.com/api/working-with-extensions/publishing-extension

## 2. Install publishing tool

Install Node.js LTS first. Then install `vsce`:

```powershell
npm install -g @vscode/vsce
```

Or use the local dev dependency:

```powershell
npm install
npx vsce --version
```

## 3. Test locally

Open this folder in VS Code and press `F5`.

In the Extension Development Host:

1. Open a JSON, SQL, XML, or JWT sample.
2. Select text.
3. Run `Formalint: ...` commands from the Command Palette.

## 4. Package the extension

```powershell
npx vsce package
```

This creates a `.vsix` file. You can install it manually in VS Code with:

```powershell
code --install-extension .\formalint-devkit-0.0.1.vsix
```

## 5. Publish

Login:

```powershell
npx vsce login formalint
```

Publish:

```powershell
npx vsce publish
```

If the Marketplace publisher name is different, update the `publisher` field in `package.json`.

## 6. Open VSX later

Open VSX reaches VSCodium, Theia, Gitpod, and similar VS Code-compatible editors.

Install `ovsx`:

```powershell
npm install -g ovsx
```

Publish:

```powershell
ovsx publish
```

## Monetization note

VS Code Marketplace is best used as a distribution channel. Keep the extension useful for free, then sell Pro features through a Formalint web account, team license, or enterprise validation packs.
