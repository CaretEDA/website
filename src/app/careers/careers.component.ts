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
              Semiconductors are becoming the foundation of every major technological leap &#8212; from AI to energy to autonomy.
              The chip design community is standing at a rare inflection point, where decades of incremental progress are giving
              way to a new era shaped by AI-native workflows, open ecosystems, and open-source EDA which has matured into a
              powerful force across simulation, logic synthesis, physical design, and verification.
            </p>
            <p>
              But the next wave of exponential productivity acceleration won't come from isolated tools. It will come from
              end-to-end, AI-first design systems that learn your flow, protect your IP, scale with your team, and continuously
              accelerate the path from idea to silicon. That belief is the North Star behind CaretEDA.
            </p>
            <p>
              We are an Agentic-first organization and full believers in bringing the power of agentic AI to EDA. We are 100%
              hands-on. And we measure success in the only way that matters: how many customers we make successful.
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
