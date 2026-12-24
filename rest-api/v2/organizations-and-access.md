# Organizations and Access

## Organizations and `me`

Everything owned by an organization lives under `/v2/orgs/{org}/`. There is no bare `/v2/sensors`. `{org}` is either `me` (the home organization of the authenticated API key) or the organization's ID, so `/v2/orgs/me/sensors` lists your sensors without you having to know your organization's ID.

`GET /v2/orgs/{org}` returns metadata about the organization: its ID and its name. If `{org}` is anything other than `me` or a UUID, HTTP 400 is returned, and the error names `org`.

## IDs

[UUIDs](https://en.wikipedia.org/wiki/Universally_unique_identifier) are the only identifiers in paths and references. They're case-insensitive and may be submitted with or without intermediate dashes (`46048117-86a7-488e-9c58-708f3470ee11` and `4604811786a7488e9c58708f3470ee11` are both OK).

Note that a sensor's ID is not its serial number.

Codes (building, floor, space) are human keys, chosen by whoever set up the building. They appear in references for convenience, but a code can't be used anywhere that an ID is expected.

## Buildings, floors, and spaces

A sensor can be placed in a building, or in a floor or a space inside a building. Two properties of the sensor tell you where it is:

- `parent`: the entity that the sensor is placed in, such as a space.
- `ancestors`: every entity above the sensor. It is root first and ends with the parent.

References are objects, never bare `*_id` strings: `{"id", "type", "code"}`. That's enough information to identify an entity within an organization, with a bit of extra metadata for convenience.

- `id`: the entity's ID.
- `type`: always present. One of `building`, `floor`, `space`, `hvac_equipment`, or `ext`. `ext` is an entity imported from another system, whose kind Kaiterra doesn't model.
- `code`: the entity's code, which is unique among the entities that share a parent. For an `ext` entity it may be empty.

A reference never carries anything beyond these three properties.

To get all of the sensors under a building, floor, or space, pass its ID as `ancestor`. This can be the `id` of any ancestor of the sensor, not just its parent.

## Access control

An API key can only access content that belongs to its own organization. A request for anything else gets one of two responses, and they mean different things:

- 403 says "this exists, and you can't access it."
- 404 says "this does not exist, or you're not allowed to know whether it exists."

A request to an organization that the API key can't access, such as `/v2/orgs/{another org's ID}/sensors`, returns 403. (Far more often than not, this means that someone got their API keys mixed up.) An API key that doesn't belong to any organization also gets 403.

A request for a sensor that exists, but isn't in your organization, returns 404. As far as your organization is concerned, that sensor does not exist.

Sensors that haven't been added to an organization can't be accessed with API v2 at all. Use [API v1](/rest-api/v1) for those.

Within your organization, an API key can access the sensors in the buildings that its user account has access to.

## Regions

Each organization has a home region, which is where its data is stored. If a request is not made against the organization's home region, the response is a `308` redirect to the home region, with the full URL in the `Location` header. Repeat the request there, with the same credentials.
