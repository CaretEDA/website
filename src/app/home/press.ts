/**
 * Press coverage, newest first. The hero's briefing rail gives the first two a card each (PRESS_IN_HERO).
 * To add coverage, put a new entry at the top; titles are as the outlet published them.
 * `source` names where the link opens (the outlet), `section` the show or column (shown where the card has
 * room) and `action` says what the link does there.
 * `image`: the card's picture (a 576px-wide WebP in assets/press), cropped to a short strip; `focusY` is where
 * the strip sits in it, from 0 (top) to 1 (bottom), default 0.5. On hover the whole picture unfolds, in its own
 * shape: `ratio` is its width / height (default 16 / 9). `strip` (optional) is a tighter crop shown in the strip
 * at rest instead of a band of `image`; on hover it fades as the whole `image` unfolds.
 */
export interface PressItem { source: string; section?: string; title: string; href: string; action: string; image: string; focusY?: number; ratio?: number; strip?: string }

export const PRESS: PressItem[] = [
  {
    // CaretEDA's own LinkedIn post about the episode (it links the YouTube video)
    source: 'LinkedIn',
    section: 'Chai and Chips',
    title: 'The Business of AI in Chip Design ft. CaretEDA, Part 1',
    href: 'https://www.linkedin.com/posts/careteda_vlsi-semiconductors-chipdesign-activity-7538534107551580160-dgQ-',
    action: 'View on LinkedIn',
    image: 'assets/press/chai-and-chips-part-1.webp', // the episode artwork from the LinkedIn post
    focusY: 0.4,
  },
  {
    source: 'EE Herald',
    section: 'Future Watch',
    title: "Three Ex-Synopsys Engineers, One Trillion-Dollar Bet: Inside CaretEDA's Open Source, AI-Native Approach to Chip Design",
    href: 'https://www.eeherald.com/section/future-watch/p1788635578695nwn2threeexsynop',
    action: 'Read on EE Herald',
    // collage from the EE Herald conversation; at rest the strip shows its top row (the three co-founders)
    image: 'assets/press/eeherald-story.webp',
    strip: 'assets/press/eeherald-story-strip.webp', // the top row alone, so no gap or next row peeks in
    focusY: 0,
    ratio: 720 / 512,
  },
];

export const PRESS_IN_HERO = 2;
