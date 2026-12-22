# Aora - AI-Generated Video Sharing Platform

A React Native app for sharing AI-generated videos with a community. It runs on iOS, Android and the web.

Live web version: https://mannycnx.github.io/aora/

## Features

- **Expo and React Native**: one codebase for iOS, Android and the web, with Expo Router for navigation.
- **Video playback**: videos play with `expo-video`.
- **Styling**: Tailwind classes through NativeWind.
- **Animations**: the trending row uses `react-native-animatable`.
- **Appwrite backend**: sign-up, sign-in, posts and file storage.

## Run it locally

You need Node.js 22 (see `.nvmrc`).

```bash
npm ci
npx expo start
```

Then press `w` for the web, or scan the QR code with a development build on your phone.

To build the web version into `dist/`:

```bash
npm run build:web
```

## Appwrite setup

The Appwrite endpoint, project and collection IDs are in `lib/appwrite.js`. These are public client IDs, not secrets. Access is controlled by the permissions set on each collection and bucket in the Appwrite console.

For the web version to reach Appwrite, add a **Web** platform in the Appwrite console with the site's hostname (for example `mannycnx.github.io`, and `localhost` for local work).

## Deployment

`.github/workflows/deploy.yml` builds the web version on every pull request and publishes it to GitHub Pages on every push to `main`. In the repository settings, Pages must use **GitHub Actions** as its source.

## To do

- &#9744; Add bookmark tabs to keep liked videos on a well organized page.
- &#9744; Fix white flicker when swiping page on android (tested on Samsung Galaxy S22+ only).

(Original tutorial project from: https://www.jsmastery.pro/)
