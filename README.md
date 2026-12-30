# AutoPrime — Find your next drive

A responsive automotive showroom website with a searchable vehicle catalogue, side-by-side car comparison and test-drive appointment preview.

**Live website:** https://autoprime-collection.netlify.app/

## Features

- Six illustrative vehicles across sedan, SUV, coupe, crossover, estate and hatchback categories.
- Text search, body type, fuel and price filters, plus sorting.
- Vehicle detail dialogs with specifications, images and equipment highlights.
- Compare up to three vehicles side by side.
- Test-drive form with vehicle selection, date and time validation, and an appointment preview.
- Responsive layout, original illustrative automotive imagery and self-hosted DM Sans fonts.
- No framework, external APIs, dependencies or build step.

## Run locally

Open `dist/index.html` in your browser, or serve the directory:

```bash
cd dist
python3 -m http.server 8080
```

Open http://localhost:8080.

## Deployment and integration

Deploy the contents of `dist/` to a static hosting provider. Inventory, names, images, specifications, prices and appointment times are illustrative; this is a portfolio website example, not a live dealership. The test-drive form only creates a local preview; it does not persist or transmit contact details, arrange a real appointment or accept payment. Production use requires verified vehicle inventory and a secure booking service.
