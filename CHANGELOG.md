# Changelog

## 1.19.2: thinner green rings

- The green ring on a selected key is thinner and even on all four sides. On phones the bottom of it was cut off on the tab bar.
- **live cam** has no ring any more when it is on: its green light already says so.

## 1.19.1 — export every frame, for more than video files

- **Export every frame** now also works with the built-in demo, still pictures and animated pictures, not only video files. A still picture or the demo has no end, so the export runs until you press stop; an animated picture is exported once through. The camera is live, so it still uses record.

## 1.19.0 — export every frame

- **Export every frame** (recording panel), for video files. Record works in real time, so on a slow computer or with a heavy look it skips frames. This steps through the clip one frame at a time instead: nothing is skipped, and the MP4 runs at a steady rate taken from the clip itself (above 30 frames a second it is halved). Slower than record; press stop to keep what is done. No sound. Record, record live, the camera, animated pictures and the demo work as before.
- Thanks to the FAULT user who found the dropped frames on a low-end PC and suggested the fix.

## 1.18.0 — light and shadow, your own looks

**Light and shadow**

- **Mask key 4 · shadows.** Place a light and the effect lands where its shadows fall; *invert* puts it on the lit side. FAULT reads the picture as a relief and works out which parts face away from the light or sit behind something taller.
- **Where the light is:** far away (one direction for the whole picture), a lamp on the picture, under the pointer, or at the brightest point of the frame. The **place light** tool on the mask tab puts the lamp where you press or drag. *Light orbit* makes it circle on its own.
- **What the shape is taken from:** the picture's brightness (instant), the subject as a raised cut-out (it throws one clean shadow on its background), or **real depth** from a depth model. The depth model is a 27 MB download the first time and updates a few times a second, so shadows trail fast movement.
- **Shadow edge only** keeps just the seam between light and shadow. **Show the light** darkens the shadows and brightens the lit side in the picture itself.
- **Outside the selection** (mask tab) can show a second look in place of the clean picture, with any mask. Everything is rendered twice, so it is slower. A painted selection that follows video is not followed by the second look.

**Your own looks**

- **Save look** (memory panel) asks for a name, downloads the look as a file and adds it to the looks grid, with a thumbnail taken from the monitor at that moment.
- **Load look** (or dropping a look file on the page) applies it and adds it to the grid too. Files saved by earlier versions still load; they get a thumbnail from the picture on screen.
- Your looks are kept in this browser, up to 40, and are there on the next visit. They blend with the built-in looks. The × on a tile removes it. Clearing browser data removes them, so keep the downloaded files.

## 1.17.0 — the eye menu

- A new key at the right-hand end of the top bar, after guide / fullscreen / theme, carries the animated JAS.BLACK eye. It opens a small menu: **Stay in the loop** (an email sign-up for new tools and big Fault updates), **Tip on Ko-fi**, and **jas.black**.
- Now and then, after a recording or still has been saved, a short note asks you to tag @jas___black if you post it (the 2nd save, then every 5th; it closes by itself). Nothing is added to the files.
- Typing in the sign-up box never triggers Fault's keyboard shortcuts. The page's security policy now allows the one sign-up request to jas.black; nothing extra loads when the page opens.
- On phones the hidden version number no longer takes up room in the top bar, so the top-bar message has the space it had before.

## Licence change — 3 December 2026

From this commit on, FAULT is under the MIT licence with the Commons Clause (see `LICENSE`): free to use, including on commercial work, but not to be sold or built into a paid product. Earlier versions stay under plain MIT.

## 1.16.0 — render size

- **Quality** (tube tab) is now a five-step *Render size* slider: 540p, 720p, 1080p (default), 1440p and 4K. It replaces the standard / hd keys. The small sizes run faster on phones and with the live cam.

## 1.15.0 — phone layouts, saving takes

- **Phone held sideways** now has its own layout: one slim header row, the picture on the left and the controls as a panel on the right.
- A portrait picture or camera gets a taller monitor on the phone (the sheet opens lower; drag it up as before). The picture stays put and the looks scroll inside the sheet.
- The blend row sits under the looks on the phone, no longer floating over them.
- **iPhone and iPad:** the share sheet (Save Video, Save to Files, AirDrop) opens by itself when a recording finishes; the extra "save video" tap is gone. If the browser refuses, the take is downloaded.
- The green "open" link plays the saved take in a viewer inside the page, with **save / share** and **back to FAULT** keys. Before, it opened the file in the tab, which on phones left no way back to the tool.

