# Draftboard privacy

Draftboard collects nothing. It has no server, no analytics and no account of its own, and the plugin author receives no data from it.

What it stores, and where:

- **Your boards** are Claude artifacts in your own claude.ai account. Each board saves its content (shapes, text, images, comments) in that artifact's own storage on claude.ai. Anthropic's terms and privacy policy cover that storage. People you share a board with can view it.
- **Version history** is saved with each board, in a space of that artifact that is private to you: up to 30 automatic versions and 50 named ones. So something you delete from a board can stay in its older versions.
- **A copy in your browser**: a board you open also keeps its content, its pictures, the last saved copy, your undo steps and small settings (such as the font you last used) in that browser's own storage, so it opens fast and no edit is lost. Clearing the browser's data for claude.ai removes it. This applies to people you share a board with too.
- **Your editor link** is written to `~/.claude/draftboard/engine.json` on your computer: the link to your private Draftboard engine artifact and its version. Delete the file to forget it; the next `/draftboard` publishes a new engine.
- **Fonts**: an open board loads the Caveat font from Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`), so your browser contacts Google when a board opens.

Nothing is kept for any set time by Draftboard itself: boards stay until you delete the artifacts, the browser's copy stays until you clear it, and the local file stays until you delete it or uninstall.

Draftboard is not aimed at people under 18.

Questions: open an issue at https://github.com/vecartier/draftboard/issues.
