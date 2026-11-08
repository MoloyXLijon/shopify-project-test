# Codebase Structure Report

## Overview
This repository is a **Laravel 9** application (`laravel/framework ^9.2`) targeting **PHP ^8.0.2**, with a classic MVC backend and Blade-based frontend rendering. It also includes Node/Webpack tooling for asset builds.

## Top-level layout
- `app/` — core application code (models, controllers, services, mail, middleware, console commands).
- `bootstrap/` — Laravel bootstrap and cache files.
- `config/` — framework and app configuration.
- `database/` — migrations, seeders, factories.
- `public/` — web root with built/static assets.
- `resources/` — source assets (`js`, `sass`) and Blade templates (`views`).
- `routes/` — route definitions split by business domains.
- `storage/` — app storage, cache, logs.
- `node_modules/` — frontend dependencies already installed.

## Notable code organization
- Models: `app/Models/` contains a large domain model layer (**130** model files).
- Controllers: `app/Http/Controllers/` contains **123** controller files.
- Routes are modularized into many domain files:
  - `routes/web.php`, `routes/api.php`
  - plus dedicated route files such as `seller.php`, `delivery_boy.php`, `auction.php`, `affiliate.php`, `wholesale.php`, etc.
- Background/scheduled tasks:
  - `app/Console/Commands/`
  - `app/Console/Kernel.php`

## Technology signals
From `composer.json` and package layout:
- Backend: Laravel 9, Sanctum, Socialite, Spatie Permission, Redis (`predis/predis`), Excel export/import (`maatwebsite/excel`), many payment integrations.
- Frontend tooling: `webpack.mix.js` + npm ecosystem.
- Testing config exists (`phpunit.xml`), but no additional checks were run in this pass.

## Quick inventory snapshot
- PHP files: **1143**
- Blade templates: **549**
- JavaScript files: **23**

## Notes
- The repository appears to be an e-commerce/control-panel style application with role-based segments (admin/seller/delivery/affiliate/wholesale) reflected in route and model organization.
- There is a legacy/alternate console folder `app/Console_pre/` that may be historical and worth reviewing for cleanup.
