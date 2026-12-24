# Migrating from API v1

API v1 is built around the device: you give it a UDID, and it gives you that device's data. API v2 is built around the organization. So a program that moves to v2 has to change how it finds its sensors, as well as how it reads them. This page lists the departures from v1.

## Data you can reach

You cannot use the v2 API to access your personal sensors. v2 can only access content bound to an organization. The same goes for the [test devices](/rest-api). Keep using API v1 for those. See [Access control](/rest-api/v2/organizations-and-access#access-control).

A sensor's ID in v2 is the same as its UDID in v1. What changes is where to find it: under its organization, at `/v2/orgs/{org}/sensors`, instead of at `/v1/devices/{id}`.

## Auth

v1 takes the API key in a URL parameter called `key`. v2 takes it as a bearer token (`Authorization: Bearer <key>`) and in no other way; a v2 request that passes `?key=` returns HTTP 401. See [Auth](/rest-api/auth).

## Readings

For endpoints that return readings:

- `group_by` is renamed to `rollup`. See [Rollups](/rest-api/v2/metrics-and-readings#rollups).
- `begin` is required.
- The timestamps of time buckets are the _beginning_ of the bucket, instead of the end. Correspondingly, `begin` and `end` are now the inclusive and exclusive bound, respectively.
- `param` (for "parameter") is now called `metric`, and metrics use plain names instead of the raw device codes: `co2` instead of `rco2`, `pm25` instead of `rpm25c`, `temperature` instead of `rtemp`, `humidity` instead of `rhumid`. See [Metric names](/rest-api/v2/metrics-and-readings#metric-names).
- `rtvoc` is no longer available. Use `tvoc`.
- `span` and `source` are no longer present. With `rollup`, each point covers exactly one bucket; without it, points are the readings as the sensor reported them.
- Points are returned in ascending order by time, so the first page contains the earliest data.
- `limit` is not supported for readings. Pagination uses `page.next_cursor` instead of `_links.next`. See [Paging](/rest-api/v2/requests-and-responses#paging).
- Averages use the building's time zone. There is no `time_zone` parameter, so this currently can't be overridden.
- Returned timestamps use RFC 3339 with the UTC offset of the building's time zone, not UTC. See [Timestamps](/rest-api/v2/metrics-and-readings#timestamps).
- `aqi` is no longer available.
- Query parameters that control the units aren't supported. Quantities are returned in your account's preferred units. See [Units](/rest-api/v2/metrics-and-readings#units).

## Batch requests

Be careful with the word "batch", because it means something different in each version. In v1, `POST /v1/batch` bundles several unrelated API requests into a single HTTP request. In v2, a batch endpoint such as `GET /v2/orgs/{org}/sensors/batch` returns a fixed set of sensors by ID: exactly the sensors that were asked for, in the same order.

If you used v1's batch to read many sensors at once, v2 has endpoints that do this directly. `GET /v2/orgs/{org}/sensors/readings` returns readings from every sensor in your organization (or every sensor under one building, floor, or space), and `GET /v2/orgs/{org}/sensors/batch/readings` returns readings from up to 100 sensors by ID.
