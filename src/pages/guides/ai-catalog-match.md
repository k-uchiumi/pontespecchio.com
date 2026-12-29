---
layout: ../../layouts/Guide.astro
title: How to use AI Catalog Match
description: Install Pontespecchio AI Catalog Match, choose products, run a check and read the results. Includes what each result means and what to check in Shopify.
lead: Pick your products, run a check, and see what matches and what doesn’t. Here’s everything you need.
path: /guides/ai-catalog-match
updated: 2026-12-29
---

## Run your first check

1. Install **Pontespecchio AI Catalog Match** from the [Shopify App Store](https://apps.shopify.com/ai-catalog-match), then open it from your Shopify admin.
2. Click **Select products** and choose up to 20 products. Your selection is saved, so you only do this once.
3. Click **Run check**. The results page opens and updates by itself while the check is running.

![The app's home page, with six selected products and a list of recent checks](/images/guide/select-products.webp)

To see an earlier result, find it under **Recent checks** and click **Open**.

If you aren't sure where to start, choose products with several options, products made or edited by another app, and bundles.

## Read the results

![A results page with a notice about the store and notes for two products](/images/guide/check-results.webp)

**About your store** appears when something affects the whole store. **Products** lists each product that has something to look at. A product with nothing to report isn't listed.

Under each product, the results are grouped by where the app looked:

- **Your store's agent endpoint** is where an agent reads products directly from your store, using the Universal Commerce Protocol (UCP).
- **Shopify Catalog** is where agents look for products across Shopify stores.

The app compares both with your product setup in Shopify. It tells you where something differs, but it doesn't display the other side's titles, prices or option values.

If everything matches, you'll see "Nothing to review: everything we looked up matches your store."

## What each result means

A difference isn't necessarily a mistake. Shopify Catalog may organize product information automatically, so use this table to decide what's worth a look.

| Result | What it means and what to check |
| --- | --- |
| Not found | The variant is available in your store but wasn't returned. Check that the product is published to your online store or a Hydrogen or headless channel. |
| Not shown | The variant wasn't returned, and it's out of stock in your store. That may be the reason. |
| Listed as more than one product | The product's variants are spread over several listings. Check whether a feature or app combines several products into one listing. |
| Option names don't match your store | An option you set up wasn't there under the same name, or the number of options differs. Check for apps that create products or add options, and keep option names consistent. |
| Number of option values doesn't match your store | The option is there, but with a different number of values. Only values used by a variant are counted. |
| Bundle status doesn't match your store | One side treats the product as a bundle and the other doesn't. Check whether you build bundles with an app or a theme customization. |
| Shopify Catalog requirement to check | The product has no image, has a price of 0, isn't published to your online store, or is hidden from search engines. |
| Not active, so it wasn't looked up | The product is a draft, archived or unlisted. Make it active if you want to check it. |
| Couldn't be checked this time | The lookup didn't finish. Run the check again later. |

### Your store wasn't found in Shopify Catalog

None of the products in the check appeared in Shopify Catalog. Stores aren't included while they're password protected, in development mode, B2B-only or below the Starter plan. New or recently changed stores can take a while to appear.

In your Shopify admin, go to **Sales channels > Agentic > Sources > Shopify Catalog** to see whether your store is eligible.

### Your store's agent endpoint isn't available

The app couldn't read your store's endpoint, so it compared your products with Shopify Catalog only. The storefront may be password protected, or the endpoint may not be turned on for your store.

## After you make a change

Edit the product in Shopify, then run another check. The app never edits products for you. Allow some time before you check again, because changes can take a while to reach Shopify Catalog.

## Turn on the weekly check

The weekly check is part of the Basic plan.

1. Open **Settings** and click **Upgrade plan**. Shopify's plan page opens. Choose **Basic**.
2. Back in **Settings**, select **Run a weekly check on my monitored products**.
3. Check the email address, then click **Save**.

![The app's settings page, showing the plan, the weekly check and the monitored products](/images/guide/settings.webp)

Monitored products are the same list you chose on the home page. Changing one changes the other.

You get an email only when the weekly check finds a difference that wasn't in the previous one. The first weekly check has nothing to compare with, so it reports every difference it finds.

To stop, clear the checkbox and save. Moving back to the Free plan also turns it off.

## Plans and limits

| Plan | What's included |
| --- | --- |
| Free, $0 | 10 manual checks per month, up to 20 products per check |
| Basic, $9.99 per month | 10 manual checks per day, up to 20 products per check, and the weekly check with email |

Monthly and daily counts reset on UTC time.

One check covers up to 250 variants in total. If your selection has more than that, the check ends with "Couldn't be completed". Choose fewer products and run it again.

## Uninstall

Uninstall the app from your Shopify admin. Your check history and settings are deleted. The [privacy policy](/privacy/ai-catalog-match) lists what the app reads and stores.
