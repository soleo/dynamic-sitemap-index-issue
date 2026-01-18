
# Dynamic Sitemap Index Issue Reproduction

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app). It demonstrates an issue with generating a dynamic sitemap index using the built-in sitemap generation feature.

## Impacted Versions

- Next.js 16.1.x (Tested up to 16.1.3)

## Bug Reproduction Steps

This project demonstrates an issue where `sitemap.xml` index fails to generate correctly.

### Steps to Reproduce:

1. Install dependencies and start the development server:
   ```bash
   npm install && npm run dev
   ```
   This starts the application at `http://localhost:3000`

2. Visit `http://localhost:3000/sitemap.xml`
   - **Expected**: Should display a sitemap index with links to `pages.xml`
   - **Actual**: Shows a 404 page instead

3. Visit `http://localhost:3000/sitemap/pages.xml`
   - **Result**: Single sitemap for pages is generated correctly


## Additional Information

- [https://github.com/vercel/next.js/issues/77304](https://github.com/vercel/next.js/issues/77304) - Original issue tracking this bug for Nextjs 15.2.3