Mechanical Hardware Workshop
A responsive product catalogue and enquiry website for Mechanical
Hardware Workshop. Customers can browse mechanical and industrial
components, review available product information, add products to an
enquiry cart, and contact the workshop through WhatsApp. Customers can
also submit requirements for custom-manufactured components.

This is an enquiry-first website. A website enquiry is not a confirmed
order. Product availability, technical suitability, final pricing, and
delivery details must be confirmed directly with the workshop.
Project status
- Brand: Mechanical Hardware Workshop
- Repository: mechanical-hardware-workshop
- Frontend: React, Vite, TypeScript
- Currency: INR
- Product catalogue: static data in src/data/products.ts
- Current demonstration product: Deep Groove Ball Bearing 6205
- Pricing: quote-based unless a verified price is explicitly provided
- Ordering: enquiry cart and WhatsApp; no automatic payment is implied
Do not add unverified product specifications, prices, stock claims,
certifications, workshop capabilities, or delivery promises.
Tech stack
  Layer                        Technology
  UI framework                 React
Build tool                   Vite
Language                     TypeScript
Routing                      React Router
Styling                      Tailwind CSS
Icons                        lucide-react
Uploads                      Cloudinary signed-upload flow (where configured)
Unit and integration tests   Vitest and Testing Library
End-to-end tests             Playwright
Hosting target               Vercel

Refer to package.json for the exact installed dependency versions.
Getting started
Requires a supported Node.js version compatible with the installed Vite
version.
npm install
npm run dev
The Vite development server normally runs at:
http://localhost:5173
Copy .env.example to .env if you need to configure local
integrations:
cp .env.example .env
The site can be developed without setting every optional integration
variable. Features that depend on WhatsApp contact details or Cloudinary
credentials require the corresponding configuration.
Available scripts
  Command                             Purpose
  npm run dev                       Start the local development server

  npm run build                     Generate the sitemap, typecheck,
and create the production build

  npm run preview                   Preview the production build
locally

  npm run lint                      Run the configured linter

  npm run typecheck                 Run the TypeScript project build
check

  npm run test                      Run unit and integration tests

  npm run test:watch                Run Vitest in watch mode

  npm run test:e2e                  Run Playwright end-to-end tests
npm run generate:sitemap          Regenerate public/sitemap.xml
Before deployment, run:
npm run typecheck
npm run build
The legacy apparel-focused tests are being migrated to the hardware
catalogue. Do not treat those old product-flow assertions as validation
of the current hardware enquiry flow until the tests have been updated.
Environment variables
Check .env.example for the project's current environment-variable
list. The following variables are relevant to the current site
configuration and integrations:
  Variable                                    Client-visible? Purpose
  VITE_WHATSAPP_NUMBER                                  Yes WhatsApp number,
digits only including
country code

  VITE_SUPPORT_EMAIL                                    Yes Support email shown
by the site when
configured

  VITE_INSTAGRAM_URL                                    Yes Instagram profile URL
when configured

  VITE_SITE_URL                                         Yes Canonical site URL
used for SEO and
sitemap generation

  VITE_CLOUDINARY_CLOUD_NAME                            Yes Cloudinary cloud name

  VITE_ANALYTICS_ID                                     Yes Analytics
configuration, if
enabled

  VITE_SENTRY_DSN                                       Yes Sentry client DSN, if
enabled

  CLOUDINARY_API_KEY                                     No Server-side
Cloudinary upload
signing

  CLOUDINARY_API_SECRET                                  No Server-side
Cloudinary upload
signing secret
SITE_ORIGIN                                            No Allowed production
origin for the
upload-signing
endpoint
Only add variables that are actually used by the project. Confirm the
exact names in .env.example and the source before configuring Vercel.

Security: Variables prefixed with VITE_ are bundled into the
browser and must never contain private credentials. Keep Cloudinary
secrets server-side and never commit .env files.
Project structure
mechanical-hardware-workshop/
├── api/                       # Vercel serverless endpoints, if configured
├── public/
│   ├── assets/
│   │   └── brand/              # Workshop logo, favicon and product imagery
│   ├── robots.txt
│   └── sitemap.xml             # Generated during the production build
├── scripts/
│   └── generate-sitemap.ts
├── src/
│   ├── components/
│   │   ├── cart/
│   │   ├── common/
│   │   ├── custom-design/       # Custom component enquiry and file upload UI
│   │   ├── layout/
│   │   ├── product/
│   │   └── trust/
│   ├── config/
│   │   └── site.ts             # Central brand and environment configuration
│   ├── context/
│   │   └── CartContext.tsx
│   ├── data/
│   │   ├── categories.ts
│   │   ├── faq.ts
│   │   ├── policies.ts
│   │   └── products.ts         # Static product catalogue
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   │   ├── analytics/
│   │   ├── cloudinary/
│   │   └── whatsapp/
│   ├── styles/
│   ├── types/
│   └── utils/
├── tests/
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
Some directories may contain additional files. Use the current
repository as the source of truth.
Product categories
The catalogue is organized into these categories:
1. Bearings
2. Electric Motors
3. Gearboxes
4. Pumps
5. Shafts
6. Couplings
7. Belts & Pulleys
8. Fasteners
9. Industrial Spare Parts
10. Custom Components
Category definitions and URL slugs are maintained in
src/data/categories.ts.
Product catalogue
Products are maintained in src/data/products.ts. The catalogue is
currently static; there is no production product database.

