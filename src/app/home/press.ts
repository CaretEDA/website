/**
 * Press coverage, newest first. The hero's briefing rail gives the first two a card each (PRESS_IN_HERO).
 * To add coverage, put a new entry at the top; titles are as the outlet published them.
 * `source` names where the link opens and `action` says what the link does there.
 */
export interface PressItem { source: string; title: string; href: string; action: string }

export const PRESS: PressItem[] = [
  {
    // CaretEDA's own LinkedIn post about the episode (it links the YouTube video)
    source: 'LinkedIn · Chai and Chips',
    title: 'The Business of AI in Chip Design ft. CaretEDA, Part 1',
    href: 'https://www.linkedin.com/posts/careteda_vlsi-semiconductors-chipdesign-activity-7538534107551580160-dgQ-',
    action: 'View on LinkedIn',
  },
  {
    source: 'EE Herald · Future Watch',
    title: "Three Ex-Synopsys Engineers, One Trillion-Dollar Bet: Inside CaretEDA's Open Source, AI-Native Approach to Chip Design",
    href: 'https://www.eeherald.com/section/future-watch/p1788635578695nwn2threeexsynop',
    action: 'Read on EE Herald',
  },
];

export const PRESS_IN_HERO = 2;
