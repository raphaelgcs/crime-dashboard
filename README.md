# Crime Dashboard

Search street-level crime around UK postcodes, using data.police.uk for crimes and getthedata.com for postcode lookups.

## Running it

Needs Node 22.12 or later.

```sh
npm install
npm run dev
npm test
```

The tests cover the pure logic: postcode parsing, month ranges, reading and writing the URL, and counting. There are no component or API tests. Mocked API responses were ruled out, and tests that call the live APIs would be slow and flaky.

## Trade-offs

**The URL is the only search state.** The form writes to the query string and the data fetching reads from it, so sharing a link, reloading and the back button all behave the same. For a single page I didn't want React Router, so the URL sync is a small hook of my own instead of a well-known library.

**Police requests run 4 at a time.** The API throttles bursts, and its throttled responses have no CORS headers, so the browser only sees "Failed to fetch". Firing everything at once lost 14 of 36 months in testing. With the cap, the same search loads fully, but bigger searches are slower: 3 postcodes over 12 months takes about 20 seconds.

**Nearby postcodes can count the same crime twice.** The API returns crimes within about a mile of a point, so close postcodes overlap. I kept one row per postcode so the postcode filter stays accurate, which means the total can include duplicates.

**Pagination instead of virtualisation.** Only 50 rows are rendered at a time, which keeps 50,000+ crimes fast without another dependency. The cost is that Previous and Next are clumsy across hundreds of pages, so filtering is the real way to get around.

### What I'm not happy with

The search defaults to the current month, as the brief asks, but the police API publishes data two to three months late, so the first search almost always comes back empty. The app explains why, but I'd rather default to the latest published month, which the API exposes at `/crime-last-updated`. I stuck to the brief instead.
