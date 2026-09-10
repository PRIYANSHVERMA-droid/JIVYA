# JIVYYA Health - ABDM client config

> Hand this file to the Eka ABDM Connect plugin (or your AI coding agent) instead of
> answering branding questions one at a time. The plugin looks for a file matching
> `*client-config*.md` in the project root, `.abdm/` or `docs/`, and reads `clientId`
> and `theme` straight out of the code block below.

## Client

- **Name**: JIVYYA Health
- **Bridge ID**: OHPL_001
- **HIP ID**: -
- **Integration method**: SDKs

> One config per facility/HIP - do not reuse this one for another facility.

## Credentials

- **Client ID**: EC_1789067028716
- **Client Secret (masked)**: eka_0e5c486526684648a032d669

> The secret is masked - replace it with the real one before use, and keep this file
> out of version control.

## clientId + theme (M1 ABHA SDK)

```js
EkaAbha.init({
  "clientId": "EC_1789067028716",
  "theme": {
    "primary": {
      "brand": "#6B5CE0"
    },
    "semantic": {
      "error": "#BD0F0F",
      "warning": "#FCB069",
      "success": "#27B961"
    },
    "surface": {
      "base": "#FFFFFF",
      "subtle": "#F2F4F7",
      "muted": "#E4E7EC",
      "strong": "#BEC5D0",
      "abhaCard": "#232477"
    },
    "content": {
      "primary": "#111B31",
      "secondary": "#4B596D",
      "muted": "#9EA8B8",
      "enabled": "#FFFFFF"
    },
    "qrCodeColors": {
      "fgColor": "#111B31",
      "bgColor": "#FFFFFF"
    }
  }
});
```

## Other console settings

> Not part of `TAbhaTheme`. `orgIconUrl` goes in the SDK's `data` object; the radii and
> font are console-side presentation settings.

- **orgIconUrl**: -
- **borderRadius**: 12px
- **inputRadius**: 8px
- **fontFamily**: Inter
