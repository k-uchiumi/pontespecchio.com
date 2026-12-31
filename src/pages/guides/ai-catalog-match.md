---
layout: ../../layouts/Guide.astro
title: How to use AI Catalog Match
description: Install Pontespecchio AI Catalog Match, choose products, run a check and see which ones AI agents can find in Shopify Catalog. Includes what each result means and what to check in Shopify.
lead: Pick your products, run a check, and see which ones AI agents can find and what may keep the others out. Here’s everything you need.
path: /guides/ai-catalog-match
updated: 2026-12-31
---

## Run your first check

1. Install **Pontespecchio AI Catalog Match** from the [Shopify App Store](https://apps.shopify.com/ai-catalog-match), then open it from your Shopify admin.
2. Click **Select products** and choose up to 20 products. Your selection is saved, so you only do this once.
3. Click **Run check**. The results page opens and updates by itself while the check is running.

![The app's home page, with six selected products and a list of recent checks](/images/guide/select-products.webp)

To see an earlier result, find it under **Recent checks** and click **Open**.

If you aren't sure where to start, choose your best sellers and products with several options.

## Read the results

![A results page: how many products AI agents can see, a notice about the store, then warnings and notes for two products](/images/guide/check-results.webp)

The page opens with how many of your products AI agents can see, for example "5 of 6 products are visible to AI agents in Shopify Catalog". Products that aren't there are listed by name under **Not in Shopify Catalog**.

Only products with something to sell are counted. AI agents see only what can be bought, so sold-out products and variants aren't checked.

**About your store** appears when something affects the whole store. **Products** lists each product that has something to look at, with **Warnings** first, then **For reference**. A product with nothing to report isn't listed. If there's nothing at all, you'll see "Nothing to review in the products we checked."

The app looks up your products in Shopify Catalog and compares what it finds with your product setup in Shopify. It tells you where something differs, but it doesn't display the catalog's titles, prices or option values.

When a product isn't in Shopify Catalog and nothing in your product details explains why, the app says so and shows the product ID. Contact Shopify Support and include the product name and that ID.

## What each result means

A difference isn't necessarily a mistake. Shopify Catalog may organize product information automatically, so use these tables to decide what's worth a look.

### Warnings

| Result | What it means and what to check |
| --- | --- |
| Not in Shopify Catalog | The product or variant is available in your store but wasn't returned. Check that the product is published to your online store or a Hydrogen or headless channel. |
| Listed as more than one product | The product's variants are spread over several listings. Check whether a feature or app combines several products into one listing. |
| Shopify Catalog requirement to check | The product has no image, has a price of 0, isn't published to your online store, or is hidden from search engines. |
| The description is empty | Write a description, or add other fields such as tags or metafields to the description with the + button in channel mapping. Your product data in the store doesn't change. |
| A barcode is shared with another variant | Each barcode is normally a unique number. A shared barcode may be keeping the product out of Shopify Catalog. |
| Not active (draft, archived or unlisted), so it wasn't looked up | Make the product active if you want to check it. |

### For reference

| Result | What it means and what to check |
| --- | --- |
| No product category | Choosing a product category in the product editor helps AI agents understand what the product is. |
| Option names are shown differently | Shopify Catalog may tidy option names automatically. Check that your option names are consistent. |
| Empty fields that AI agents use | Vendor, product type, tags or barcode is empty. AI agents use these fields to tell products apart. |
| Can only be bought with a subscription | The product is set to be sold only with a subscription or other purchase option. An AI agent asked for a one-time purchase may not be able to buy it. |
| Can't be bought inside an AI agent's chat | Buyers are handed off to your store's checkout page to finish. Shopify doesn't publish the conditions, so the app can't tell why. |
| Bundle: not checked | The product is a bundle. Shopify Catalog doesn't pass bundle details, such as what's included, to AI agents yet, so the app doesn't check bundles. |

### Couldn't be checked

| Result | What it means and what to check |
| --- | --- |
| Couldn't be checked this time | The lookup didn't finish. Run the check again later. |

Results include links to the place in your Shopify admin where you can make the change, such as channel mapping or the Agentic page.

### Your store wasn't found in Shopify Catalog

None of the products in the check appeared in Shopify Catalog. Stores aren't included while they're password protected, in development mode, B2B-only or below the Starter plan. New or recently changed stores can take a while to appear.

In your Shopify admin, go to **Sales channels > Agentic > Sources > Shopify Catalog** to see whether your store is eligible.

### AI agents send buyers to your checkout to finish a purchase

None of the products the app found can be bought inside an AI agent's chat. Buyers who want them are handed off to your store's checkout page. Shopify doesn't publish the conditions, so the app can't tell why. The Agentic page in your Shopify admin shows your store's settings for AI agents.

## After you make a change

Edit the product in Shopify, then run another check. The app never edits products for you. Allow some time before you check again, because changes can take a while to reach Shopify Catalog.

## Turn on the weekly check

The weekly check is part of the Basic plan.

1. Open **Settings** and click **Upgrade plan**. Shopify's plan page opens. Choose **Basic**.
2. Back in **Settings**, select **Run a weekly check on my monitored products**.
3. Check the email address, then click **Save**.

![The app's settings page, showing the plan, the weekly check and the monitored products](/images/guide/settings.webp)

Monitored products are the same list you chose on the home page. Changing one changes the other.

You get an email only when the weekly check finds a new difference with Shopify Catalog that wasn't in the previous one. Warnings and notes about your product details, such as an empty description, don't send an email. The first weekly check has nothing to compare with, so it reports every difference it finds.

To stop, clear the checkbox and save. Moving back to the Free plan also turns it off.

## Plans and limits

| Plan | What's included |
| --- | --- |
| Free, $0 | 10 manual checks per month, up to 20 products per check |
| Basic, $9.99 per month | 10 manual checks per day, up to 20 products per check, and the weekly check with email |

Monthly and daily counts reset on UTC time.

One check covers up to 250 variants. Only the variants a check looks up count: those you can sell, in active products. If your selection has more, the app tells you how many when you click **Run check**, and the check doesn't start or count toward your limit. Choose fewer products and run it again.

## Uninstall

Uninstall the app from your Shopify admin. Your check history and settings are deleted. The [privacy policy](/privacy/ai-catalog-match) lists what the app reads and stores.