## 1.14.4 — recording fixed

- **Recording works again.** Every take ended as "Nothing was recorded" because the MP4 writer refused frames that carried no duration. Frames now carry one, and a real failure says what went wrong.
- After a take or a still is saved, the message in the top bar is a green link that opens it.
- iPhone and iPad: a finished recording is handed to the share sheet (Save Video, Save to Files, AirDrop).
- Stills on iPhone go to the share sheet too.
- A recording problem reported by the browser's encoder is now shown in the top bar.

## 1.14.2

- Switch-camera key sits at the far right of the monitor, so it stays off a portrait picture.

## 1.14.1

- Switch-camera key: larger icon with more room around the arrows.

## 1.14.0 — switch camera

- **Live cam: front / back.** While the live cam is on, a round key at the bottom right of the monitor switches between the front and back camera. It only shows on devices with more than one camera and is never part of a recording.

## 1.13.3 — video loading on iPhone

- Videos now open on iPhone and iPad Safari: the loader no longer waits for picture data that Safari only fetches once playback starts. The clip is started muted and inline as soon as its size is known, and the video element sits unseen in the page so Safari hands its frames to the renderer.
- Clearer messages when a browser cannot decode a clip (HEVC, ProRes) or when it takes too long to open.

## 1.13.2

- Clicking a look switches to it alone again. Blending is now a mode: press **blend** under the grid (or shift-click a look), then click looks to add or remove them and drag the bar to set the mix. Turning blend off keeps the look with the biggest share.

## 1.13.1

- New look **Etch** (dark, with bright etched outlines), from a patch made by editing Ember. It takes Heat bloom's place; Heat bloom is removed.

## 1.13.0 — multi-look blend

- Looks are now toggled: click one to turn it on, click it again to turn it off. With two to four on, a blend bar appears under the grid; drag its dividers to set how much of each look goes into the mix. Switch-type settings follow the heaviest look. This replaces the 1.12.0 "blend with" slider. Double-click a look to switch straight to it alone.

## 1.12.0 — blend, crawl

- **Blend** (under the looks): choose a second look and drag the slider to morph every setting from the current look toward it. Switch-type settings change over at the halfway point. Picking a look sets the blend back to 0.
- **Crawl** (tube tab, Carrier texture): the line and zig-zag patterns creep up the screen and shimmer, as an unlocked oscillator does. On by default at 0.3 for every look that shows the texture.
- **Star dust**: default cell size 1 (down to 0.3), and the picture reads more clearly through the points.
- **Ember** takes Neon wire's place in the grid; Neon wire is removed.

## 1.11.0

- New look **Ember**: a hot orange plate, from a patch made by editing Acid plate.

## 1.10.2

- **Star dust** is now a soft point cloud: round points at scattered places in three depths that crowd and brighten with the picture, twinkle and drift, in place of square cells.
- Looks reordered so the stronger new ones (Blue bend, Contour wire, Star dust, Oil slick, Line loom, Acid plate) sit near the top.

## 1.10.1

- **Line loom** defaults: oscillator 0.49, 101 lines.

## 1.10.0 — screen stage and two looks

- **Screen** (display tab): brightness becomes scattered dots that crowd together where the picture is bright, or groups of vertical lines, before the signal is made. Controls: Screen, Cell size, Pattern.
- Two looks: **Acid plate** (the picture driven into flat fields of hard colour, after the pink and green tube photos) and **Star dust** (a glowing cloud of cyan dots).

## 1.9.1

- **Contour wire** defaults: 260 lines, slant −0.58, no wave, picture bends lines 0.5, hard edges 0.8, roll 1.

## 1.9.0 — lines key

- **Mask → Key → 3 · lines**: the effect lands only on the drawn lines of the picture, such as the black outlines in a cartoon. Large flat areas are left alone. Controls: widest line, sensitivity. Works on video.

## 1.8.1 — look names and thumbnails

- Looks renamed so none borrows another tool's name: Analog error → **Vanish**, Raster weave → **Line loom**, Rainbow error → **Oil slick**, FM lines → **Contour wire**, Iridescent → **Heat bloom**, Transmitter → **Green print**.
- The six newest looks now use the same test-pattern thumbnail as the rest.

## 1.8.0 — self-oscillation and five looks

