// The one place to change channel facts. Walley's clipper writes clips.json; nothing here needs a rebuild.
window.SHERIFF = {
  // His Twitch channel. He renames it now and then, and Twitch does not forward an old name to the new one.
  // The account number never changes, so the page checks which of the names in `aliases` belongs to
  // `twitchId` right now and uses that for the player, the chat and every Twitch link.
  // `twitch` is the name used when that check cannot run: keep it on his current name.
  twitch: 'drwitnesserx',
  twitchId: '506265929',
  // Every name the channel has had, current one first. `name` is how he writes it himself.
  aliases: [
    { twitch: 'drwitnesserx', name: 'Dr.Witnesser X' },
    { twitch: 'thefaithfulsheriff', name: 'The Faithful Sheriff' }
  ],
  // The name this site is about. While the channel uses another one, the Stage says so in one line.
  home: 'thefaithfulsheriff',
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
  clipsFeed: 'clips.json'
};
