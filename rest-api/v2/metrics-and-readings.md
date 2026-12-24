# Metrics and Readings

There are two shapes of queries for readings:

- **Time range.** Retrieves readings from a range of time, optionally averaging by hour, day, etc. Served by the `/readings` endpoints: `GET /v2/orgs/{org}/sensors/readings` and `GET /v2/orgs/{org}/sensors/batch/readings`. The readings are returned in each sensor's `readings` property.
- **Latest.** Retrieves the most recent reading of each metric reported by the sensor, however old it is. Served by `expand=latest` on the sensor endpoints, and returned in each sensor's `latest` property, where each metric has exactly one point. A metric whose latest reading is more than 24 hours older than the sensor's newest reading is left out, so a module that was removed stops appearing.

## Reading format

Readings are returned first as an array of metrics, with a series of points under each metric. (The sensor's other properties are omitted from this example.)

```json
{
    "items": [
        {
            "id": "018f0c3a-5b7e-7c1d-9a2b-3c4d5e6f7a8b",
            "name": "Lobby",
            "readings": [
                {
                    "metric": "pm25",
                    "units": "µg/m³",
                    "points": [
                        { "ts": "2025-03-01T09:00:00-05:00", "value": 12.5 },
                        { "ts": "2025-03-01T10:00:00-05:00", "value": 14 }
                    ]
                },
                {
                    "metric": "temperature",
                    "units": "C",
                    "points": [
                        { "ts": "2025-03-01T09:00:00-05:00", "value": 21.5 },
                        { "ts": "2025-03-01T10:00:00-05:00", "value": 22 }
                    ]
                }
            ]
        }
    ],
    "page": { "next_cursor": null }
}
```

In an analogy to row-major or column-major format, this format is "metric-major": each metric and its units are presented for the entire time range before the next metric arrives. This compresses better, and the units only have to be stated once.

Each series under `readings` or `latest` has the following properties:

- `metric`: The metric name, as in `pm25`, `co2`, `cct`, etc. These are listed in [Metric names](#metric-names).
- `units`: The units code that applies to every value in `points`. These are listed in [Unit codes](#unit-codes).
- `points`: The readings, in ascending order by time. Even if there's only one point, this is still an array.

Each point is one value of the metric, and the time at which it was measured:

- `ts`: The timestamp. See [Timestamps](#timestamps).
- `value`: A number.

A metric appears at most once per sensor, even if more than one of the sensor's modules measures it.

## Timestamps

All dates/times follow [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339) (a refinement of ISO 8601), which looks like `2025-03-01T09:00:00-05:00`. In requests, a time can be expressed in any valid offset from UTC, including `Z`. Fractional seconds are tolerated but ignored.

In returned timestamps, the offset from UTC comes from the time zone where the sensor lives, i.e. the building's configured time zone. Sensors that are not assigned to a building use UTC (`Z`), as do sensors in a building that has no time zone configured.

When `rollup` is specified, the timestamp is the _beginning_ of the "bucket" of time whose readings were averaged to produce the value.

## Time ranges

Time range queries use these query parameters:

- `begin` (required): the **inclusive** lower bound of the query.
- `end`: the **exclusive** upper bound of the query. Default: now. If the response spans more than one page, "now" is the time of the first request, and later pages keep using that value.

In mathematical notation, a reading is returned if its timestamp falls in the half-open interval `[begin, end)`.

Since `end < begin` will always return no data, and is probably a mistake, this returns HTTP 400.

## Rollups

`rollup` aggregates readings in chunks of the given amount of time. For example, for hourly averages, use `rollup=1h`. Without `rollup`, readings are returned as the sensor reported them.

In detail: `rollup` divides time into "buckets", and the readings in each bucket are averaged to produce one point. A bucket is included if the bucket's timestamp (again, the beginning of the bucket) falls in `[begin, end)`. All available data inside the bucket is always included in the average, even if `end` falls midway through it. The bucket that ends in the future is partial; only the data we have so far is included.

Valid values for `rollup` are as follows:

- For values less than `1h`, `rollup` must divide evenly into `1h`. For example: `1m`, `5m`, `15m`, `30m`.
- Else, for values less than `24h`, `rollup` must be a whole number of hours, and divide evenly into `24h`. For example: `1h`, `6h`, `12h`.
- Else, `rollup` must be a whole number of days, up to `30d`. For example: `24h`, `1d`, `7d`.

The boundaries between buckets depend on the building's time zone. For example, `rollup=24h` represents daily averages, midnight to midnight local time. During a daylight saving time transition, a `rollup=24h` bucket will contain 23 hours (in spring) or 25 hours (in autumn). In other words, `rollup=24h` isn't a strict 24 hour bucket.

A few more things to know:

- Since our devices report data once a minute, `rollup=1m` basically has the effect of truncating the seconds on reading timestamps.
- `30d` is not the same as "monthly"; there's currently no way to express a monthly rollup.
- Buckets of more than one day are counted from the Sunday before 1970-01-01, the Unix epoch (so 7 day averages are Sunday-Saturday). There's currently no way to change this.

## Units

Returned quantities are expressed in the preferred units of your user account, which you set in the Kaiterra dashboard. Query parameters that control the units aren't supported.

This means the "Default Units" in the table below are only defaults. `temperature` is returned in `F` if your account prefers Fahrenheit, and `tvoc` may be in `µg/m³` instead of `ppb`. Clients should always check `units` instead of assuming.

## Metric names

| Metric                 | Meaning                                                                                                          | Default Units |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------- |
| `co2`                  | Carbon dioxide                                                                                                   | ppm           |
| `o3`                   | Ozone                                                                                                            | ppb           |
| `pm1`                  | PM1                                                                                                              | µg/m³         |
| `pm25`                 | PM2.5                                                                                                            | µg/m³         |
| `pm10`                 | PM10                                                                                                             | µg/m³         |
| `humidity`             | Relative humidity                                                                                                | %             |
| `temperature`          | Temperature                                                                                                      | C             |
| `tvoc`                 | Total Volatile Organic Compounds (TVOC)                                                                          | ppb           |
| `pir`                  | Passive infrared (0: no movement detected; 1: movement detected)                                                 | x             |
| `atmospheric_pressure` | Ambient atmospheric pressure                                                                                     | Pa            |
| `light_clear`          | Illuminance measured with no filter                                                                              | lx            |
| `light_red`            | Illuminance measured through a red filter                                                                        | lx            |
| `light_green`          | Illuminance measured through a green filter                                                                      | lx            |
| `light_blue`           | Illuminance measured through a blue filter                                                                       | lx            |
| `light_ir`             | Illuminance measured through an infrared filter                                                                  | lx            |
| `cct`                  | Correlated Color Temperature                                                                                     | K             |
| `co`                   | Carbon monoxide                                                                                                  | ppm           |
| `no2`                  | Nitrogen dioxide (NO2)                                                                                           | ppb           |
| `dew_point`            | Dew point (derived using the Magnus-Tetens approximation, with the coefficients from Alduchov & Eskridge (1996)) | C             |
| `laeq`                 | A-weighted equivalent continuous sound level, the figure most building and occupational standards use            | dB            |
| `lceq`                 | C-weighted equivalent continuous sound level, which keeps more low-frequency energy than A-weighting             | dB            |
| `lzeq`                 | Z-weighted (flat, unweighted) equivalent continuous sound level                                                  | dB            |
| `lamax`                | Highest A-weighted sound level observed during the sampling interval                                             | dB            |
| `la10`                 | A-weighted sound level exceeded 10% of the sampling interval (the level of the loud events)                      | dB            |
| `la90`                 | A-weighted sound level exceeded 90% of the sampling interval (the background level)                              | dB            |
| `fluct`                | Sound fluctuation: `laeq` minus `la90`, each rounded to a whole decibel first (derived, not measured)            | dB            |

## Unit codes

| Code    | Meaning                                                     |
| ------- | ----------------------------------------------------------- |
| `ppm`   | Parts per million (volumetric concentration)                |
| `ppb`   | Parts per billion                                           |
| `µg/m³` | Micrograms per cubic meter (mass concentration)             |
| `mg/m³` | Milligrams per cubic meter                                  |
| `C`     | Degrees Celsius                                             |
| `F`     | Degrees Fahrenheit                                          |
| `x`     | Count of something, such as readings in a sampling interval |
| `%`     | Percentage, as with relative humidity                       |
| `lx`    | Lumens per square meter (illuminance)                       |
| `Pa`    | Pascals, or Newtons per square meter (pressure)             |
| `hPa`   | Hectopascals                                                |
| `mbar`  | Millibars                                                   |
| `mmHg`  | Millimeters of mercury                                      |
| `K`     | Kelvins                                                     |
| `dB`    | Decibels (sound levels are relative to 20 µPa)              |