Based on how bent video enhancers actually misbehave: the sharpness circuit breaks into oscillation near the colour carrier, and the receiver decodes that tone as colour.

- **Self-oscillation** (bend tab): adds the oscillation to the signal before the receiver. Its pitch follows Frequency: at 1.00 it tints, slightly off it makes faint vertical colour bars. Controls: Oscillation, Line step, Picture pulls colour, Only above brightness, Only below brightness.
- **Oscillator → Lines only** (display tab): shows only the oscillator's lines, lit by the picture, on black.
- **Hue from brightness → Only below brightness**, and Hue range now reaches 8.
- Five looks: **Blue bend**, **Rainbow error**, **FM lines**, **Iridescent** and **Transmitter**. Melt colour, Blue weave and Magenta weave are removed.
- Phone: the looks grid is six across so all 22 fit.

## 1.7.0 — analog signal path

The 1.6.0 signal errors (jitter, dashes, fringes, ripple, break bands) and their five looks are removed: they were drawn over the picture and looked digital. Everything below is written into the video signal instead, so the receiver band-limits it and turns its fine detail into colour, as real gear does.

- **Oscillator** (display tab): a wave locked to the screen. The picture's brightness pushes its phase, so its lines swell and bend round shapes. Controls: Oscillator, Lines, Slant, Wave, Picture bends lines, Hard edges, Roll. Its frequency wanders very slightly, like a free-running oscillator.
- **Hue from brightness** (display tab): the analogue colouriser. Brightness turns the colour carrier's phase, so hue sweeps smoothly from dark to bright with no steps.
- **Analog signal** (break tab): Noise (grain plus colour speckle), Hum bar, Ringing (edges overshoot and ring to the right), Ghost, Chroma delay, Line jitter (each line a hair early or late) and Tape (the bottom lines slip and fill with noise).
- Amplifier stages now compress toward their rails instead of clipping flat.
- Five replacement looks: **Raster weave**, **Melt colour**, **Blue weave**, **Magenta weave** and **Tape mono**.

## 1.6.0 — signal errors and five looks from real sets

Built from 8 screen recordings and 11 photos of bent Sony Trinitron sets (the behind-the-scenes clips and out-of-focus moments were left out).

- **Signal errors** (break tab), all crisp and changing frame by frame, never a smooth wobble:
  - *Line jitter*: groups of lines jump sideways for a frame, so edges tear into steps.
  - *Edge dashes*: beside bright outlines the picture drops out into short rounded white capsules that flicker on and off.
  - *Rainbow fringes*: edges pick up beaded red, magenta and green colour that steps with the carrier.
  - *Zigzag ripple*: fine horizontal zigzag lines across flat colour, the carrier beating against the line rate.
  - *Break bands*: now and then a strip of the picture loses its lines and shows bare vertical bars.
- *Mono phosphor* gains an ice-blue cast.
- Five new looks, on a crisp fine-stripe Trinitron: **Outline dash**, **Blue ripple**, **Magenta ripple**, **Splash fringe** and **Silver bands**. There are 20 looks; on phones they fill four rows.

## 1.5.1 — loading indicator

- The loading indicator is the RGB triad: a red, green and blue phosphor stripe lighting in turn.

## 1.5.0 — messages in the top bar, loading indicator

- Messages now appear small in the top bar, between FAULT and the keys, instead of over the picture.
- While FAULT is busy (loading the subject finder or smart select, selecting, starting the live cam, opening a file, switching to HD, finishing an MP4) the message shows a turning indicator until it is done. The indicator keeps moving even while the page is working hard. Its final design is still to be chosen (see design/loading-options.html).

## 1.4.0 — looks remember, subject finder

- **Looks remember your changes** for the visit: change a look, switch to another and back, and it is as you dialled it in. An edited look shows a purple dot after its name. **Reset** (top of the console, or *reset this look* under the looks on phones) puts the current look back to its own settings. A fresh visit starts every look at its defaults.
- **subject** (was person, mask tab): finds the main subject in every frame, whether a person, an animal or an object. It uses MediaPipe's segmenter and, when that finds nothing, U-2-Netp (Apache 2.0, 4.5 MB) for the most prominent object. Both load on first use.
- **Analog error** turns subject on by itself, and choosing another look turns it off again.
- **Voltage fold** removed; there are 15 looks.
- **Phones:** the sheet's tabs are in two rows, so every section is visible, and all 15 looks fit in the looks tab.

## 1.3.0 — phone sheet, better cloak

