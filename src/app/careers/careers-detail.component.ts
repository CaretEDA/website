import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { map } from 'rxjs';
import { ABOUT_COMPANY, applyHref, jobBySlug, jobMeta } from './jobs';

/** One role's page, /careers/<slug>, drawn from jobs.ts. An unknown slug goes back to the Careers section. */
@Component({
  selector: 'app-careers-detail',
  standalone: true,
  imports: [RouterModule],
  template: `
    @if (job(); as job) {
      <section class="job">
        <div class="job-wrap">
          <a [routerLink]="['/']" fragment="careers" class="back-link"><span class="arrow-back" aria-hidden="true"></span><span class="back-link__text">Back to careers</span></a>

          <header class="job-head">
            <div>
              <h1>{{ job.title }}</h1>
              <p class="micro role-meta">@for (m of meta(job); track m) { <span>{{ m }}</span> }</p>
            </div>
            <a class="action primary shrink-0" [href]="apply()">Apply now<span class="action__cap" aria-hidden="true"><span class="arrow"></span></span></a>
          </header>

          <section class="job-section">
            <h2>About the company</h2>
            <div class="job-prose">@for (p of company; track $index) { <p>{{ p }}</p> }</div>
          </section>

          <section class="job-section">
            <h2>About the role</h2>
            <div class="job-prose">@for (p of job.role; track $index) { <p>{{ p }}</p> }</div>
          </section>

          @for (s of job.sections; track s.heading) {
            <section class="job-section">
              <h2>{{ s.heading }}</h2>
              <div class="job-groups">
                @for (g of s.groups; track $index) {
                  <div>
                    @if (g.title) { <h3>{{ g.title }}</h3> }
                    <ul class="job-list">
                      @for (item of g.items; track $index) {
                        @if (isLead(item)) { <li><strong>{{ item.lead }}</strong> {{ item.text }}</li> } @else { <li>{{ item }}</li> }
                      }
                    </ul>
                  </div>
                }
              </div>
            </section>
          }

          <section class="job-section job-quals">
            <div>
              <h2>Required qualifications</h2>
              <ul class="job-list">@for (item of job.required; track item) { <li>{{ item }}</li> }</ul>
            </div>
            @if (job.preferred.length) {
              <div>
                <h2>Preferred qualifications</h2>
                <ul class="job-list">@for (item of job.preferred; track item) { <li>{{ item }}</li> }</ul>
              </div>
            }
          </section>

          <div class="job-cta">
            <p>Apply for this role</p>
            <a class="action primary" [href]="apply()">Send your resume to careers&#64;careteda.com</a>
          </div>
        </div>
      </section>
    }
  `
})
export class CareersDetailComponent {
  private readonly router = inject(Router);
  private readonly slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map(p => p.get('slug'))));
  readonly job = computed(() => jobBySlug(this.slug() ?? null));
  readonly apply = computed(() => { const j = this.job(); return j ? applyHref(j) : ''; });
  readonly company = ABOUT_COMPANY;
  readonly meta = jobMeta;
  readonly isLead = (item: unknown): item is { lead: string; text: string } => typeof item === 'object' && item !== null;

  constructor() {
    effect(() => {
      if (this.slug() !== undefined && !this.job()) { this.router.navigate(['/'], { fragment: 'careers', replaceUrl: true }); return; }
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    });
  }
}
