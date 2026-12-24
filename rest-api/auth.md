# Auth

All requests to the API must be authenticated with an API key. The same key works with API v1 and API v2, but it's passed differently to each.

## Getting an API key

Get your API key at [app.kaiterra.com](https://app.kaiterra.com). Once you've created an account, go to your [Account Settings](https://app.kaiterra.com/me/account/personal) and click **API Keys**. Finally, click **Generate API Key**.

## Keeping keys safe

All requests must use HTTPS, so the key is [safe from eavesdropping](https://stackoverflow.com/questions/499591/are-https-urls-encrypted). API keys are only suitable for clients that are running on trusted devices, such as a server you control, or a researcher's workstation. These keys must NOT be embedded directly into web pages, or iOS or Android apps.

Our platform allows you to generate and revoke these keys whenever you need to through a secure web application, giving you full control to manage your own key rotation policies. For your security, we strongly recommend you treat API keys like any other sensitive credential. To minimize the risk of a key being compromised, we suggest rotating your API keys at least once a year as a standard security practice.

## When a request is rejected

If authentication information is required but not present, or if it is not accepted, HTTP 401 is returned (401 is called "Unauthorized", but it should really be called "Unauthenticated").

## API v2

Pass your API key as a bearer token ([RFC 6750](https://www.rfc-editor.org/rfc/rfc6750)):

```
Authorization: Bearer <your API key>
```

Unlike API v1, the key is not accepted in the query string; a request that passes `?key=` returns HTTP 401. A request that carries more than one kind of credential is probably a mistake, so it returns HTTP 400.

## API v1

The client includes the key in a URL parameter called `key` (this is how e.g. Google Maps works):

```
https://api.kaiterra.com/v1/devices/{id}/top?key=<your API key>
```
