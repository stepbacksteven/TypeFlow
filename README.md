# TypeFlow for Google Docs

TypeFlow is a Chrome extension that progressively inserts text into Google Docs at a speed you choose.

## Features

- Insert text into a Google Docs document at an adjustable words-per-minute rate.
- Pause, resume, or reset text insertion.
- Optionally add short pauses after punctuation.
- Dictate text with your microphone.
- Automatically filter common filler sounds and add punctuation during dictation.
- Move and resize the floating toolbar.

## Requirements

- Google Chrome.
- Permission to install unpacked Chrome extensions.
- A Google Docs document.

## Install

1. Open the [TypeFlow GitHub repository](https://github.com/stepbacksteven/TypeFlow).
2. Click the green **Code** button and select **Download ZIP**.
3. Extract the downloaded ZIP file.
4. Open `chrome://extensions` in Chrome.
5. Turn on **Developer mode**.
6. Click **Load unpacked**.
7. Select the `extension` folder inside the extracted TypeFlow folder.

TypeFlow should now appear in your Chrome extensions list.

## Use TypeFlow

1. Open or reload a Google Docs document.
2. Find the TypeFlow toolbar near the top-right of the document.
3. Type or paste text into the toolbar. You can also select the microphone button to dictate.
4. Click in the document where you want the text inserted.
5. Set your typing speed. Enable **Punctuation pauses** if you want short waits after punctuation.
6. Select **Begin** to start inserting text.
7. Use **Pause** and **Resume** to control insertion.
8. Select **Reset** to return to the beginning.

To finish dictating, select the red microphone button.

## Update

1. Download and extract the latest TypeFlow files.
2. Open `chrome://extensions`.
3. Find TypeFlow and select **Reload**.
4. Reload your Google Docs tab.

If you moved the project folder, use **Load unpacked** to select the new `extension` folder.

## Troubleshooting

- If the toolbar does not appear, reload the Google Docs tab.
- If Chrome blocks installation, your device administrator controls extension installation. Ask them to approve it.
- TypeFlow uses Chrome's debugger permission to insert text into the focused Google Docs document. Chrome may show a debugging notification while the extension is active.
- Microphone dictation depends on speech-recognition support in your browser and may require microphone permission.

## Feedback

To report a problem or request a feature, open an issue in the [TypeFlow GitHub repository](https://github.com/stepbacksteven/TypeFlow).
