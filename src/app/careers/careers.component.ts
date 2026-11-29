import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { JOBS, jobMeta } from './jobs';

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [RouterModule],
  template: `
    <section class="chapter">
      <div>
      <div class="careers-grid">
        <div class="head">
          <h2>Careers</h2>
          <p>We're here to prove that bright minds with shared purpose can reshape entire industries.</p>
        </div>

        <div>
          <div class="careers-body">
            <p>
              Semiconductors are becoming the foundation of every major technological leap, from AI to energy to autonomy.
              The chip design community is at a rare inflection point: decades of incremental progress are giving way to
              AI-native workflows, open ecosystems, and open-source EDA that has matured across simulation, logic synthesis,
              physical design and verification.
            </p>
            <p>
              The next step in productivity won't come from isolated tools. It will come from end-to-end, AI-first design
              systems that learn your flow, protect your IP, scale with your team, and shorten the path from idea to silicon.
              That belief is why CaretEDA exists.
            </p>
            <p>
              We are an agentic-first organization, bringing agentic AI to EDA, and we measure success by how many customers
              we make successful. If no open role fits but you believe you can contribute, send your resume with a note to
              <a href="mailto:careers@careteda.com" class="text-link">careers&#64;careteda.com</a>.
            </p>
          </div>

        </div>
      </div>

      <!-- Open roles: tiles in a full-width grid under the intro, two to a row (one on phones), so more roles
           fill rows evenly instead of stacking down one side. Data: careers/jobs.ts. -->
      <div class="roles-block">
        <div class="roles-head">
          <h3>Open roles</h3>
          <span class="micro tabular">{{ jobs.length }}</span>
        </div>
        <ul class="roles">
          @for (job of jobs; track job.slug) {
            <li>
              <a class="role-card lift" [routerLink]="['/careers', job.slug]">
                <span class="role-card__title">{{ job.title }}</span>
                <span class="micro role-meta">@for (m of meta(job); track m) { <span>{{ m }}</span> }</span>
                <span class="text-link role-card__more">View role <span class="arrow" aria-hidden="true"></span></span>
              </a>
            </li>
          }
        </ul>
      </div>
      </div>
    </section>
  `
})
export class CareersComponent {
  readonly jobs = JOBS;
  readonly meta = jobMeta;
}