- **Phones:** the picture fills the top of the screen and the settings live in a bottom sheet, so you can move sliders and watch the picture at the same time. The sheet has one tab per section (looks, source, bend, break, display, tube, mask, parts, record) in a segmented tray, as in xenoglot. Drag the handle to resize it; tap it to fold the sheet down to just its tabs. Desktop is unchanged.
- **Cloak fill:** instead of repeating a strip from beside the subject, the fill now uses the real background. On video FAULT remembers what was behind the subject on earlier frames; where nothing is remembered yet (a still, the first frames), it stretches the colours from the silhouette's edges across. *Fill: shifted copy* brings back the old offset method; *Fill offset* moves the fill.
- The Analog error thumbnail is now made from FAULT's own demo.

## 1.2.0 — person finder and cloak

- **person** (mask tab): finds the people in every frame automatically and makes them the selection, so the effect follows them through video and the live cam. It uses MediaPipe's selfie segmenter running in the browser; the library and model (about 10 MB) download from jsDelivr and Google the first time. Nothing is uploaded.
- **Cloak** (mask tab): fills the selection with the picture beside it, stepping sideways until it reaches background, so the subject vanishes into the scene and only the outline and the signal errors show. *Fill from across* and *Fill from up / down* set the direction and step.
- New look **Analog error**: the cloak with heavy composite colour errors and line bending inside the outline, after decayingsun's "analog error" TouchDesigner piece. Pick it, then press **person** on the mask tab.
- A look that sets a mask setting (such as the cloak) now applies it; other mask settings still carry over between looks.

## 1.1.0 — HD and more tubes

- **HD** (tube tab, Quality: *hd · 4k*): renders at 4K, about 3840 × 2160, or the same pixel count in your source's shape. Every stage scales with the frame, so the same look gets twice the scanlines, signal samples, carrier cycles and mask cells in the same space: finer, not different. Recordings and PNGs come out at 4K (H.264 MP4 at level 5.1). It is about four times the work, so live playback may stutter on slower machines. The choice is remembered.
- Six more tube types: **Broadcast monitor** (finest stripes, sharpest beam), **Arcade monitor** (low-resolution dot triads, bold scanlines), **Projection TV** (three tubes out of convergence, no mask, glowing), **Portable B&W**, **Green terminal** (P1 phosphor, lingering light) and **Amber terminal** (P3).
- New tube controls: *Mono phosphor* (white, green or amber), *Phosphor persistence* (light fades over several frames) and *Convergence error* (red and blue land beside green, worse towards the edges).

## 1.0.1 — layout restored

- Back to the 0.9.9 layout on desktop and phones: **open image / video**, **live cam** and the record key together in the middle of the top bar, keys with centred labels.
- Kept from 1.0.0: the key is named **record**, and it is the light key with a dot before its label that turns red and blinks while recording, as in Code Painter. The left panel is called recording.

## 1.0.0 — record, and keys in the family style

- The top bar has one main key, **record** (was capture): a light key with a dot before its label. While recording the dot blinks red and the label reads stop, as in Code Painter. It still saves a picture as a PNG, records a clip from start to end, or records the live cam until stop.
- **open image / video** and **live cam** are back at the top of the source panel. On phones the source panel comes after the looks.
- Keys follow the JAS.BLACK family: the label sits at the bottom of the key and its light, where it has one, is centred near the top.

## 0.9.9 — look tweaks

- **Scan processor** is black and white again by default (colouriser off, monochrome tube). Turn *Colouriser* up on the display tab for the coloured version.
- **Clean emboss** now comes before **Silver emboss** in the look grid.

## 0.9.8 — MP4 everywhere, scrubbing, live cam light

- Recordings are now encoded to MP4 (H.264) in the page with WebCodecs and muxed with mp4-muxer, instead of relying on the browser's MediaRecorder. This gives MP4 in browsers whose recorder can only make WebM, such as Brave and Chrome on Android. Timestamps follow the clock, so a take plays at real speed even if frames are dropped. MediaRecorder (often WebM) is used only where WebCodecs H.264 is unavailable.
- Scrubbing: drag the time slider under the picture, with a mouse or a finger. The video follows while you hold it and plays on when you let go. On phones the slider and its knob are larger.
- The **live cam** light sits to the left of its label.
- **open picture / video** is renamed **open image / video**.

## 0.9.7 — the three main keys on top

