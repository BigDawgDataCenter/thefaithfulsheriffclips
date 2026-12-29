# The Faithful Sheriff Clips (site)

Static site, no build. Host anywhere (GitHub Pages).

- `assets/config.js`: Twitch login, clips YouTube link, `clipsChannelId` (UC...), playlists, schedule.
- This site is about one name only. `twitchId` is the account number behind the Twitch name, and it never
  changes. The page asks decapi.me whether the name still belongs to that number. If the channel stops using
  the name, the site goes quiet by itself: the Stage, the countdown and every link to Twitch and to his own
  accounts disappear, and the clips stay. It wakes up by itself when the name is back. Nothing here names or
  links any other name he has streamed under.
- The lookup can take several seconds, so the page does not wait for it. It opens the way `expect` in
  `config.js` says (`'awake'` or `'asleep'`) and switches over by itself when the answer says otherwise. If the
  lookup cannot run, the page stays as it opened. Set `expect` to match when the channel changes its name, so
  visitors see the right page from the first second.
- `clips.json`: the Wanted Board. `.github/workflows/refresh-wanted-board.yml` keeps it current every hour from
  the clips channel's public feed (new uploads in, changed titles copied, taken-down ones out). Entries can also be
  added by hand, and one that names a `game` keeps the title you typed:
  `{"id": "<11-char YouTube id>", "title": "...", "game": "World of Warcraft", "date": "2026-11-25"}`.
  Newest 12 show. Empty file + `clipsChannelId` set = shows the channel's uploads playlist instead.
- Twitch player and chat use the page's own hostname as `parent`, so any domain works with no edit.
- Live status: decapi.me (public). Daily verse: KJV (public domain), rotates daily.
- Phones: under 600px wide the Wanted Board shows two posters a row. A clip that is playing takes the whole
  row, so YouTube's player stays bigger than the 200 by 200 it requires. Under 720px the section links sit
  on a second header row so a thumb can reach Clips, Daily Word and Follow.
- After changing any file in `assets/`, bump `?v=` on its links in index.html, privacy.html, terms.html and
  404.html (today `?v=20261222a`). GitHub Pages lets browsers keep a file for 10 minutes, so without it a visitor can
  get the new page with the old stylesheet.
- Winter: from December 8 to January 2 the Wanted Board has snow on its beam (`beam-snow.svg`) and a wreath made from
  a lariat (`lariat-wreath.svg`), and Christmas Eve and Christmas Day have a verse of their own. All of it comes and goes
  by the dates in `config.js` (`winterBoard`, `verseOn`), every year. To take it down early, empty the list and bump `?v=`.
- `og-image.jpg` (the picture on a shared link) is `tools/share-card.html` at 1200 x 630. The page's description says
  nothing about when he streams, so it stays true while the site is asleep.
- Rules: positive voice, kids filter, no drama. Never the Sheriff's avatars (peanut, cat sheriff).
- No ministry lines anywhere (no gospel or mission taglines, no sermon or pastor links): only Bible quotes and
  his own quotes, like the daily verse and "Did you talk to God today?".
