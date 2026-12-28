# Code signing policy

Tablet Deck plans to sign its releases with free code signing from
[SignPath.io](https://about.signpath.io) and a certificate by
[SignPath Foundation](https://signpath.org).

> Status: not signed yet. SignPath Foundation signs projects once they're
> widely known, and Tablet Deck will apply again when it is. Until then,
> releases are unsigned and Windows shows an "unknown publisher" warning (see
> Troubleshooting in the README). Each release lists its installer's SHA-256
> checksum.

## What is signed

Each release's Windows files, all built from this repository:

- `TabletDeck-Setup-<version>.exe`, the installer
- `TabletDeck.exe`, the app window
- `TabletDeckServer.exe`, the server (Node.js packed with `server.js` and the
  files in `public/`, `layouts/` and `keybinds/`)
- `native/keysender.exe`, the key sender (`native/keysender.cs`)
- `native/voice.exe`, the voice listener (`native/voice.cs`)

They're built only by the **Release** workflow (`.github/workflows/release.yml`)
on GitHub-hosted runners, from this repository's `main` branch, when a release
is published (a version tag, or the workflow run by hand with **Publish**).
Test builds and anything built on a personal computer are never signed. Every
signing request is approved by hand in SignPath before it's signed.

## Team

- Committers and reviewers: [nodieCode](https://github.com/nodieCode)
- Approvers: [nodieCode](https://github.com/nodieCode)

Team members use multi-factor authentication on GitHub and SignPath.

## Privacy

Tablet Deck doesn't collect or send any personal data, and it has no accounts,
ads or tracking. Its network use is:

- **Your home network:** it serves the deck to tablets and phones on your
  network. Only devices with the pairing code can press keys.
- **Update checks:** the app window asks GitHub
  (`api.github.com/repos/nodieCode/tablet-deck/releases/latest`) whether
  there's a newer version, when it starts and once a day. Untick **Check for
  updates automatically** to turn this off. Updates download only when you
  click **Update now**.
- **Fonts:** the tablet's browser loads the theme fonts from Google Fonts.
- **Star Citizen on this PC:** connected to Star Citizen 5.0, the server talks
  to the game's own Telemetry API on `127.0.0.1`: it sends the actions you tap
  and reads the game's telemetry. Only what the deck shows goes from it to
  your paired tablets (lit buttons, warning lights, seated, operator mode and
  ship, flight data); your location, health, money and name are dropped on the PC. The game's passphrase
  stays in `config.json`.

Fan project. Not affiliated with, endorsed or supported by Roberts Space Industries or Cloud Imperium Games.
