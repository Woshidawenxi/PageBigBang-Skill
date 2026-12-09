[![Page BigBang Skill](docs/overview/en.png)](https://woshidawenxi.github.io/PageBigBang-Skill/)

[English guide](https://woshidawenxi.github.io/PageBigBang-Skill/) · [中文说明页](https://woshidawenxi.github.io/PageBigBang-Skill/guide-cn.html) · [中文 README](README.zh-CN.md)

## How it works

Drag the finding to the top of your report, then double-click its heading to edit it. For changes you want your agent to make, pin a comment and a screenshot to the chart. Copy the notes into one brief and paste it into your agent chat.

[![Drag the finding above the chart](docs/overview/live/en-01-wide.png)](docs/overview/live/en-01-wide.png) | [![Edit the heading inside the card](docs/overview/live/en-02-wide.png)](docs/overview/live/en-02-wide.png)
:---: | :---:
[![Pin a screenshot and comment to the chart](docs/overview/live/en-03-wide.png)](docs/overview/live/en-03-wide.png) | [![Copy both notes into one revision brief](docs/overview/live/en-04-wide.png)](docs/overview/live/en-04-wide.png)

## Install

Download the [English skill](https://woshidawenxi.github.io/PageBigBang-Skill/downloads/PageBigBang-EN.zip) or the [Chinese skill](https://woshidawenxi.github.io/PageBigBang-Skill/downloads/PageBigBang-CN.zip). Unzip one package into your agent’s skills directory. For Codex, check that `~/.codex/skills/pagebigbang/SKILL.md` exists. Open a new chat and ask for an editable HTML report.

## Try it on an existing report

With Python 3.10+ installed, run this from the directory containing the unzipped skill:

```sh
python pagebigbang/scripts/attach.py report.html -o report.editable.html
```

Open the new file on the same computer. Click **BigBang** to move cards. Choose **Go deeper** to edit text, reorder paragraphs, or split a card. Ctrl+Z (⌘Z on Mac) undoes a split.

## Review several blocks together

Select a card and open its comment bubble. Paste an annotated screenshot and choose **Done**. The local helper writes the image to your Documents/PageBigBang/Screenshots folder. **Copy instructions to paste** collects notes, source locations and image paths into one brief. For a remote chat, attach the images separately.

**Save** returns to reading and keeps edits in this browser for this page version. It does not overwrite the original file. To send reviewed blocks to your authenticated local Codex CLI, use the optional `--agent` flag. Do not publish paired HTML containing local connection keys. The public guide is unpaired.

## Present or share a final copy

For a presentation, choose **Present · Esc to return** to hide the controls. Press Esc to bring them back. To send the report to someone else, choose **Export clean HTML**. The copy keeps your applied edits and leaves out the editor and review notes. Include any linked local images or stylesheets in their original relative folders.

## Develop

The portable skill lives in `pagebigbang/`. Run `python build_release.py` to build the two language packs. `app.py` and `editor.html` are the earlier standalone editor; its file export workflow differs from the portable skill.

## License

Source available under the [PolyForm Noncommercial License 1.0.0](LICENSE). Commercial use is not granted by this release.
