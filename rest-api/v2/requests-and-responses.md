# Requests and Responses

## Lists and batch lookups

There is one envelope for every list: `{"items": [...], "page": {...}}`. `page` is always present, even if `items` is empty, or if this is the last page.

There are two ways to ask for sensors, and the distinction between them is subtle:

- **List with filters.** `GET /v2/orgs/{org}/sensors` selects sensors by filter conditions, such as `ancestor`. If you query for sensors by a building, and the building is empty, you get zero sensors back, not an error.
- **Batch.** `GET /v2/orgs/{org}/sensors/batch` returns a fixed set of sensors, by ID. On success, the response has exactly the number of IDs that were passed in, in the same order. This means duplicates, or non-existent sensors, or sensors that the client does not have access to, are all errors.

So, `/sensors` uses filter semantics, and `/sensors/batch` uses batch semantics. This is also why `/sensors` can't be filtered by ID: it would be weird to query for a bunch of sensors by ID and only get back some of them.

A batch lookup returns `{"items": [...]}` with no `page`, since the request already fixes the number of items. The exception is `/sensors/batch/readings`, which is paginated because readings can be large. Its reference describes how the IDs are spread across pages.

## Paging

There are two types of collections:

- **Resource collections**. Each item is identified by its ID, and items are individually addressable. Sensors are a resource collection.
- **Time series**. Each item is a **point** within a **series**. Readings are time series.

**All endpoints that return collections are paginated, without exception.** (A batch lookup returns a fixed set of items, which is not a collection in this sense.)

Collections support one or both of these kinds of pagination:

- Cursor-based. Default. Always supported.
- Limit-based. Activated by specifying the query parameter `limit`. Only available for resource collections. Useful for building a UI with pages.

### Cursor-based

For responses that span more than one page, the server returns `page.next_cursor`, which the client passes to the next request as `cursor` in the query string. If the client does this in a loop (until `next_cursor` is `null`), no duplicates will be returned, and the first item in the next response will always be the one immediately after the last item in the previous response.

Subsequent requests must use the same query string, apart from `cursor` itself. (The order of the parameters doesn't matter.) Otherwise, HTTP 400 is returned, and the error names `cursor`. Essentially, all cursors contain a fingerprint of the first request that was made.

Cursors are intentionally opaque, to allow us to change their internal details in the future. A cursor returned by the API is valid for the next request only; there's nothing else to be done with it. Clients shouldn't save cursors. Retrying the same request with the same cursor again is valid, but might be slow in some cases.

A response with an empty `items` array DOES NOT imply that there is no data remaining! The same goes for a page of sensors that have no readings. The server may, at its own discretion, return an empty result if the query took too long. The collection is finished when `next_cursor` is `null`, and not before.

### Limit-based

Specify limit-based paging by setting the `limit` query parameter. Valid values are from 1 to 250. For subsequent pages, include `offset` (this is an item count, not a page count). `limit` and `offset` cannot be combined with `cursor`.

The response's `page` object carries `total`, which is the total number of items. The number of pages is of course `ceil(total / limit)`. There is no `page.next_offset` -- the next offset should be chosen when the user of your UI clicks to the next page (or any other page). If all you want to do is to get all items in the collection, use cursor-based pagination.

Note that **the size of the collection can change between requests**; the latest response carries its current size. As a concession, requesting an offset beyond the end of the collection is not an error; instead, an empty `items` list is returned, along with the new size.

### Page size

The size of each page is _intentionally not specified_ and can change at any time! **Clients must not assume anything about the page size**, other than a minimum:

- For resource collections, a cursor page will always have at least 100 items, unless it's the last page.
- For time series, the page size refers to the number of points in a single series. This will always be at least 2,400. The number of series isn't limited, so a response containing 10 series, for example, could return up to 24,000 points in a single page.

## Expanding responses

`expand=a,b` adds named optional properties to each item in the response. All expansions are parameterless (they're either expanded or they're not), and none are time series. For example, sensors have `latest`, the most recent reading of each metric, where each series has just one point. See [Metrics and Readings](/rest-api/v2/metrics-and-readings).

An `expand` value that the endpoint doesn't know returns HTTP 400.

## Errors

Every error response is an [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) Problem Details document, served with `Content-Type: application/problem+json`. The standard gives a client one rule for every error: parse the body as this document.

```json
{
    "type": "about:blank",
    "title": "Bad Request",
    "status": 400,
    "instance": "urn:kaiterra:request:a1b2c3d4e5f6",
    "errors": [
        { "parameter": "limit", "detail": "must be between 1 and 250" }
    ]
}
```

The standard's five members and what we do with them:

- `type`: a URI naming the kind of problem. Always `about:blank` here, which means "the status code is the whole story".
- `title`: the HTTP reason phrase.
- `status`: the HTTP status, repeated so that a body pasted into a ticket or stored in a log without its headers still says what happened.
- `detail`: the error's message, when there is one. It's written for a person to read, and it's not for clients to parse.
- `instance`: a URI identifying this specific occurrence, in the form `urn:kaiterra:request:<id>`. Always present. Quote it when contacting support.

Field-level errors go in one more member, `errors`, which follows the RFC's own example. It is present only on a 400 or 404 that has field-level information; most errors do not. `errors` is an array, and each entry takes one of two forms:

- `{"detail", "parameter"}` for a problem with a query or path parameter, where `parameter` is the parameter's name.
- `{"detail", "pointer"}` for a problem in the request body, where `pointer` is a [JSON Pointer](https://www.rfc-editor.org/rfc/rfc6901) in URI fragment form, such as `#/items/2/parent/id`.

One entry carries one of `pointer` or `parameter`, never both.

These are the statuses that API v2 returns for a failed request:

- `308 Permanent Redirect`: the request was not made against the organization's home region. See [Regions](/rest-api/v2/organizations-and-access#regions).
- `400 Bad Request`: the request is malformed. If the problem is with specific parameters, `errors` names each one. Otherwise there is only a `detail`, as when a request carries more than one kind of credential.
- `401 Unauthorized`: missing or invalid credentials. See [Auth](/rest-api/auth).
- `403 Forbidden`: the credential belongs to another organization, or to no organization. See [Access control](/rest-api/v2/organizations-and-access#access-control).
- `404 Not Found`: a sensor that was requested by ID doesn't exist, or isn't in your organization. See [Access control](/rest-api/v2/organizations-and-access#access-control). A list whose filters match nothing is a `200` with empty `items`, never a `404`.
- `500 Internal Server Error`: a fault on our side. There is no `detail`, because internal error text never leaves our servers. The `instance` is how we find the error in our logs, so please include it when contacting support.
