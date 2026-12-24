import{o as e}from"./motion-BtDFqjAV.js";import{n as t}from"./lib-DntQlSM5.js";var n=e(),r=`The Kaiterra API allows your programs to access the air quality data reported by your Sensedge, Sensedge Mini, or other device.`,i=[{depth:2,text:`API versions`,id:`api-versions`},{depth:2,text:`Getting started`,id:`getting-started`}],a={title:`REST API overview`,description:`Get started with the Kaiterra API, which gives your programs access to the air quality data reported by your Kaiterra devices.`,lastModifiedTime:`2026-12-24T03:10:20.000Z`},o=`pages/rest-api.mdx`;function s(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`The Kaiterra API allows your programs to access the air quality data reported by your `,(0,n.jsx)(r.a,{href:`https://www.kaiterra.com/sensedge`,children:`Sensedge`}),`, `,(0,n.jsx)(r.a,{href:`https://www.kaiterra.com/sensedge-mini`,children:`Sensedge Mini`}),`, or other device.`]}),`
`,(0,n.jsx)(r.h2,{id:`api-versions`,children:`API versions`}),`
`,(0,n.jsxs)(r.p,{children:[`There are two versions of the API. Both are served from `,(0,n.jsx)(r.code,{inline:`true`,children:`api.kaiterra.com`}),`, and the same API key works with both.`]}),`




















`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Version`}),(0,n.jsx)(r.th,{children:`Base URL`}),(0,n.jsx)(r.th,{children:`Reference`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`API v2 (beta)`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`https://api.kaiterra.com/v2`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`/rest-api/v2`,children:`API v2 reference`})})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`API v1`}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{inline:`true`,children:`https://api.kaiterra.com/v1`})}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.a,{href:`/rest-api/v1`,children:`API v1 reference`})})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`API v2 works with the sensors in your organization: you can list them, and retrieve readings from many of them at once, optionally filtering by building, floor, or space. Note that v2 is in beta, and may change before release.`}),`
`,(0,n.jsxs)(r.p,{children:[`API v1 retrieves data from one device at a time, by its Unique Device ID (UDID). It's also the only way to access devices that haven't been added to an organization. If you already use API v1, see `,(0,n.jsx)(r.a,{href:`/rest-api/v2/migrating-from-v1`,children:`Migrating from API v1`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/rest-api/auth`,children:`Auth`}),` applies to both versions. Each version's guide pages are listed in the sidebar, next to its reference.`]}),`
`,(0,n.jsx)(r.h2,{id:`getting-started`,children:`Getting started`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Get an API key. `,(0,n.jsx)(r.a,{href:`/rest-api/auth`,children:`Auth`}),` explains how to generate one, and how to pass it to each version of the API.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Make your first API v2 request: list the sensors in your organization with `,(0,n.jsx)(r.code,{inline:`true`,children:`GET https://api.kaiterra.com/v2/orgs/me/sensors`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`Make your first API v1 request: read a device's latest reading with `,(0,n.jsx)(r.code,{inline:`true`,children:`GET https://api.kaiterra.com/v1/devices/{id}/top`}),`.`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:`Find the UDIDs for your Kaiterra devices in the device's settings (Sensedge) or in the Kaiterra mobile app.`}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`If you're a Postman user, you can try out API v1 using our public `,(0,n.jsx)(r.a,{href:`https://www.postman.com/kaiterra/workspace/demo`,children:`Demo workspace`}),`. Note that you'll need to `,(0,n.jsx)(r.a,{href:`https://learning.postman.com/docs/sending-requests/environments/managing-environments/`,children:`create a Postman environment`}),` with a variable called `,(0,n.jsx)(r.code,{inline:`true`,children:`api-key`}),` (set to your Kaiterra API key) to try the examples in the collection.`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:`Don't have any Kaiterra devices yet? Feel free to use our test devices with API v1 -- the ones with IDs beginning with "00000000-" -- to get familiar with the API:`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`00000000-0031-0101-0000-00007e57c0de`}),` is a test Sensedge`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`00000000-0001-0101-0000-00007e57c0de`}),` is a test Laser Egg`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function c(e={}){let{wrapper:r}={...t(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}export{o as __filepath,c as default,r as excerpt,a as frontmatter,i as tableOfContents};