- The top bar now holds the three main keys: **open picture / video** (green), **live cam** (grey, its light turns green when on) and **capture** (grey, with a red light that pulses while recording).
- **Pause** moved to a small Ⅱ key beside the time under the picture. Space still pauses.
- The **clear** button is gone. Choosing a look or loading a source already clears signal and frame memory; press **C** if feedback runs away.

## 0.9.6 — look order, live cam, centred keys

- Looks reordered, strongest first and grouped so neighbours belong together: relief tube, silver emboss, chrome · clean tube, clean emboss, herringbone · tape ghost, scan processor, neon wire · colouriser, hot circuit, edge bloom · voltage fold, lost lock, afterimage. FAULT now opens on Relief tube, and **reset** returns to it.
- The camera button is now **live cam**.
- Text is centred in every key. Indicator lights (the console tabs, live cam) sit at the top centre of the key instead of pushing the text aside.

## 0.9.5 — compact phone layout

- Phones (under 700 px wide): the picture sits at the top, then all fifteen looks as small tiles in five columns, so both are on the first screen. Then source, the circuit console, memory and capture.
- Panels fold like xenoglot's: tap a title (with the green ›) to open or close it. Console, memory and capture start closed; inside the console, each group of sliders folds too, with the first one open.
- The picture area on phones takes the shape of the source, so a 9:16 clip fills it instead of sitting in a 16:9 box.
- Buttons are a little more compact everywhere (30 px keys, 34 px transport).

## 0.9.4 — scan processor look

- The **Scan processor** look now starts at scan displacement 1, 300 scan lines, colouriser 1, 6 colour bands and colour shift 1, on a colour tube (the black-and-white tube hid the colouriser).

## 0.9.3 — camera button

- The camera is now a grey **camera** button next to open picture / video, instead of an entry in the demo list. Its light turns red while the camera is on; press it again to turn the camera off.
- Choosing a demo now always releases the camera.

## 0.9.2 — camera input

- **camera** (next to open picture / video) uses your camera as the source, at up to 1080p. The browser asks for permission the first time. Video stays on your computer.
- With the camera on, **capture** records from now until you press stop, then downloads (a camera has no start or end to rewind to). Takes are named `fault_camera_01` and so on.
- Choosing a demo or loading a file switches the camera off. If the camera cannot start, the source goes back to the demo with a message saying why.
- The desktop app declares its camera use for macOS.

## 0.9.1 — family rules

Brings FAULT in line with the JAS.BLACK tool family's shared interface rules.

- **One purple:** the interface violet (value readouts, the 1080p mark, bypass, the interferer highlight, guide headings) is now `#8b6cff`, as in every family tool. The *show mask* tint uses the same purple.
- **Right-click resets any setting,** not only sliders: tube type, the mask and parts on/off keys (*invert*, *show mask*, *split into parts*, *show parts*, *cut-out holes*), the demo source and bypass return to their state when the page loaded. Action keys keep the normal menu.
- **Dot grid:** the background dots are finer and fainter (16 px spacing), dark and light.
- **Key bar:** the footer under the monitor lists the keys as small raised keys, ending with "right-click a setting resets it". Hidden on touch phones.
- The unused numbered-step badge style is gone (FAULT has no easy mode, so its panels carry plain titles).

## 0.9.0 — parts

A new **parts** tab splits any picture or video into ten parts and lets each be treated separately.

- **split into parts** divides the frame by colour and position (a running k-means with ten centres). The centres keep adjusting as the video plays, so each part stays with its region or object. It works on any scene, runs offline and needs no model.
- Click a part on the picture, or its numbered swatch, to choose it. Each part has its own **effect amount**, **size**, **move across**, **move up / down** and **colour shift**.
- **show parts** displays the split as flat colours. **cut-out holes** leaves black where a moved or resized part used to be; otherwise the original stays underneath. **re-split** divides the current frame afresh. **Keep parts together** balances colour against position: low values group by colour wherever it is, high values make compact regions.
- Parts are found by colour and place, not by recognising objects, so one object with several colours becomes several parts, and two things of the same colour close together can share one.
- Part settings are not saved in patches yet.

## 0.8.2 — three more looks

- **Chrome:** the relief bevels on a black-and-white tube with hard contrast, for a polished-metal picture.
- **Neon wire:** the scan processor drawn in colouriser bands on a fine Trinitron mask, with heavy glow.
- **Tape ghost:** a soft, smeared slot-mask picture with trailing colour, line streaks and a delayed ghost of the signal.

