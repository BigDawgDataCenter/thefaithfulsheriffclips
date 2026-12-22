// The one place to change channel facts. Walley's clipper writes clips.json; nothing here needs a rebuild.
window.SHERIFF = {
  // His Twitch channel under this name, and the account number behind it. The number never changes.
  // The page checks that the name still belongs to the number. If the channel stops using this name,
  // the site goes quiet by itself: no player, no chat, no Twitch or social links, only the clips.
  // It wakes up by itself when the channel uses the name again. Nothing to edit either way.
  twitch: 'thefaithfulsheriff',
  twitchId: '506265929',
  // How the page opens while that check is still on its way (it can take several seconds):
  // 'awake' while his channel uses this name, 'asleep' while it does not. Only a head start: the check
  // still decides, and the page switches over by itself if this line is out of date.
  expect: 'asleep',
  // Clips channel on YouTube. Fill channelId (starts with UC) once the channel is public: the board then
  // falls back to the channel's uploads playlist whenever clips.json is empty.
  clipsYouTube: 'https://www.youtube.com/@TheFaithfulSheriffClips',
  clipsChannelId: 'UC-EzNwX9gzSiu9ZnsiOw7Jg',
  // Turn on once the channel has at least one public upload (an empty uploads playlist embeds as an error).
  uploadsFallback: false,
  // Optional playlists shown as filter tabs: { label, id } (YouTube playlist ids, PL...).
  playlists: [],
  // Stream schedule from his own profiles (December 2026): Monday to Friday, 9 AM Eastern.
  // `label` is the wording shown on the page; change it together with the hour.
  schedule: { days: [1, 2, 3, 4, 5], hour: 9, minute: 0, tz: 'America/New_York', label: 'Mon to Fri, 9 AM ET' },
  // Days he may well take off, every year, as month-day in the schedule's time zone. When the next stream
  // lands on one, the page says "if he streams on ..." instead of promising it.
  maybeDays: { '12-25': 'Christmas Day', '01-01': 'New Year\'s Day' },
  // Every year between these two days (month-day, the visitor's own calendar, both included) the Wanted Board
  // has snow on its beam and a wreath made from a lariat. Empty = never.
  winterBoard: ['12-08', '01-02'],
  // Days with a verse of their own instead of the daily one, as month-day.
  verseOn: {
    '12-24': ['The people that walked in darkness have seen a great light.', 'Isaiah 9:2'],
    '12-25': ['For unto us a child is born, unto us a son is given.', 'Isaiah 9:6']
  },
  clipsFeed: 'clips.json'
};
