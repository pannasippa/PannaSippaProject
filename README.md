# Panna Sippa

Static storefront for **Panna Sippa**.

**Wisdom in every creation !**

This repository is the live site for [pannasippa.com](https://pannasippa.com), hosted with GitHub Pages.

## What is included

- Single-page shop
- Cleaned logo with the Gemini mark removed
- Brand-safe product images only
- Shopping bag saved in the browser
- Product options chosen before adding to the bag
- Orders sent to WhatsApp: `+91 96571 80690`
- Enquiry and waitlist forms wired to Salesforce Web-to-Lead
- Shipping, returns, and privacy pages

## Preview locally

```bash
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Order flow

1. Customer adds products to the bag.
2. **Order on WhatsApp** opens a prefilled message to `+91 96571 80690`.
3. Availability, shipping, and payment are confirmed in chat.

## Salesforce

The enquiry form posts to:

`https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00DgL00000oVIIP`

Fields: first name, last name, mobile, email, lead source `Web`.