## 0.8.1 — tube type: none

- The tube type list ends with **none** (was "flat"). It resets every setting a tube type changes, so the picture goes back to exactly how it was before a tube was chosen, and it is highlighted when no tube is on.

## 0.8.0 — video-synth looks, tidier stage, current guide

- **Scan processor** (display tab, Video synth): redraws the picture as bright scan lines on black and pushes each line up by the brightness under it, after the Rutt/Etra scan processor. New look: **Scan processor**.
- **Colouriser** (display tab, Video synth): cuts brightness into bands and gives each its own saturated colour with hard edges, after keyer-colourisers such as the Paik/Abe. New look: **Colouriser**, combined with frame feedback.
- The look grid now holds twelve looks.
- Removed the frame-rate readout above the stage and the input → display strip under it.
- The in-app guide (the **guide** button) is rewritten to cover the current tabs, capture, mask and keys.

## 0.7.6 — one workspace

- Removed the console / output switch and the output-only view (and its **H** key). Use fullscreen to see the picture alone.

## 0.7.5 — interferer off, show mask

- Interferer / input B has three choices: **＋ clip** (load a second picture or video), **bars** (generated colour bars) and **none** (turns the second input off). Before, there was no way back to no interferer once one was chosen.
- **show mask** on the mask tab tints the areas the effect reaches in hatched purple. It is shown on screen only and never appears in captures.

## 0.7.4 — output keeps the source's shape

- The picture, saved PNGs and recordings now take the shape of the loaded picture or video: 9:16 stays 9:16 (1080 × 1920), 4:5 becomes 1288 × 1610, 16:9 stays 1920 × 1080. Each is about the same number of pixels as 1080p, with the long side at most 1920. The built-in demos stay 16:9.
- The signal raster scales with the frame, so scanlines, carrier texture and the tube mask have the same density in any shape.
- *Screen shape 4:3* applies only to landscape pictures wider than 4:3.
- A recording that captured no frames (the picture rendered too slowly) now says so instead of silently producing nothing.

## 0.7.3 — record live

- New **record live** button in the capture panel: records what is on screen from that moment until you press stop, without rewinding. Use it to capture yourself moving the controls.
- The main **capture** button is unchanged: a picture saves at once, a clip records from start to end. Every finished capture downloads automatically.

## 0.7.2 — capture records the whole clip as MP4

- With a video loaded, **capture** rewinds to the first frame, records the clip once through and stops by itself at the end. Press **stop** to finish early. Animated pictures record one full loop. The built-in demos record until you press stop.
- Recordings are MP4 (H.264) where the browser can make them: current Chrome, Edge and Safari. Firefox cannot, so it saves WebM and says so.
- The finished take downloads automatically, named after the source, and stays listed in the capture panel.

## 0.7.1 — selections follow video

- A clicked selection (smart select or wand) now follows its subject through video, animated pictures and the demos. FAULT learns the colours of the selected area on the frame you clicked, then each frame keeps the pixels with those colours near where the selection was a frame earlier. It runs on the GPU every frame.
- If the subject is lost (a cut, a loop, or a very fast move), FAULT looks for its colours across the whole picture and carries on from there. That can also pick up other areas of the same colour.
- *Follow in video* turns this off (the selection then stays fixed on the screen). *Follow reach* sets how far the subject may move between frames; at maximum the selection is everything with the learned colours.
- Following is by colour, so it works best when the subject's colours differ from what is around it.

## 0.7.0 — effect on part of the picture

A new **mask** tab limits the effect to a selection; everywhere else shows the clean source.

- **Key from the picture:** select a brightness band, or a colour picked from the stage with *pick key colour*. The key is computed live from the source, so it follows moving video.
- **Smart select:** click an object to select it, using a small Segment Anything model (SlimSAM) that runs in the browser. Nothing is uploaded. The model and its runtime (about 36 MB) download on first use from jsDelivr and Hugging Face, so the first use needs an internet connection; if they cannot load, FAULT falls back to the wand.
- **Colour wand:** click to select the connected area of similar colour. Works offline.
- Click adds to the selection, Alt-click removes. *Invert*, *Feather*, *clear selection* and *mask off* are in the tab. Clicked areas stay fixed on the screen and are cleared when a new source loads; the selection is kept when you change look.
- The page's content security policy now allows those two hosts, for smart select only.

## 0.6.5 — full-screen picture

