[![Page BigBang Skill — AI drafts. You edit.](docs/overview/en.png)](https://woshidawenxi.github.io/PageBigBang-Skill/)

[Try the interactive guide](https://woshidawenxi.github.io/PageBigBang-Skill/) · [中文原理页](https://woshidawenxi.github.io/PageBigBang-Skill/guide-cn.html) · [中文 README](README.zh-CN.md)

## How it works

The most important finding in your weekly report is three screens down. Open BigBang and drag the finding to the top. The surrounding cards slide into place.

1. **Move a section.** Click the cloud once to rearrange whole cards.
2. **Edit inside it.** Click again to rewrite a heading, move a paragraph, or split a long card in two.
3. **Hand off the rest.** Pin a comment or screenshot to the relevant block. Copy the collected notes and source locations into your agent chat. Save keeps your edits in this browser and leaves the original HTML intact.

[Download English skill](https://github.com/Woshidawenxi/PageBigBang-Skill/releases/download/v0.1.0/PageBigBang-EN.zip) · [下载中文 Skill](https://github.com/Woshidawenxi/PageBigBang-Skill/releases/download/v0.1.0/PageBigBang-CN.zip)

## Install

Download the [English skill](https://github.com/Woshidawenxi/PageBigBang-Skill/raw/refs/heads/main/dist/PageBigBang-EN.zip) or the [Chinese skill](https://github.com/Woshidawenxi/PageBigBang-Skill/raw/refs/heads/main/dist/PageBigBang-CN.zip). Unzip one package into your agent’s skills directory. For Codex, check that `~/.codex/skills/pagebigbang/SKILL.md` exists. Open a new chat and ask for an editable HTML report.

## Try it on an existing report

With Python 3.10+ installed, run this from the directory containing the unzipped skill:

```sh
python pagebigbang/scripts/attach.py report.html -o report.editable.html
```

Open the new file on the same computer. Click **BigBang** to move cards. Choose **Go deeper** to edit text, reorder paragraphs, or split a card. Ctrl+Z (⌘Z on Mac) undoes a split.

## Review several blocks together

Select a card and open its comment bubble. Paste an annotated screenshot and choose **Done**. The local helper writes the image to your Documents/PageBigBang/Screenshots folder. **Copy instructions to paste** collects notes, source locations and image paths into one brief. For a remote chat, attach the images separately.

**Save** returns to reading and keeps edits in this browser for this page version. It does not overwrite the original file. To send reviewed blocks to your authenticated local Codex CLI, use the optional `--agent` flag. Do not publish paired HTML containing local connection keys. The public guide is unpaired.

## Develop

The portable skill lives in `pagebigbang/`. Run `python build_release.py` to build the two language packs. `app.py` and `editor.html` are the earlier standalone editor; its file export workflow differs from the portable skill.

## License

Source available under the [PolyForm Noncommercial License 1.0.0](LICENSE). Commercial use is not granted by this release.
