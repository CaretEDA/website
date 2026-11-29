import { Component, DestroyRef, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink, RouterOutlet, Scroll } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NavbarComponent } from './shared/navbar.component';
import { initCursorDots } from './shared/cursor-dots';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NavbarComponent],
  templateUrl: './app.html'
})
export class App {
  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    inject(DestroyRef).onDestroy(initCursorDots());
    const router = inject(Router);
    const pathOf = (url: string) => url.split('#')[0].split('?')[0];
    let previousPath: string | null = null;

    // Section links glide to their section only while you stay on the same page
    // (e.g. clicking "About CaretEDA" on the home page).
    // Arriving from another page — "Back to careers", "Back to Blog", the first load — lands instantly.
    // Back/forward restores the old position and new pages start at the top, both instantly.
    // Reduced-motion users never get the animation.
    const sub = router.events.pipe(filter((e): e is Scroll => e instanceof Scroll)).subscribe(e => {
      const nav = e.routerEvent;
      const path = pathOf('urlAfterRedirects' in nav ? nav.urlAfterRedirects : nav.url);
      const samePage = previousPath === path;
      previousPath = path;
      const instant = !samePage || matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (e.position) {
        const [left, top] = e.position;
        window.scrollTo({ left, top, behavior: 'instant' as ScrollBehavior });
      } else if (e.anchor) {
        const anchor = e.anchor;
        // wait one frame so the target section is rendered
        requestAnimationFrame(() => glideTo(document.getElementById(anchor), instant));
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  }
}

/**
 * Brings a section to the top of the screen.
 * - Going down, the nav slides away (see navbar: it hides while scrolling down), so the section lands at the
 *   very top and its own top padding is the air. Reserving the nav's height there left an empty 80px band.
 * - Going up, the nav comes back, so the section lands just below it.
 * Cards that are off screen use estimated heights (content-visibility), and a smooth glide draws them at their
 * real size on the way, so the page above the target can shrink mid-glide and the glide overshoots. When the
 * glide ends, one more glide settles it on the target; the sizes are real by then, so it is exact.
 */
function glideTo(el: HTMLElement | null, instant: boolean): void {
  if (!el) return;
  const goingUp = el.getBoundingClientRect().top < 0;
  const offset = goingUp ? (document.querySelector('header')?.getBoundingClientRect().height ?? 0) : 0;
  const behavior: ScrollBehavior = instant ? 'instant' as ScrollBehavior : 'smooth';
  const go = () => window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - offset), behavior });
  go();
  if (instant) return;
  const settle = () => {
    const top = el.getBoundingClientRect().top;
    const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
    if (Math.abs(top - offset) > 2 && !(atEnd && top > offset)) go();
  };
  if ('onscrollend' in window) window.addEventListener('scrollend', settle, { once: true });
  else setTimeout(settle, 1000);
}