The first demonstration product is:

  Field              Value
  Product            Deep Groove Ball Bearing 6205
Product ID / SKU   HW-BR001
Category           Bearings
Model              6205
Price              Request a Quote
Image              /assets/brand/hw-6205-ball-bearing.png

Only add technical specifications that have been verified. Leave price
undefined when the product requires a quotation; the interface will
display Request a Quote.

Example product structure:
{
  id: 'HW-BR001',
  slug: 'deep-groove-ball-bearing-6205',
  name: 'Deep Groove Ball Bearing 6205',
  category: 'bearing',
  description: 'Contact the workshop for availability, verified specifications and pricing.',
  currency: 'INR',
  images: ['/assets/brand/hw-6205-ball-bearing.png'],
  sku: 'HW-BR001',
  technicalSpecifications: {
    'Bearing Type': 'Deep Groove Ball Bearing',
    Model: '6205',
  },
  available: true,
  featured: true,
}
The available field controls whether the product can be enquired about
in the UI. It should reflect confirmed availability; it is not an
inventory-management system.
Main routes
  Path                      Page
  /                       Homepage
/shop                   Product catalogue
/shop/:category         Catalogue filtered by category
/product/:slug          Product details
/custom                 Custom component enquiry
/cart                   Enquiry cart
/about                  About the workshop
/services               Workshop services
/contact                Contact information
/faq                    Frequently asked questions
/privacy                Privacy policy
/terms                  Terms of service
/shipping               Shipping policy
/returns                Returns policy
/refunds                Refunds policy
/cancellation           Cancellation policy
/custom-design-policy   Custom component / submitted-file policy
*                       Not-found page
Enquiry workflow
The website supports an enquiry workflow rather than an automatic
checkout:
1. A visitor browses the catalogue and opens a product.
2. The visitor chooses a quantity and enters any requested
   specifications.
3. The visitor adds the item to the enquiry cart or starts a direct
   WhatsApp enquiry.
4. The site prepares a message containing the selected product and
   requirements.
5. The workshop confirms availability, technical details, final price,
   and delivery arrangements directly with the customer.
A cart submission or WhatsApp message is an enquiry request, not an
order confirmation. Do not describe payment as being collected
automatically unless a payment integration is implemented and verified.
Custom component enquiries
The custom component page is intended for visitors who need a
non-catalogue or specially manufactured component. It can collect
information such as component name, material, dimensions, tolerance,
application, quantity, additional requirements, and an uploaded drawing
where upload integration is configured.

Do not claim a manufacturing process, material capability, tolerance
capability, or production lead time unless the workshop has confirmed
it.
Brand and design configuration
The central brand configuration is in:
src/config/site.ts
The visual design tokens are in:
src/styles/tokens.css
Update the central configuration and tokens rather than scattering brand
names, contact details, or design values throughout components.

The current temporary brand name is Mechanical Hardware Workshop.
Replace it with the final registered or approved business name when
confirmed.
Assets
Static public assets are served from the public/ directory and
referenced with root-relative paths. For example:
public/assets/brand/hw-6205-ball-bearing.png
is referenced in the application as:
/assets/brand/hw-6205-ball-bearing.png
Keep product photographs, workshop branding, favicon files, and social
preview images relevant to the hardware business. Remove or replace
remaining apparel, garment, and AYUM-specific assets only after checking
that no current page references them.
Sitemap and SEO
The sitemap is generated by:
npm run generate:sitemap
The production build runs sitemap generation before TypeScript and Vite
build steps. Set VITE_SITE_URL to the actual deployed canonical URL in
the Vercel environment. Review public/sitemap.xml after the first
production build to ensure it no longer contains the old AYUM domain or
apparel product URLs.
Deployment to Vercel
1. Push this project to its own GitHub repository, separate from the
   original AYUM repository.
2. Import the new repository into Vercel.
3. Use the following build settings:
     Setting            Value
     Framework preset   Vite
   Root directory     ./
   Install command    npm install
   Build command      npm run build
   Output directory   dist
4. Add the required environment variables in Vercel Project Settings.
   Keep server-only credentials out of VITE_ variables.
5. Deploy and test the homepage, category pages, product detail page,
   cart, WhatsApp link, custom component enquiry, and mobile layout.
6. Set VITE_SITE_URL to the final production URL and redeploy if it
   changes.
Review vercel.json and the serverless upload endpoint before
deployment to confirm that rewrites, headers, and upload configuration
match the current application.
Current limitations and follow-up work
- The product catalogue is static and maintained in source code.
- There is no customer account system or production product database.
- There is no integrated online payment or automated order fulfilment.
- WhatsApp is the manual customer communication and quotation channel.
- Product prices and most technical specifications must be supplied
  and verified by the workshop.
- Cloudinary upload functionality requires valid server-side
  credentials and correct production-origin configuration.
- Legacy AYUM apparel tests need to be updated to test the current
  hardware product and custom component enquiry journeys.
- Replace any remaining AYUM-specific copy, links, metadata, assets,
  and sitemap entries before treating the site as fully rebranded.
Future development
Possible future enhancements include a product-management backend,
inventory tracking, customer accounts, payment integration, quotation
management, and automated order processing. These are future
possibilities, not features currently provided by this V1 website.