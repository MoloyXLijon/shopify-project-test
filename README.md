# Shopify Theme Development Setup

This project is a starter Shopify theme. Follow these steps to set up VS Code, the Shopify AI plugin, Shopify CLI, local theme preview, and the development workflow from the beginning.

## 1. Requirements

- Windows 10/11
- VS Code
- Node.js 22.12 or newer
- A Shopify store owner or staff account
- Store password, if the storefront is password protected

Check your Node.js version:

```powershell
node --version
```

Example:

```text
v22.19.0
```

## 2. Project Folder

This project folder is:

```text
C:\wamp64\www\all-project\shopify-project-test
```

Open it in VS Code:

```text
File > Open Folder > C:\wamp64\www\all-project\shopify-project-test
```

## 3. Install the Shopify Agent Plugin in VS Code

Open the VS Code Command Palette:

```text
Ctrl + Shift + P
```

Run:

```text
Chat: Install Plugin From Source
```

Use this plugin source:

```text
https://github.com/Shopify/shopify-ai-toolkit
```

After installation, the VS Code Agent Plugins panel should show `shopify-plugin`.

### Fix: Windows Filename Too Long

If the plugin install fails with a `Filename too long` error, run:

```powershell
git config --global core.longpaths true
```

Then open PowerShell as Administrator and run:

```powershell
New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" `
  -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
```

Restart VS Code and try installing the plugin again.

## 4. Install Shopify CLI

Run this in PowerShell:

```powershell
npm install -g @shopify/cli@latest
```

If you see this error:

```text
npm.ps1 cannot be loaded because running scripts is disabled on this system
```

Run:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

When prompted, type `Y` and press Enter.

Then run the install command again:

```powershell
npm install -g @shopify/cli@latest
```

Verify the installation:

```powershell
shopify version
```

Example output:

```text
4.6.1
```

## 5. Theme Structure

Important files in this starter theme:

```text
layout/theme.liquid
assets/theme.css
templates/index.json
templates/product.json
sections/hero.liquid
sections/featured-collection.liquid
sections/main-product.liquid
snippets/product-card.liquid
config/settings_schema.json
locales/en.default.json
```

Most common files to edit:

- Homepage sections: `sections/hero.liquid`, `sections/featured-collection.liquid`
- Homepage layout and section order: `templates/index.json`
- Product page: `sections/main-product.liquid`
- Product card snippet: `snippets/product-card.liquid`
- CSS and design: `assets/theme.css`
- Text and translations: `locales/en.default.json`

## 6. Start Local Theme Preview

Go to the project folder:

```powershell
cd C:\wamp64\www\all-project\shopify-project-test
```

Start the Shopify theme dev server:

```powershell
shopify theme dev --store g3nq4x-eu.myshopify.com
```

The first run may open a browser and ask you to log in to Shopify.

If the CLI asks for the store password, find it in Shopify Admin:

```text
Online Store > Preferences > Password protection
```

When successful, the terminal will show preview links like:

```text
http://127.0.0.1:9292
https://g3nq4x-eu.myshopify.com/?preview_theme_id=...
https://g3nq4x-eu.myshopify.com/admin/themes/.../editor?hr=9292
```

Keep the PowerShell window open. The local preview runs only while this process is active.

## 7. Fix Common Authentication Errors

If you see:

```text
GraphQL Error (Code: 401)
Service is not valid for authentication
```

Log out:

```powershell
shopify auth logout
```

Then run theme dev again:

```powershell
shopify theme dev --store g3nq4x-eu.myshopify.com
```

When the browser opens, log in with the store owner or a staff account that has Themes / Manage themes permission.

Test theme access:

```powershell
shopify theme list --store g3nq4x-eu.myshopify.com
```

## 8. Development Workflow

1. Keep `shopify theme dev` running in PowerShell.
2. Open `http://127.0.0.1:9292` in your browser.
3. Edit `.liquid`, `.json`, and `.css` files in VS Code.
4. Check the browser preview after each change.
5. Use the Shopify theme editor to customize section settings.

The theme editor URL is shown in the terminal after `shopify theme dev` starts.

## 9. Validate with the Shopify Plugin

Open the VS Code Chat tab, not the Codex tab.

In Chat / Agent mode, ask:

```text
Use the Shopify plugin to validate my theme Liquid files.
```

To validate a specific file:

```text
Use the Shopify plugin to validate sections/main-product.liquid.
```

## 10. Add a New Section

Create a new section file:

```text
sections/banner.liquid
```

Basic section example:

```liquid
<section class="section">
  <h2>{{ section.settings.heading }}</h2>
</section>

{% schema %}
{
  "name": "Banner",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "New banner"
    }
  ],
  "presets": [
    {
      "name": "Banner"
    }
  ]
}
{% endschema %}
```

Then add the section to `templates/index.json`.

## 11. Push the Theme to Shopify

When the theme is ready, upload it:

```powershell
shopify theme push --store g3nq4x-eu.myshopify.com
```

You can push it as an unpublished theme first. Preview it before publishing live.

## 12. Useful Commands

```powershell
shopify version
shopify theme dev --store g3nq4x-eu.myshopify.com
shopify theme list --store g3nq4x-eu.myshopify.com
shopify theme pull --store g3nq4x-eu.myshopify.com
shopify theme push --store g3nq4x-eu.myshopify.com
shopify auth logout
```

## 13. Notes

- VS Code Agent Plugins and Codex Desktop plugins are separate.
- The Shopify plugin can help with validation and guidance, but Shopify CLI is required for local preview.
- Closing the terminal stops the local theme preview.
- If the store password is incorrect, the CLI will ask again.
- Theme development requires a store owner, staff, or collaborator account with theme permissions.
