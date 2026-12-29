# Bitcoinionaire open data

**Which luxury companies take crypto, and on what terms.** Read on each company's own website, with the date and a link for every row.

Read it as a page: https://bitcoinionaire.github.io/

**New, 29 December 2026**

- **[A free API](https://bitcoinionaire.github.io/api.html)**, no key: `api/v1/companies.json`, `brands.json`, `terms.json` and `house-price-in-bitcoin.json`. [OpenAPI description](https://bitcoinionaire.github.io/openapi.json). [MCP server](mcp/) for AI assistants
- **[By coin](https://bitcoinionaire.github.io/coins.html):** [USDT](https://bitcoinionaire.github.io/usdt.html) · [USDC](https://bitcoinionaire.github.io/usdc.html) · [Ethereum](https://bitcoinionaire.github.io/ethereum.html) · [XRP](https://bitcoinionaire.github.io/xrp.html) · [Solana](https://bitcoinionaire.github.io/solana.html) · [Dogecoin](https://bitcoinionaire.github.io/dogecoin.html) · [Litecoin](https://bitcoinionaire.github.io/litecoin.html)
- **[How many Bitcoin does a house cost?](https://bitcoinionaire.github.io/house-price.html)** 2015 to 2026, with a chart. `house-price-in-bitcoin.csv`, CC BY 4.0
- [Which auction houses take Bitcoin, sale by sale](https://bitcoinionaire.github.io/auctions.html). 27 houses read, nine take crypto.

**Tables by trade:** [brands A to Z](https://bitcoinionaire.github.io/brands.html) · [car dealers](https://bitcoinionaire.github.io/cars.html) · [private jets](https://bitcoinionaire.github.io/jets.html) · [yachts](https://bitcoinionaire.github.io/yachts.html) · [watches](https://bitcoinionaire.github.io/watches.html) · [hotels and villas](https://bitcoinionaire.github.io/hotels.html) · [jewelry](https://bitcoinionaire.github.io/jewelry.html) · [auction houses](https://bitcoinionaire.github.io/auctions.html) · [refund calculator](https://bitcoinionaire.github.io/refund.html)

[Does It Take Bitcoin? 120 luxury names, answered](https://bitcoinionaire.com/does-it-take-bitcoin/). 26 say yes, 21 in part, 4 no, and 69 do not mention it.

**A change since version 6 of the payment terms:** on 29 December 2026 Limitless Sky rewrote its refund rule. It returns the same number of coins only for USDC and USDT; for Bitcoin and Ether it returns the value on the day.

| File | What it holds | Terms of use |
|---|---|---|
| `crypto-payment-terms-2026-12-v6.csv` | 69 companies: fee, what a refund is paid in, how long the price is held, limits, identity checks | CC BY 4.0 |
| `lookup.csv`, `lookup.json` | 254 companies: name, website, status, date checked, link to the entry | Free to use with credit and a link to the Index. Not for resale |
| `brand-answers-2026-12-29.csv` | 120 famous luxury names, A to Z: does it take crypto? yes, in part, no, or no mention, with the page we read | Free to use with credit and a link. Not for resale |
| `auction-crypto-terms-2026-12-29.csv` | 27 auction houses, with Christie’s 20 sets of conditions one by one: does it take crypto, which coins and wallets, what part of the price, when the rate is fixed | Free to use with credit and a link. Not for resale |
| `car-dealers-crypto-2026-12-27.csv` | 44 US Lamborghini showrooms and the ten Ferrari dealers that BitPay named in 2023: does the website say it takes crypto? | Free to use with credit and a link. Not for resale |

**Reading the status.** `verified`: the company says on its own site that it takes crypto. `unverified`: we found no current statement there, which is not a refusal. `indirect`: only through a third party.

**An empty field means we found no published statement.** It does not mean that there is no fee or no refund. Terms change, so follow the link before you rely on a row.

**Licence.** The payment-terms table up to version 6 is under CC BY 4.0 and stays that way. Later versions may be quoted and charted with credit, but not resold or repackaged as a data product. Full terms: https://bitcoinionaire.com/license/

**Credit:** Bitcoinionaire, The Vetted Index, https://bitcoinionaire.com/vetted-index/, with the date.

No company can pay to be listed or to change an entry. Corrections: info@bitcoinionaire.com
