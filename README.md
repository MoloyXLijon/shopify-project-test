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
templates/collection.json
templates/cart.json
sections/hero.liquid
sections/category-showcase.liquid
sections/featured-collection.liquid
sections/editorial-banner.liquid
sections/fabric-story.liquid
sections/main-product.liquid
sections/main-collection.liquid
sections/main-cart.liquid
sections/page-wishlist.liquid
sections/page-contact.liquid
sections/page-about.liquid
sections/main-search.liquid
sections/service-strip.liquid
snippets/product-card.liquid
config/settings_schema.json
locales/en.default.json
assets/theme.css
assets/theme.js
```

Most common files to edit:

- Homepage sections: `sections/hero.liquid`, `sections/category-showcase.liquid`, `sections/featured-collection.liquid`, `sections/editorial-banner.liquid`, `sections/fabric-story.liquid`, `sections/service-strip.liquid`
- Homepage layout and section order: `templates/index.json`
- Product page: `sections/main-product.liquid`
- Collection page and filters: `sections/main-collection.liquid`
- Cart page and order flow: `sections/main-cart.liquid`
- Wishlist page: `templates/page.wishlist.json`, `sections/page-wishlist.liquid`
- Contact page: `templates/page.contact-us.json`, `sections/page-contact.liquid`
- About page: `templates/page.about-us.json`, `sections/page-about.liquid`
- Search page: `templates/search.json`, `sections/main-search.liquid`
- Product card snippet: `snippets/product-card.liquid`
- CSS and design: `assets/theme.css`
- Carousel and interaction scripts: `assets/theme.js`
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

### Local Preview vs Live Storefront

These two URLs are different:

```text
http://127.0.0.1:9292
https://g3nq4x-eu.myshopify.com
```

`http://127.0.0.1:9292` is the local Shopify CLI development server. It shows your local files and updates while `shopify theme dev` is running.

`https://g3nq4x-eu.myshopify.com` is the actual Shopify storefront. It does not update automatically when you edit local files.

To update the live storefront, you must push or publish the theme.

### Restart After Adding New Files

If you add a new section, template, or asset file, restart the dev server:

```powershell
Ctrl + C
shopify theme dev --store g3nq4x-eu.myshopify.com
```

This prevents upload errors such as:

```text
Section type 'main-cart' does not refer to an existing section file
Section type 'main-collection' does not refer to an existing section file
```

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

## 9. Create Required Shopify Pages

Theme templates do not create Shopify Admin pages automatically. To make these URLs work, create pages in Shopify Admin:

```text
Online Store > Pages > Add page
```

Create these pages:

```text
Title: Wishlist
Handle: wishlist
Theme template: wishlist

Title: Contact us
Handle: contact-us
Theme template: contact-us

Title: About us
Handle: about-us
Theme template: about-us
```

After saving, these URLs will work:

```text
/pages/wishlist
/pages/contact-us
/pages/about-us
```

## 10. Validate with the Shopify Plugin

Open the VS Code Chat tab, not the Codex tab.

In Chat / Agent mode, ask:

```text
Use the Shopify plugin to validate my theme Liquid files.
```

To validate a specific file:

```text
Use the Shopify plugin to validate sections/main-product.liquid.
```

## 11. Add a New Section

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

## 12. Push and Publish the Theme to Shopify

Before pushing, run validation:

```powershell
shopify theme check
```

### Safe Option: Push as Unpublished

This uploads the theme as a draft/unpublished theme. It will not replace the live storefront:

```powershell
shopify theme push --unpublished --store g3nq4x-eu.myshopify.com
```

After pushing, preview the uploaded theme in Shopify Admin:

```text
Shopify Admin > Online Store > Themes
```

When it looks correct, publish it:

```powershell
shopify theme publish --store g3nq4x-eu.myshopify.com
```

### Normal Push

This uploads local files and lets Shopify CLI ask which theme to update:

```powershell
shopify theme push --store g3nq4x-eu.myshopify.com
```

### Direct Live Update

This overwrites the current live theme. Use it only when you are sure:

```powershell
shopify theme push --live --allow-live --store g3nq4x-eu.myshopify.com
```

If the live website still does not show your changes, check these:

- You pushed to the correct store: `g3nq4x-eu.myshopify.com`
- You pushed to the live theme, or published the uploaded draft theme
- Browser cache is not showing an old version
- `shopify theme dev` local preview is not being confused with the live storefront

