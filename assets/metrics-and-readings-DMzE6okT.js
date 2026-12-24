import{o as e}from"./motion-BtDFqjAV.js";import{n as t}from"./lib-DntQlSM5.js";var n=e(),r=`There are two shapes of queries for readings:`,i=[{depth:2,text:`Reading format`,id:`reading-format`},{depth:2,text:`Timestamps`,id:`timestamps`},{depth:2,text:`Time ranges`,id:`time-ranges`},{depth:2,text:`Rollups`,id:`rollups`},{depth:2,text:`Units`,id:`units`},{depth:2,text:`Metric names`,id:`metric-names`},{depth:2,text:`Unit codes`,id:`unit-codes`}],a={title:`Metrics and Readings`,description:`How to query sensor readings with API v2, the format they're returned in, how timestamps, time ranges, rollups, and units work, plus the full list of metric names and unit codes.`,lastModifiedTime:`2026-12-24T05:30:23.000Z`},o=`pages/rest-api/v2/metrics-and-readings.mdx`;function s(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`There are two shapes of queries for readings:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Time range.`}),` Retrieves readings from a range of time, optionally averaging by hour, day, etc. Served by the `,(0,n.jsx)(r.code,{inline:`true`,children:`/readings`}),` endpoints: `,(0,n.jsx)(r.code,{inline:`true`,children:`GET /v2/orgs/{org}/sensors/readings`}),` and `,(0,n.jsx)(r.code,{inline:`true`,children:`GET /v2/orgs/{org}/sensors/batch/readings`}),`. The readings are returned in each sensor's `,(0,n.jsx)(r.code,{inline:`true`,children:`readings`}),` property.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Latest.`}),` Retrieves the most recent reading of each metric reported by the sensor, however old it is. Served by `,(0,n.jsx)(r.code,{inline:`true`,children:`expand=latest`}),` on the sensor endpoints, and returned in each sensor's `,(0,n.jsx)(r.code,{inline:`true`,children:`latest`}),` property, where each metric has exactly one point. A metric whose latest reading is more than 24 hours older than the sensor's newest reading is left out, so a module that was removed stops appearing.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:`reading-format`,children:`Reading format`}),`
`,(0,n.jsx)(r.p,{children:`Readings are returned first as an array of metrics, with a series of points under each metric. (The sensor's other properties are omitted from this example.)`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-json shiki shiki-themes github-light github-dark`,inline:`false`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:[(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "items"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {`})}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`            "id"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"018f0c3a-5b7e-7c1d-9a2b-3c4d5e6f7a8b"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`            "name"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Lobby"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`            "readings"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                {`})}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`                    "metric"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"pm25"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`                    "units"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"µg/m³"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`                    "points"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                        { `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"ts"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"2025-03-01T09:00:00-05:00"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"value"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12.5`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                        { `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"ts"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"2025-03-01T10:00:00-05:00"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"value"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`14`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                    ]`})}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                },`})}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                {`})}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`                    "metric"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"temperature"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`                    "units"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"C"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`                    "points"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                        { `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"ts"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"2025-03-01T09:00:00-05:00"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"value"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`21.5`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                        { `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"ts"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"2025-03-01T10:00:00-05:00"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"value"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`22`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                    ]`})}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`                }`})}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`            ]`})}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        }`})}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ],`})}),`
`,(0,n.jsxs)(r.span,{className:`line`,children:[(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "page"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"next_cursor"`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`null`}),(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(r.span,{className:`line`,children:(0,n.jsx)(r.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsx)(r.p,{children:`In an analogy to row-major or column-major format, this format is "metric-major": each metric and its units are presented for the entire time range before the next metric arrives. This compresses better, and the units only have to be stated once.`}),`
`,(0,n.jsxs)(r.p,{children:[`Each series under `,(0,n.jsx)(r.code,{inline:`true`,children:`readings`}),` or `,(0,n.jsx)(r.code,{inline:`true`,children:`latest`}),` has the following properties:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`metric`}),`: The metric name, as in `,(0,n.jsx)(r.code,{inline:`true`,children:`pm25`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`co2`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`cct`}),`, etc. These are listed in `,(0,n.jsx)(r.a,{href:`#metric-names`,children:`Metric names`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`units`}),`: The units code that applies to every value in `,(0,n.jsx)(r.code,{inline:`true`,children:`points`}),`. These are listed in `,(0,n.jsx)(r.a,{href:`#unit-codes`,children:`Unit codes`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`points`}),`: The readings, in ascending order by time. Even if there's only one point, this is still an array.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Each point is one value of the metric, and the time at which it was measured:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`ts`}),`: The timestamp. See `,(0,n.jsx)(r.a,{href:`#timestamps`,children:`Timestamps`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`value`}),`: A number.`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`A metric appears at most once per sensor, even if more than one of the sensor's modules measures it.`}),`
`,(0,n.jsx)(r.h2,{id:`timestamps`,children:`Timestamps`}),`
`,(0,n.jsxs)(r.p,{children:[`All dates/times follow `,(0,n.jsx)(r.a,{href:`https://www.rfc-editor.org/rfc/rfc3339`,children:`RFC 3339`}),` (a refinement of ISO 8601), which looks like `,(0,n.jsx)(r.code,{inline:`true`,children:`2025-03-01T09:00:00-05:00`}),`. In requests, a time can be expressed in any valid offset from UTC, including `,(0,n.jsx)(r.code,{inline:`true`,children:`Z`}),`. Fractional seconds are tolerated but ignored.`]}),`
`,(0,n.jsxs)(r.p,{children:[`In returned timestamps, the offset from UTC comes from the time zone where the sensor lives, i.e. the building's configured time zone. Sensors that are not assigned to a building use UTC (`,(0,n.jsx)(r.code,{inline:`true`,children:`Z`}),`), as do sensors in a building that has no time zone configured.`]}),`
`,(0,n.jsxs)(r.p,{children:[`When `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup`}),` is specified, the timestamp is the `,(0,n.jsx)(r.em,{children:`beginning`}),` of the "bucket" of time whose readings were averaged to produce the value.`]}),`
`,(0,n.jsx)(r.h2,{id:`time-ranges`,children:`Time ranges`}),`
`,(0,n.jsx)(r.p,{children:`Time range queries use these query parameters:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`begin`}),` (required): the `,(0,n.jsx)(r.strong,{children:`inclusive`}),` lower bound of the query.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`end`}),`: the `,(0,n.jsx)(r.strong,{children:`exclusive`}),` upper bound of the query. Default: now. If the response spans more than one page, "now" is the time of the first request, and later pages keep using that value.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`In mathematical notation, a reading is returned if its timestamp falls in the half-open interval `,(0,n.jsx)(r.code,{inline:`true`,children:`[begin, end)`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Since `,(0,n.jsx)(r.code,{inline:`true`,children:`end < begin`}),` will always return no data, and is probably a mistake, this returns HTTP 400.`]}),`
`,(0,n.jsx)(r.h2,{id:`rollups`,children:`Rollups`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`rollup`}),` aggregates readings in chunks of the given amount of time. For example, for hourly averages, use `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup=1h`}),`. Without `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup`}),`, readings are returned as the sensor reported them.`]}),`
`,(0,n.jsxs)(r.p,{children:[`In detail: `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup`}),` divides time into "buckets", and the readings in each bucket are averaged to produce one point. A bucket is included if the bucket's timestamp (again, the beginning of the bucket) falls in `,(0,n.jsx)(r.code,{inline:`true`,children:`[begin, end)`}),`. All available data inside the bucket is always included in the average, even if `,(0,n.jsx)(r.code,{inline:`true`,children:`end`}),` falls midway through it. The bucket that ends in the future is partial; only the data we have so far is included.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Valid values for `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup`}),` are as follows:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`For values less than `,(0,n.jsx)(r.code,{inline:`true`,children:`1h`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup`}),` must divide evenly into `,(0,n.jsx)(r.code,{inline:`true`,children:`1h`}),`. For example: `,(0,n.jsx)(r.code,{inline:`true`,children:`1m`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`5m`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`15m`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`30m`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Else, for values less than `,(0,n.jsx)(r.code,{inline:`true`,children:`24h`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup`}),` must be a whole number of hours, and divide evenly into `,(0,n.jsx)(r.code,{inline:`true`,children:`24h`}),`. For example: `,(0,n.jsx)(r.code,{inline:`true`,children:`1h`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`6h`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`12h`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Else, `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup`}),` must be a whole number of days, up to `,(0,n.jsx)(r.code,{inline:`true`,children:`30d`}),`. For example: `,(0,n.jsx)(r.code,{inline:`true`,children:`24h`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`1d`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`7d`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`The boundaries between buckets depend on the building's time zone. For example, `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup=24h`}),` represents daily averages, midnight to midnight local time. During a daylight saving time transition, a `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup=24h`}),` bucket will contain 23 hours (in spring) or 25 hours (in autumn). In other words, `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup=24h`}),` isn't a strict 24 hour bucket.`]}),`
`,(0,n.jsx)(r.p,{children:`A few more things to know:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Since our devices report data once a minute, `,(0,n.jsx)(r.code,{inline:`true`,children:`rollup=1m`}),` basically has the effect of truncating the seconds on reading timestamps.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`30d`}),` is not the same as "monthly"; there's currently no way to express a monthly rollup.`]}),`
`,(0,n.jsx)(r.li,{children:`Buckets of more than one day are counted from the Sunday before 1970-01-01, the Unix epoch (so 7 day averages are Sunday-Saturday). There's currently no way to change this.`}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:`units`,children:`Units`}),`
`,(0,n.jsx)(r.p,{children:`Returned quantities are expressed in the preferred units of your user account, which you set in the Kaiterra dashboard. Query parameters that control the units aren't supported.`}),`
`,(0,n.jsxs)(r.p,{children:[`This means the "Default Units" in the table below are only defaults. `,(0,n.jsx)(r.code,{inline:`true`,children:`temperature`}),` is returned in `,(0,n.jsx)(r.code,{inline:`true`,children:`F`}),` if your account prefers Fahrenheit, and `,(0,n.jsx)(r.code,{inline:`true`,children:`tvoc`}),` may be in `,(0,n.jsx)(r.code,{inline:`true`,children:`µg/m³`}),` instead of `,(0,n.jsx)(r.code,{inline:`true`,children:`ppb`}),`. Clients should always check `,(0,n.jsx)(r.code,{inline:`true`,children:`units`}),` instead of assuming.`]}),`
`,(0,n.jsx)(r.h2,{id:`metric-names`,children:`Metric names`}),`












































































































































`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Metric`}),(0,n.jsx)(r.th,{children:`Meaning`}),(0,n.jsx)(r.th,{children:`Default Units`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`co2`})}),(0,n.jsx)(r.td,{children:`Carbon dioxide`}),(0,n.jsx)(r.td,{children:`ppm`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`o3`})}),(0,n.jsx)(r.td,{children:`Ozone`}),(0,n.jsx)(r.td,{children:`ppb`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`pm1`})}),(0,n.jsx)(r.td,{children:`PM1`}),(0,n.jsx)(r.td,{children:`µg/m³`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`pm25`})}),(0,n.jsx)(r.td,{children:`PM2.5`}),(0,n.jsx)(r.td,{children:`µg/m³`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`pm10`})}),(0,n.jsx)(r.td,{children:`PM10`}),(0,n.jsx)(r.td,{children:`µg/m³`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`humidity`})}),(0,n.jsx)(r.td,{children:`Relative humidity`}),(0,n.jsx)(r.td,{children:`%`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`temperature`})}),(0,n.jsx)(r.td,{children:`Temperature`}),(0,n.jsx)(r.td,{children:`C`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`tvoc`})}),(0,n.jsx)(r.td,{children:`Total Volatile Organic Compounds (TVOC)`}),(0,n.jsx)(r.td,{children:`ppb`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`pir`})}),(0,n.jsx)(r.td,{children:`Passive infrared (0: no movement detected; 1: movement detected)`}),(0,n.jsx)(r.td,{children:`x`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`atmospheric_pressure`})}),(0,n.jsx)(r.td,{children:`Ambient atmospheric pressure`}),(0,n.jsx)(r.td,{children:`Pa`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`light_clear`})}),(0,n.jsx)(r.td,{children:`Illuminance measured with no filter`}),(0,n.jsx)(r.td,{children:`lx`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`light_red`})}),(0,n.jsx)(r.td,{children:`Illuminance measured through a red filter`}),(0,n.jsx)(r.td,{children:`lx`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`light_green`})}),(0,n.jsx)(r.td,{children:`Illuminance measured through a green filter`}),(0,n.jsx)(r.td,{children:`lx`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`light_blue`})}),(0,n.jsx)(r.td,{children:`Illuminance measured through a blue filter`}),(0,n.jsx)(r.td,{children:`lx`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`light_ir`})}),(0,n.jsx)(r.td,{children:`Illuminance measured through an infrared filter`}),(0,n.jsx)(r.td,{children:`lx`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`cct`})}),(0,n.jsx)(r.td,{children:`Correlated Color Temperature`}),(0,n.jsx)(r.td,{children:`K`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`co`})}),(0,n.jsx)(r.td,{children:`Carbon monoxide`}),(0,n.jsx)(r.td,{children:`ppm`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`no2`})}),(0,n.jsx)(r.td,{children:`Nitrogen dioxide (NO2)`}),(0,n.jsx)(r.td,{children:`ppb`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`dew_point`})}),(0,n.jsx)(r.td,{children:`Dew point (derived using the Magnus-Tetens approximation, with the coefficients from Alduchov & Eskridge (1996))`}),(0,n.jsx)(r.td,{children:`C`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`laeq`})}),(0,n.jsx)(r.td,{children:`A-weighted equivalent continuous sound level, the figure most building and occupational standards use`}),(0,n.jsx)(r.td,{children:`dB`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`lceq`})}),(0,n.jsx)(r.td,{children:`C-weighted equivalent continuous sound level, which keeps more low-frequency energy than A-weighting`}),(0,n.jsx)(r.td,{children:`dB`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`lzeq`})}),(0,n.jsx)(r.td,{children:`Z-weighted (flat, unweighted) equivalent continuous sound level`}),(0,n.jsx)(r.td,{children:`dB`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`lamax`})}),(0,n.jsx)(r.td,{children:`Highest A-weighted sound level observed during the sampling interval`}),(0,n.jsx)(r.td,{children:`dB`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`la10`})}),(0,n.jsx)(r.td,{children:`A-weighted sound level exceeded 10% of the sampling interval (the level of the loud events)`}),(0,n.jsx)(r.td,{children:`dB`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`la90`})}),(0,n.jsx)(r.td,{children:`A-weighted sound level exceeded 90% of the sampling interval (the background level)`}),(0,n.jsx)(r.td,{children:`dB`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`fluct`})}),(0,n.jsxs)(r.td,{children:[`Sound fluctuation: `,(0,n.jsx)(r.code,{inline:`true`,children:`laeq`}),` minus `,(0,n.jsx)(r.code,{inline:`true`,children:`la90`}),`, each rounded to a whole decibel first (derived, not measured)`]}),(0,n.jsx)(r.td,{children:`dB`})]})]})]}),`
`,(0,n.jsx)(r.h2,{id:`unit-codes`,children:`Unit codes`}),`





































































`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Code`}),(0,n.jsx)(r.th,{children:`Meaning`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`ppm`})}),(0,n.jsx)(r.td,{children:`Parts per million (volumetric concentration)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`ppb`})}),(0,n.jsx)(r.td,{children:`Parts per billion`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`µg/m³`})}),(0,n.jsx)(r.td,{children:`Micrograms per cubic meter (mass concentration)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`mg/m³`})}),(0,n.jsx)(r.td,{children:`Milligrams per cubic meter`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`C`})}),(0,n.jsx)(r.td,{children:`Degrees Celsius`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`F`})}),(0,n.jsx)(r.td,{children:`Degrees Fahrenheit`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`x`})}),(0,n.jsx)(r.td,{children:`Count of something, such as readings in a sampling interval`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`%`})}),(0,n.jsx)(r.td,{children:`Percentage, as with relative humidity`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`lx`})}),(0,n.jsx)(r.td,{children:`Lumens per square meter (illuminance)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`Pa`})}),(0,n.jsx)(r.td,{children:`Pascals, or Newtons per square meter (pressure)`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`hPa`})}),(0,n.jsx)(r.td,{children:`Hectopascals`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`mbar`})}),(0,n.jsx)(r.td,{children:`Millibars`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`mmHg`})}),(0,n.jsx)(r.td,{children:`Millimeters of mercury`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`K`})}),(0,n.jsx)(r.td,{children:`Kelvins`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`dB`})}),(0,n.jsx)(r.td,{children:`Decibels (sound levels are relative to 20 µPa)`})]})]})]})]})}function c(e={}){let{wrapper:r}={...t(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}export{o as __filepath,c as default,r as excerpt,a as frontmatter,i as tableOfContents};