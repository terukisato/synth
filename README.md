# Shiosai

A pocket synthesizer that runs in the browser, built with HTML, CSS and the Web Audio API. No frameworks and no audio libraries: the whole instrument is one file. Play it on the web, or install it as an app that works offline.

**Play it: [shiosai.terukisato.dev](https://shiosai.terukisato.dev/)**

![Shiosai playing a chord on a computer](screenshot.png)

*Shiosai* (潮騒) is the sound of the tide. The enclosure is printed with Hokusai's *Under the Wave off Kanagawa*, with Auckland's Rangitoto on the horizon in place of Mount Fuji.

---

## Getting started

Go to [shiosai.terukisato.dev](https://shiosai.terukisato.dev/), or open `index.html` in a web browser, then press a key. Browsers only allow sound after you click, tap or press something, so the synth starts with your first note.

- **Computer:** play with the mouse or the computer keyboard.
- **Phone or tablet:** play by touch. The keys stay at the bottom of a phone's screen while you scroll the controls.

Lights show what is making the sound: **blue** for you and the sound controls, **green** for the sequencer and arpeggiator.

---

## Playing

| Keys | What they do |
|------|--------------|
| `A` `S` `D` `F` `G` `H` `J` `K` `L` `;` `'` | White keys, C to F |
| `W` `E` `T` `Y` `U` `O` `P` | Black keys |
| `Z` / `X` | Octave down / up |
| `Space` | Play / stop the sequencer |

The shortcuts follow the position of the keys, so they also work on layouts such as AZERTY. Slide across the on-screen keys to run up and down them.

| To change a control | Do this |
|---------------------|---------|
| Knobs | Drag up or right to turn up, down or left to turn down. Hold `Shift` for fine changes |
| Faders | Drag, or click where you want it |
| Any control | Double-click to go back to the preset's value |
| With the keyboard | `Tab` to a control, then use the arrow keys, `Page Up` / `Page Down`, `Home` or `End` |
| With the mouse wheel | Click a control first, then scroll |

---

## Sound

| Section | Controls |
|---------|----------|
| **Voice** | Poly (four notes at once) or Mono, Glide, Volume |
| **Osc 1, Osc 2** | Sine, triangle, sawtooth or square; Octave (±3), Semi (±12), Detune (±50 cents), Level |
| **Low-pass filter** | Cutoff (40 Hz to 18 kHz), Resonance, Envelope amount (up or down) |
| **Filter envelope, Amp envelope** | Attack, Decay, Sustain, Release |
| **LFO** | Four waveforms, Rate (0.05 to 20 Hz), Depth; moves the pitch, filter or volume (Amp) |
| **Delay** | Time (20 ms to 1 s), Feedback, Mix |
| **Reverb** | Size, Mix |

A limiter on the output keeps loud chords from clipping.

The **screen** shows the sound as a scope; click it to switch to a spectrum. While you move a control it shows that control's value, or the envelope's shape.

### Presets

| | Preset | Character |
|-|--------|-----------|
| 1 | Warm Pad | Slow and wide |
| 2 | Acid Bass | Mono, resonant and gliding |
| 3 | Pluck Lead | Short and bright; loads first |
| 4 | Sci-Fi FX | Strange and echoing |

Each preset brings its own sound, tempo and step pattern. If you have edited the pattern, it is kept when you change preset; press the same preset again to get its own pattern back.

---

## Sequencer

Sixteen steps, at 60 to 180 BPM, with swing from 50% to 75%.

- **Round button under a note:** tap for on, again for accent (louder and brighter), again for off.
- **Note above a step:** drag up or down to change it, from C1 to C7.
- **Play:** starts and stops the pattern.
- **Rec:** writes the notes you play into the steps. While stopped, each note fills the next step. While playing, notes land on the nearest step.
- **Clear:** switches every step off.

## Arpeggiator

Turn on **Arp** and hold some keys to have them played one after another.

- **Up / Dn / Rnd:** the order.
- **Rate:** 1/4 to 1/32 notes, including triplets.
- **Octaves:** one to three.
- **Length:** how long each note lasts, for the arpeggiator and the sequencer.
- **Hold:** keeps notes sounding after you let go, with or without the arpeggiator.

---

## Settings

Press ☰ in the top right corner.

- **Key letters:** shows or hides the letters on the keys. The computer keyboard still plays when they are hidden.
- **About:** the name, designer and version.
- **Version number:** opens the release notes.

The key letters choice is remembered in your browser. Sounds and patterns are not saved: reloading the page brings back the Pluck Lead preset.

---

## Install as an app

Installed, Shiosai has its own icon, opens in its own window without the browser's address bar, and works without a connection.

**Android phone or tablet**
1. Open [shiosai.terukisato.dev](https://shiosai.terukisato.dev/) in Chrome.
2. Tap **⋮**, then **Install app** (on some devices, **Add to Home screen** and then **Install**).

**iPhone or iPad**
1. Open the same address in Safari.
2. Tap **Share**, then **Add to Home Screen**.

**Computer:** in Chrome or Edge, use the install icon in the address bar.

Updates arrive by themselves the next time you open the app with a connection.

---

## On a phone

<img src="screenshot-phone.png" alt="Shiosai on a phone, with the keys at the bottom of the screen" width="300">

---

## For developers

The synth is all in `index.html`, in numbered and commented sections. There is no build step. The other files are for installing it as an app, which needs the page to be on a web server.

- **No clicks:** the oscillators run all the time and each voice is opened and closed by its amp envelope. Control changes are smoothed.
- **Steady timing:** notes are scheduled ahead on the audio clock, driven by a timer in a worker, so a busy page or background tab doesn't upset the beat.
- **Adding a release:** add an entry to the top of `RELEASES` in the script. The first entry sets the version number shown everywhere.

It has been tested in Microsoft Edge at phone, tablet and desktop sizes.

```
├── index.html             ← The synth
├── manifest.json          ← App name, colours and icons
├── sw.js                  ← Offline copy
├── icon-192.png           ← App icon
├── icon-512.png           ← App icon, large
├── icon-maskable-512.png  ← App icon for Android, cut to the device's shape
├── apple-touch-icon.png   ← App icon for iPhone and iPad
├── favicon.svg            ← The icon's original (the tab icon is built into the synth)
├── screenshot.png         ← Picture for this README
├── screenshot-phone.png   ← Picture for this README
└── README.md
```

---

Designed and developed by Teruki Sato. © 2026 Teruki Sato
