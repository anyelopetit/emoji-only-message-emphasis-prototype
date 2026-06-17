export const EMOJI_CATALOG = [
  // Smileys
  { char: "😀", label: "grinning face", keywords: ["smile", "happy", "grin", "smiley"], group: "smileys" },
  { char: "😄", label: "grinning face with smiling eyes", keywords: ["smile", "happy", "laugh", "joy"], group: "smileys" },
  { char: "😂", label: "face with tears of joy", keywords: ["laugh", "lol", "cry", "funny", "tears"], group: "smileys" },
  { char: "🥳", label: "partying face", keywords: ["party", "celebrate", "birthday", "fun"], group: "smileys" },
  { char: "😍", label: "smiling face with heart-eyes", keywords: ["love", "heart", "eyes", "crush", "adore"], group: "smileys" },
  { char: "😭", label: "loudly crying face", keywords: ["cry", "sad", "sob", "tears", "upset"], group: "smileys" },
  { char: "🥰", label: "smiling face with hearts", keywords: ["love", "heart", "happy", "affection"], group: "smileys" },
  { char: "😊", label: "smiling face", keywords: ["smile", "blush", "happy", "sweet"], group: "smileys" },
  { char: "😎", label: "smiling face with sunglasses", keywords: ["cool", "sunglasses", "chill", "rad"], group: "smileys" },
  { char: "🤩", label: "star-struck", keywords: ["star", "wow", "amazing", "excited", "eyes"], group: "smileys" },
  { char: "😏", label: "smirking face", keywords: ["smirk", "sly", "sneaky", "flirt"], group: "smileys" },
  { char: "🤔", label: "thinking face", keywords: ["think", "hmm", "wonder", "question"], group: "smileys" },
  { char: "😅", label: "grinning face with sweat", keywords: ["sweat", "awkward", "nervous", "phew"], group: "smileys" },
  { char: "🙃", label: "upside-down face", keywords: ["upside down", "sarcasm", "silly", "irony"], group: "smileys" },
  { char: "😤", label: "face with steam from nose", keywords: ["angry", "steam", "triumph", "hmph"], group: "smileys" },

  // Gestures & skin tones
  { char: "👍", label: "thumbs up", keywords: ["like", "good", "yes", "approve", "thumbs"], group: "gestures" },
  { char: "👍🏽", label: "thumbs up medium skin tone", keywords: ["like", "good", "yes", "approve", "skin", "thumbs"], group: "gestures" },
  { char: "👎", label: "thumbs down", keywords: ["dislike", "no", "bad", "disapprove", "thumbs"], group: "gestures" },
  { char: "🙌", label: "raising hands", keywords: ["celebration", "praise", "high five", "clap", "hooray"], group: "gestures" },
  { char: "👏", label: "clapping hands", keywords: ["clap", "applause", "bravo", "well done"], group: "gestures" },
  { char: "🙏", label: "folded hands", keywords: ["pray", "please", "thanks", "hope", "namaste"], group: "gestures" },
  { char: "🤝", label: "handshake", keywords: ["deal", "shake", "agree", "partner"], group: "gestures" },
  { char: "✌️", label: "victory hand", keywords: ["peace", "victory", "two", "v sign"], group: "gestures" },
  { char: "🤞", label: "crossed fingers", keywords: ["luck", "hope", "cross", "fingers"], group: "gestures" },
  { char: "💪", label: "flexed biceps", keywords: ["strong", "muscle", "flex", "power", "workout"], group: "gestures" },
  { char: "👋", label: "waving hand", keywords: ["wave", "hello", "hi", "bye", "greet"], group: "gestures" },
  { char: "🫶", label: "heart hands", keywords: ["love", "heart", "hands", "care"], group: "gestures" },

  // Hearts & colors
  { char: "❤️", label: "red heart", keywords: ["heart", "love", "red", "romance"], group: "hearts" },
  { char: "💜", label: "purple heart", keywords: ["heart", "love", "purple", "violet"], group: "hearts" },
  { char: "🧡", label: "orange heart", keywords: ["heart", "love", "orange"], group: "hearts" },
  { char: "💛", label: "yellow heart", keywords: ["heart", "love", "yellow", "gold"], group: "hearts" },
  { char: "💚", label: "green heart", keywords: ["heart", "love", "green", "nature"], group: "hearts" },
  { char: "💙", label: "blue heart", keywords: ["heart", "love", "blue"], group: "hearts" },
  { char: "🖤", label: "black heart", keywords: ["heart", "love", "black", "dark"], group: "hearts" },
  { char: "🤍", label: "white heart", keywords: ["heart", "love", "white", "pure"], group: "hearts" },
  { char: "💕", label: "two hearts", keywords: ["heart", "love", "two", "romance", "affection"], group: "hearts" },
  { char: "💖", label: "sparkling heart", keywords: ["heart", "love", "sparkle", "excited"], group: "hearts" },
  { char: "🟣", label: "purple circle", keywords: ["purple", "circle", "violet", "color"], group: "hearts" },
  { char: "🟠", label: "orange circle", keywords: ["orange", "circle", "color"], group: "hearts" },
  { char: "🟡", label: "yellow circle", keywords: ["yellow", "circle", "color", "gold"], group: "hearts" },

  // Celebration & fire
  { char: "🔥", label: "fire", keywords: ["fire", "hot", "lit", "flame", "heat", "amazing"], group: "celebration" },
  { char: "✨", label: "sparkles", keywords: ["sparkle", "shine", "star", "magic", "glitter"], group: "celebration" },
  { char: "🎉", label: "party popper", keywords: ["party", "celebrate", "confetti", "hooray", "congrats"], group: "celebration" },
  { char: "🚀", label: "rocket", keywords: ["rocket", "launch", "fast", "space", "blast"], group: "celebration" },
  { char: "🏆", label: "trophy", keywords: ["trophy", "win", "champion", "award", "first"], group: "celebration" },
  { char: "⭐", label: "star", keywords: ["star", "shine", "great", "rating"], group: "celebration" },
  { char: "💯", label: "hundred points", keywords: ["100", "perfect", "yes", "fire", "great"], group: "celebration" },
  { char: "🎊", label: "confetti ball", keywords: ["confetti", "party", "celebrate", "congrats"], group: "celebration" },
  { char: "🌟", label: "glowing star", keywords: ["star", "glow", "bright", "shine", "great"], group: "celebration" },
  { char: "🎯", label: "bullseye", keywords: ["target", "goal", "bullseye", "aim", "hit"], group: "celebration" },

  // Flags
  { char: "🇺🇸", label: "flag United States", keywords: ["flag", "usa", "america", "us", "united states"], group: "flags" },
  { char: "🇲🇽", label: "flag Mexico", keywords: ["flag", "mexico", "mx", "mexican"], group: "flags" },
  { char: "🇨🇦", label: "flag Canada", keywords: ["flag", "canada", "ca", "canadian"], group: "flags" },
  { char: "🇧🇷", label: "flag Brazil", keywords: ["flag", "brazil", "br", "brazilian"], group: "flags" },
  { char: "🇬🇧", label: "flag United Kingdom", keywords: ["flag", "uk", "britain", "england", "united kingdom"], group: "flags" },
  { char: "🇪🇸", label: "flag Spain", keywords: ["flag", "spain", "es", "spanish"], group: "flags" },
  { char: "🇫🇷", label: "flag France", keywords: ["flag", "france", "fr", "french"], group: "flags" },
  { char: "🇩🇪", label: "flag Germany", keywords: ["flag", "germany", "de", "german"], group: "flags" },

  // ZWJ sequences
  { char: "👩🏽‍💻", label: "woman technologist medium skin tone", keywords: ["developer", "programmer", "coder", "tech", "woman", "laptop"], group: "people" },
  { char: "👨‍👩‍👧‍👦", label: "family man woman girl boy", keywords: ["family", "parents", "kids", "children", "household"], group: "people" },
  { char: "👩‍💻", label: "woman technologist", keywords: ["developer", "programmer", "coder", "tech", "woman"], group: "people" },
  { char: "👨‍💻", label: "man technologist", keywords: ["developer", "programmer", "coder", "tech", "man"], group: "people" },
  { char: "👩‍🎨", label: "woman artist", keywords: ["artist", "paint", "creative", "woman"], group: "people" },
  { char: "🧑‍🚀", label: "astronaut", keywords: ["astronaut", "space", "rocket", "nasa"], group: "people" },
];

/**
 * Search emoji by label and keywords (case-insensitive).
 * Returns the full catalog when query is empty or whitespace-only.
 */
export function searchEmoji(query) {
  const q = query.trim().toLowerCase();
  if (!q) return EMOJI_CATALOG;
  return EMOJI_CATALOG.filter(
    ({ label, keywords }) =>
      label.toLowerCase().includes(q) || keywords.some((k) => k.includes(q)),
  );
}