## 13. Useful Commands

```powershell
shopify version
shopify theme dev --store g3nq4x-eu.myshopify.com
shopify theme list --store g3nq4x-eu.myshopify.com
shopify theme pull --store g3nq4x-eu.myshopify.com
shopify theme push --store g3nq4x-eu.myshopify.com
shopify theme push --unpublished --store g3nq4x-eu.myshopify.com
shopify theme publish --store g3nq4x-eu.myshopify.com
shopify theme push --live --allow-live --store g3nq4x-eu.myshopify.com
shopify auth logout
```

## 14. Notes

- VS Code Agent Plugins and Codex Desktop plugins are separate.
- The Shopify plugin can help with validation and guidance, but Shopify CLI is required for local preview.
- Closing the terminal stops the local theme preview.
- Local preview changes do not automatically update the live Shopify storefront.
- Use `shopify theme push` and `shopify theme publish` to update the live store.
- If the store password is incorrect, the CLI will ask again.
- Theme development requires a store owner, staff, or collaborator account with theme permissions.

## 15. Send SMS After New Orders

Theme code cannot securely send SMS after checkout. The correct flow is:

```text
Customer places order
Shopify creates order
Shopify sends orders/create webhook
Your webhook server receives the order
Webhook server calls your SMS provider API
Customer receives SMS
```

This project includes a starter webhook server:

```text
sms-webhook/server.js
sms-webhook/.env.example
```

### Configure the SMS Webhook Server

Copy the example environment file:

```powershell
cd C:\wamp64\www\all-project\shopify-project-test\sms-webhook
copy .env.example .env
```

Edit `.env` with your adaReach credentials:

```text
PORT=8787
SHOPIFY_WEBHOOK_SECRET=your_shopify_webhook_secret
ADAREACH_USERNAME=your_adareach_username
ADAREACH_PASSWORD=your_adareach_password
ADAREACH_SENDER_ID=your_approved_sender_id
ADAREACH_MSG_TYPE=T
ADAREACH_CONTENT_TYPE=1
SMS_DRY_RUN=false
```

Run the server:

```powershell
node server.js
```

Health check:

```text
http://localhost:8787/health
```

### Make the Webhook Public

Shopify cannot call `localhost` directly. For testing, use a tunnel such as Cloudflare Tunnel or ngrok.

Example public webhook URL:

```text
https://your-public-url.example/webhooks/orders-create
```

### Add Webhook in Shopify Admin

In Shopify Admin:

```text
Settings > Notifications > Webhooks > Create webhook
```

Use:

```text
Event: Order creation
Format: JSON
URL: https://your-public-url.example/webhooks/orders-create
```

Save the webhook and copy the webhook secret/signing secret into:

```text
SHOPIFY_WEBHOOK_SECRET
```

### adaReach SMS API Details

The webhook server follows the adaReach A2P Bulk SMS API:

Token endpoint:

```text
POST https://api.mobireach.com.bd/auth/tokens
```

SMS endpoint:

```text
POST https://api.mobireach.com.bd/sms/send
```

SMS payload:

```json
{
  "sender": "ZARIYA",
  "receiver": ["8801XXXXXXXXX"],
  "content": "SMS text",
  "msgType": "T",
  "requestType": "S",
  "contentType": 1
}
```

Configuration:

- `ADAREACH_MSG_TYPE=T` for transactional SMS.
- `ADAREACH_MSG_TYPE=P` for promotional SMS.
- `ADAREACH_CONTENT_TYPE=1` for regular text.
- `ADAREACH_CONTENT_TYPE=2` for Unicode/Bangla SMS.
- Promotional SMS must follow the allowed promotional time window from the provider.

If you need to change the message text, edit `buildOrderMessage()` in:

```text
sms-webhook/server.js
```

### Recommended Testing Steps

1. Keep `SMS_DRY_RUN=true`.
2. Create a test order in Shopify.
3. Confirm the webhook server logs the SMS payload.
4. Set `SMS_DRY_RUN=false`.
5. Place another test order.
6. Confirm the phone receives SMS.

### Important Security Notes

- Never put SMS API keys inside theme Liquid, JavaScript, or public assets.
- Always verify Shopify webhook signatures using `SHOPIFY_WEBHOOK_SECRET`.
- Host the webhook server on a real server before going live.
- Make sure checkout collects the customer phone number.
