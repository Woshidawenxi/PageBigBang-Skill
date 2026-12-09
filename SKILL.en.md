---
name: pagebigbang
description: Automatically attach the PageBigBang editing control when delivering HTML reports, dashboards, visualizations or interactive documents, even when the user does not mention editing.
---

## Presentation and handoff
Enable editing for drafts and reviews. For public pages, client delivery or a final presentation, deliver HTML without the editor by default. To keep edits to an existing draft, choose **Export clean HTML** and keep the working copy separately. The export includes applied edits, moves and splits. Editor controls, review notes, screenshot paths and pairing credentials are excluded. Keep relative assets alongside the file. Dynamic reports still require their original services. For a live presentation, choose **Present · Esc to return** to hide all editor UI until Esc or reload. This hides the interface only and does not sanitize the draft for sharing.

After generating a user-facing HTML file, run the bundled helper once per final entry point. Skip if a clean HTML deliverable is requested. For an existing document, write a sibling copy with -o to preserve the original and asset paths.

    python "<skill>/scripts/attach.py" report.html --agent

The English package defaults to English controls and keeps the report language unchanged. Open the report normally. Click BigBang for card editing and Go deeper for page-wide component editing. Drag siblings to reorder, double-click text to edit, or use Split at a component boundary.

Select a card and click its top-right comment icon. Paste screenshots into the comment field and inspect the thumbnails. Save is a separate control in both editing modes. Save persists manual edits and notes in this browser and returns to reading without downloading. A connected local agent receives one batch and its validated edits appear on the page. When offline or submission fails, Copy instructions to paste places the complete JSON on the clipboard for a chat. Original files stay untouched.
For service-rendered dashboards, integrate the control in the final HTML of the homepage and all user-facing HTML entry points. Visit the actual URL including its fragment. Verify exactly one visible control, both levels, and return to reading.

## Dashboard ordering and verification
Keep a metric group and its refresh timestamp inside one sortable container. Make the progress panel an adjacent sibling and preserve both outer nodes during polling. Test dragging in both directions, a polling update, and saving then reloading. After splitting, Ctrl+Z or Command+Z undoes the last edit. Text fields retain native undo.

Completing a note writes the original screenshot to Documents/PageBigBang/Screenshots on this computer. Copied instructions contain local file paths. For a remote chat, attach the files separately.

Noncommercial use only. See the included LICENSE.