- Looks and tube types no longer curve the screen, so the picture fills the frame edge to edge with square corners. *Screen curve* on the tube tab brings back the bulged glass, rounded corners and black surround.

## 0.6.4 — capture

- The record button is now **capture**. With a still picture loaded it saves a 1080p PNG immediately; with a video, an animated picture or a built-in demo it records as before.
- Saved pictures always use your exact tube settings, not the coarser on-screen preview.
- Every look now starts in 16:9. *Screen shape* on the tube tab still switches to a 4:3 tube, and choosing a tube type no longer changes the shape.

## 0.6.3 — tidier panels

- Removed the 1 to 4 number badges from the left panel titles.
- Capture panel says each thing once: size and frame rate on one line, "video only, no audio" below, then your takes.

## 0.6.2 — clean looks

- **Colour cleanup (comb filter)** on the display tab: removes the rainbow speckle that fine black-and-white detail picks up in composite video, by averaging each line's colour with the next (the carrier flips phase between lines, so false colour cancels and real colour stays). Vertical colour detail is slightly softened, as on sets with a comb filter.
- Two new looks with strong blacks and little colour noise: **Clean tube** (a sharp PVM picture with a light mask and no bending artefacts) and **Clean emboss** (the relief bevels without the carrier texture).

## 0.6.1 — tube model checked against published figures

- **Phosphor colour:** the tube now uses the SMPTE-C (P22) phosphor primaries, converted for an sRGB screen, in place of a hand-picked tint. *White point* moves between D65 (studio monitors) and D93 (x 0.283, y 0.298), the cooler white Japanese consumer sets were aligned to.
- **Mask pitch:** Sony PVM stays at 3 px per triad, which matches a 20-inch PVM (0.25 to 0.31 mm stripe pitch, 800 TV lines, roughly 415 to 515 triads across). Consumer types are coarser, in line with their roughly 300 TV lines: Trinitron TV 5 px, Slot-mask TV 5.5 px, Dot-mask set 5 px.
- **Damper wires:** aperture-grille tubes show the two faint horizontal shadows of their damper wires.
- Colour phosphors decay in tens of microseconds, far less than a frame, so the model adds no frame-to-frame trails.

## 0.6.0 — cathode-ray tube model and tube types

- **Tube model** (tube tab, *Cathode-ray tube* on): the screen stage now works in linear light the way a tube does. The signal drives the guns through a 2.4 power law; each scanline is a Gaussian electron spot that swells with brightness, so bright lines merge and dim lines stay thin; the mask (aperture-grille stripes, staggered slots or dot triads) is applied to light and averaged over each output pixel; light scatters in the faceplate as bloom and halation; phosphor colour and white point (6500K to 9300K) are applied; highlights roll off without shifting hue.
- **Tube types**: Sony PVM, Trinitron TV, Slot-mask TV, Dot-mask set, Mono monitor and Flat. Each is a starting point modelled on the general character of that kind of set, not a measurement of a specific unit.
- New controls: Picture (contrast), Black level cut, Scanline beam, Visible lines, Focus, Phosphor colour, Monochrome tube, Cylindrical tube, Halation, Glass reflection. Mask pitch and strength moved from the display tab to the tube tab.
- **Disorder** (carrier texture): the herringbone no longer repeats on a fixed zigzag. Its arms change length and lean, it drifts differently across the width, jumps at the occasional seam, comes and goes in patches, and hardens toward on/off dots.
- Relief tube, Silver emboss and Herringbone now use the tube model (Trinitron TV, Sony PVM and Slot-mask TV).

## 0.5.0 — relief, carrier texture and the tube

Built from a study of 47 photographs of bent video on CRT screens.

- **Relief** (bend tab): the picture through a coupling capacitor that is too small, then amplified until it clips. Flat areas settle to grey while every edge becomes a bright bevel with a shadow trailing behind it, so shapes look inflated or pressed in metal. Controls: Relief, Flatten to grey, Edge gain, Droop length, Line streaks.
- **Carrier texture** (new tube tab): the colour carrier shows in the brightness as a dot pattern. Weave turns the checkerboard into a drifting herringbone that bends around the picture. Chroma smear trails colour to the right of shapes.
- **Tube** (new tube tab): 4:3 screen shape, screen curve with a black surround, unbroken vertical stripe mask, glow, dark corners and a cool tint.
- Three new looks: **Relief tube**, **Silver emboss** and **Herringbone**.
- Line bending now defaults to off, so the picture no longer wobbles unless you ask for it. Lost lock keeps its tearing.
- Patch format is version 3. Version 1 and 2 patches still load; controls they do not mention take their defaults.
- All new controls default to off, so the existing looks are otherwise unchanged.

