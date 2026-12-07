# The Faithful Sheriff Clips (site)

Static site, no build. Host anywhere (GitHub Pages).

- `assets/config.js`: Twitch login, clips YouTube link, `clipsChannelId` (UC...), playlists, schedule.
- He renames his Twitch channel now and then, and Twitch does not forward an old name. `twitchId` is the account
  number, which never changes, and `aliases` lists every name the channel has had. The page checks which name
  belongs to the number and uses it for the player, chat and links. After a rename: add the new name to
  `aliases`, set `twitch` to it, and update the TikTok and X tiles in `index.html` by hand.
- `clips.json`: the Wanted Board. `.github/workflows/refresh-wanted-board.yml` keeps it current every hour from
  the clips channel's public feed (new public Shorts in, taken-down ones out); entries can also be added by hand:
  `{"id": "<11-char YouTube id>", "title": "...", "game": "World of Warcraft", "date": "2026-11-25"}`.
  Newest 12 show. Empty file + `clipsChannelId` set = shows the channel's uploads playlist instead.
- Twitch player and chat use the page's own hostname as `parent`, so any domain works with no edit.
- Live status: decapi.me (public). Daily verse: KJV (public domain), rotates daily.
- Rules: positive voice, kids filter, no drama. Never the Sheriff's avatars (peanut, cat sheriff).
