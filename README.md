# Integrated Browser Passwords v2

Based on **Integrated Browser Passwords by boylett**, the original VS Code extension. [Original Visual Studio Marketplace listing](https://marketplace.visualstudio.com/items?itemName=boylett.integrated-browser-passwords)

This vault-only edition was reconstructed from the [Integrated Browser Passwords 2.2.0 Marketplace package](https://marketplace.visualstudio.com/_apis/public/gallery/publishers/boylett/vsextensions/integrated-browser-passwords/2.2.0/vspackage). The release package SHA-256 is `b5b57902341da8d66eec807ef6ab219f94f017b25b895b4c072d5c5c03ad0027`. The original MIT notice is preserved byte-for-byte in [LICENSE-base](LICENSE-base). The repository includes its AGPL-3.0 license in [LICENSE](LICENSE).

The editable files in `src` come from the release bundles. The VSIX did not include the original TypeScript, source maps, or Git history. The JavaScript still includes bundled dependencies and some shortened identifiers inherited from the release.

This build retains the encrypted vault, login sidebar, TOTP display, import and export, trash, and backups. It removes browser autofill and passkey ceremonies, blocks remote vault icons, and opens saved HTTP and HTTPS sites in the VS Code Integrated Browser. It does not request proposed APIs. Its extension ID and settings keys are separate from the upstream install.

Run `npm run check` to check syntax and exercise activation and the vault with synthetic data. Run `npm run package` to produce a local VSIX. The checks run with a mocked VS Code API and do not access installed vaults. This reconstruction has not had a full security audit.