## 0.4.2 — icon and link preview

- New FAULT icon (a torn signal wave, green with a violet ghost) for browser tabs, bookmarks and home screens: SVG, 32 px PNG, .ico, Apple touch icon, 192/512 px manifest icons.
- Link-preview card (1200 × 630) for pasted links in iMessage, Slack, Discord, X and others, in the same style as the other JAS.BLACK tools.
- Web manifest, Open Graph and X card tags. Deploy now publishes `public/` beside the page. Sources are in `design/`.

## 0.4.1 — dropping and media

- Drop files anywhere on the page. The browser never opens or downloads a dropped file any more (previously a drop that missed the stage handler could open the picture or download a .mov).
- The drop highlight no longer flickers while dragging over the stage.
- Drop onto **interferer / input b** to load the second signal (purple highlight). Two files at once fill both inputs. Patch `.json` files can be dropped too.
- Animated GIF, WebP, APNG and AVIF now play and loop (decoded with WebCodecs), with seeking.
- Files without a browser-supplied type (often .mov and .mkv) are recognised by extension. Pictures go through a canvas, which adds SVG and very large photos.
- Clear messages for undecodable files, such as ProRes .mov in Chrome or HEIC outside Safari.

## 0.4.0 — JAS.BLACK tool family

Brought FAULT in line with Code Painter, SnipSnap and Growth:

- Looks are now picture tiles (three per row, lowercase captions), rendered from FAULT's own engine with the Orbit demo.
- Cutting-mat dot grid behind the console, baked as a small PNG tile rather than a live gradient.
- Header status LEDs: **live**, plus **rec**, which turns red while recording.
- Keyboard hints shown as `kbd` chips. Notifications moved to the bottom right and are fully hidden when inactive.
- Section titles use the family's wider tracking and heavier weight.
- Page description, theme colour and favicon for hosting at fault.jas.black.
- Repository set up for GitHub Pages, with a CI check that FAULT.html matches src/.

## 0.3.0 — Code Painter family

The interface follows JAS.BLACK's Code Painter at https://paint.jas.black/ and https://github.com/JasBlack/code-painter (reference commit 2811be4):

- Archivo branding and IBM Plex Mono controls, bundled locally and embedded in FAULT.html.
- The same charcoal/light console colours with green #39ff88 and violet #b36bff accents.
- Rounded keys, indicator lights, segmented controls, compact faders and grouped panels.
- Sources, looks and capture on the left; the video stage in the centre; the circuit console on the right.
- Header transport, **console / output** views, and a **light / dark** toggle. **H** hides or restores the side panels. Theme preference is saved locally when browser storage is available.

All video processing, RGB controls, patch format and recording functions are retained from 0.2. Interface theme and output-only view do not affect exported video. The engine source is byte-identical to 0.2.

Typography is under the SIL Open Font License; the licence files are in src/fonts. The application includes no Code Painter media or processing code.

## 0.2.0 — clearer output and adjustable RGB lights

Open **03 Display** (selected at startup):

- **RGB cell size:** 3–24 output pixels per RGB group. Small cells give a fine phosphor texture; large cells make individual lights obvious. This changes display texture independently of the bend frequency.
- **RGB light strength:** blend from no visible mask (0) to fully separated RGB apertures (1). Try 0.35–0.6 with cell size 6–10. Use fullscreen to judge the finest cells; downscaling a 1080p canvas inside the UI can soften or alias small patterns.
- **Edge sharpness:** bounded sharpening of the processed picture. Default 0.65; higher values can create halos.
- **Source detail:** adds aligned high-frequency luminance detail from the source while keeping the bent colour. This is an artistic hybrid, not pure composite emulation; it fades out when the second signal is fully mixed in.

Output and recording are now 1080p. The signal model is 2048 × 576, and the built-in generators render at 1080p. This costs more GPU time than 0.1. Display texture is applied after feedback so that it does not build up each frame. It is included in recorded output; bypass stays clean.

Version 1 patch files still load, using the new defaults for missing display controls. Because the signal resolution changed, old patches can look finer and are not guaranteed to be pixel-identical.

## 0.1.0

First prototype.
