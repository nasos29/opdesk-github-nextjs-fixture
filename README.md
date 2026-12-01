# opdesk-github-nextjs-fixture

Public OpDesk hard-test fixture: a small Next.js App Router demo shop.

This is **not** a production application. Do not confuse it with any real site.
It exists so OpDesk can diagnose and open a pull request against a planted bug.

## Check

```bash
npm test
```

Expected on a clean tree: `formatPrice(1990) === "19.90"`.
The homepage (`app/page.js`) shows that price for the demo product.
