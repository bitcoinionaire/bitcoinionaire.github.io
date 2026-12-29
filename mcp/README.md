# Does it take Bitcoin? An MCP server

A small server that lets an AI assistant look up whether a luxury company says, on its own website, that it takes crypto. One file, no dependencies, no key. It reads the [free API](https://bitcoinionaire.github.io/api.html) and sends nothing about you to us.

**Tools**

- `does_it_take_crypto`: the answer for one company, with the date we checked and the source
- `crypto_payment_terms`: fee, refund rule and price hold, where the seller publishes them
- `list_companies`: companies in one trade that say they take crypto

**Install** (Node 18 or later). Download [does-it-take-bitcoin.mjs](does-it-take-bitcoin.mjs), read it, and add this to your client's settings:

```json
{
  "mcpServers": {
    "does-it-take-bitcoin": {
      "command": "node",
      "args": ["/path/to/does-it-take-bitcoin.mjs"]
    }
  }
}
```

The code is under the MIT licence. The data is free to use with credit to Bitcoinionaire and a link, and is not for resale.

Corrections: info@bitcoinionaire.com
