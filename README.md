# Bitcoinionaire open data

**Which luxury companies take crypto, and on what terms.** Read on each company's own website, with the date and a link for every row.

Read it as a page: https://data.bitcoinionaire.com/

**New, 30 December 2026**

- 43 sellers added to the register. It now holds 214 that say they take crypto. New tables: [gold and silver dealers](https://data.bitcoinionaire.com/gold.html) and [property](https://data.bitcoinionaire.com/property.html)

**New, 29 December 2026**

- **[A free API](https://data.bitcoinionaire.com/api.html)**, no key: `api/v1/companies.json`, `brands.json`, `terms.json` and `house-price-in-bitcoin.json`. [OpenAPI description](https://data.bitcoinionaire.com/openapi.json). [MCP server](mcp/) for AI assistants
- **[By coin](https://data.bitcoinionaire.com/coins.html):** [USDT](https://data.bitcoinionaire.com/usdt.html) · [USDC](https://data.bitcoinionaire.com/usdc.html) · [Ethereum](https://data.bitcoinionaire.com/ethereum.html) · [XRP](https://data.bitcoinionaire.com/xrp.html) · [Solana](https://data.bitcoinionaire.com/solana.html) · [Dogecoin](https://data.bitcoinionaire.com/dogecoin.html) · [Litecoin](https://data.bitcoinionaire.com/litecoin.html)
- **[How many Bitcoin does a house cost?](https://data.bitcoinionaire.com/house-price.html)** 2015 to 2026, with a chart. `house-price-in-bitcoin.csv`, CC BY 4.0
- [Which auction houses take Bitcoin, sale by sale](https://data.bitcoinionaire.com/auctions.html). 27 houses read, nine take crypto.

**Tables by trade:** [brands A to Z](https://data.bitcoinionaire.com/brands.html) · [car dealers](https://data.bitcoinionaire.com/cars.html) · [private jets](https://data.bitcoinionaire.com/jets.html) · [yachts](https://data.bitcoinionaire.com/yachts.html) · [watches](https://data.bitcoinionaire.com/watches.html) · [hotels and villas](https://data.bitcoinionaire.com/hotels.html) · [jewelry](https://data.bitcoinionaire.com/jewelry.html) · [gold and silver](https://data.bitcoinionaire.com/gold.html) · [property](https://data.bitcoinionaire.com/property.html) · [auction houses](https://data.bitcoinionaire.com/auctions.html) · [refund calculator](https://data.bitcoinionaire.com/refund.html)

[Does It Take Bitcoin? 130 luxury names, answered](https://bitcoinionaire.com/does-it-take-bitcoin/). 28 say yes, 22 in part, 5 no, and 75 do not mention it.

**A change since version 6 of the payment terms:** on 29 December 2026 Limitless Sky rewrote its refund rule. It returns the same number of coins only for USDC and USDT; for Bitcoin and Ether it returns the value on the day. On 30 December 2026 Villiers Jets told us that its page had been wrong, and corrected it: it refunds a deposit in Bitcoin at the rate on the day of the refund, not the original number of coins.

| File | What it holds | Terms of use |
|---|---|---|
| `crypto-payment-terms-2026-12-v6.csv` | 69 companies: fee, what a refund is paid in, how long the price is held, limits, identity checks | CC BY 4.0 |
| `lookup.csv`, `lookup.json` | 297 companies: name, website, status, date checked, link to the entry | Free to use with credit and a link to the Index. Not for resale |
| `brand-answers-2026-12-30.csv` | 130 famous luxury names, A to Z: does it take crypto? yes, in part, no, or no mention, with the page we read | Free to use with credit and a link. Not for resale |
| `auction-crypto-terms-2026-12-29.csv` | 27 auction houses, with Christie’s 20 sets of conditions one by one: does it take crypto, which coins and wallets, what part of the price, when the rate is fixed | Free to use with credit and a link. Not for resale |
| `car-dealers-crypto-2026-12-27.csv` | 44 US Lamborghini showrooms and the ten Ferrari dealers that BitPay named in 2023: does the website say it takes crypto? | Free to use with credit and a link. Not for resale |

**Reading the status.** `verified`: the company says on its own site that it takes crypto. `unverified`: we found no current statement there, which is not a refusal. `indirect`: only through a third party. Companies that refuse in writing are in the table of famous names, marked `no`.

**An empty field means we found no published statement.** It does not mean that there is no fee or no refund. Terms change, so follow the link before you rely on a row.

**Licence.** The payment-terms table up to version 6 is under CC BY 4.0 and stays that way. Later versions may be quoted and charted with credit, but not resold or repackaged as a data product. Full terms: https://bitcoinionaire.com/license/

**Credit:** Bitcoinionaire, The Vetted Index, https://bitcoinionaire.com/vetted-index/, with the date.

No company can pay to be listed or to change an entry. Corrections: info@bitcoinionaire.com
