# REST API overview

The Kaiterra API allows your programs to access the air quality data reported by your [Sensedge](https://www.kaiterra.com/sensedge), [Sensedge Mini](https://www.kaiterra.com/sensedge-mini), or other device.

## API versions

There are two versions of the API. Both are served from `api.kaiterra.com`, and the same API key works with both.

| Version | Base URL | Reference |
| --- | --- | --- |
| API v2 (beta) | `https://api.kaiterra.com/v2` | [API v2 reference](/rest-api/v2) |
| API v1 | `https://api.kaiterra.com/v1` | [API v1 reference](/rest-api/v1) |

API v2 works with the sensors in your organization: you can list them, and retrieve readings from many of them at once, optionally filtering by building, floor, or space. Note that v2 is in beta, and may change before release.

API v1 retrieves data from one device at a time, by its Unique Device ID (UDID). It's also the only way to access devices that haven't been added to an organization. If you already use API v1, see [Migrating from API v1](/rest-api/v2/migrating-from-v1).

[Auth](/rest-api/auth) applies to both versions. Each version's guide pages are listed in the sidebar, next to its reference.

## Getting started

1. Get an API key. [Auth](/rest-api/auth) explains how to generate one, and how to pass it to each version of the API.

2. Make your first API v2 request: list the sensors in your organization with `GET https://api.kaiterra.com/v2/orgs/me/sensors`.

3. Make your first API v1 request: read a device's latest reading with `GET https://api.kaiterra.com/v1/devices/{id}/top`.

   - Find the UDIDs for your Kaiterra devices in the device's settings (Sensedge) or in the Kaiterra mobile app.

   - If you're a Postman user, you can try out API v1 using our public [Demo workspace](https://www.postman.com/kaiterra/workspace/demo). Note that you'll need to [create a Postman environment](https://learning.postman.com/docs/sending-requests/environments/managing-environments/) with a variable called `api-key` (set to your Kaiterra API key) to try the examples in the collection.

   - Don't have any Kaiterra devices yet? Feel free to use our test devices with API v1 -- the ones with IDs beginning with "00000000-" -- to get familiar with the API:

     1. `00000000-0031-0101-0000-00007e57c0de` is a test Sensedge

     2. `00000000-0001-0101-0000-00007e57c0de` is a test Laser Egg
