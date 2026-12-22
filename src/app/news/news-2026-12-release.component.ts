import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

/**
 * Press release: CaretEDA 2026.12 release (December 18, 2026). Text as published in the release.
 * Links use the site's text-link (underline draws in on hover); the email gets the mail icon, as elsewhere.
 */
@Component({
  selector: 'app-news-2026-12-release',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="min-h-screen text-ink pt-28 pb-32 px-4 md:px-8">
      <article class="article mx-auto">
        <a [routerLink]="['/news']" class="back-link mb-10"><span class="arrow-back" aria-hidden="true"></span><span class="back-link__text">Back to News</span></a>
        <p class="text-ink-3 text-xs font-medium mb-3">For immediate release &middot; December 18, 2026</p>
        <h1 class="text-3xl md:text-5xl font-medium leading-tight mb-5 pb-2 text-ink">CaretEDA Announces Immediate Availability of 2026.12 Release</h1>
        <p class="text-ink-3 text-base md:text-lg leading-relaxed mb-8">Upgraded Yosys, Verilator and OpenROAD strengthen the open-source EDA stack, while the Spec-to-Netlist&trade; multi-agent platform gains usability and performance improvements</p>

        <!-- Hero image, framed like a blog post's -->
        <div class="w-full rounded-2xl overflow-hidden mb-10">
          <img src="assets/blogs/2026-12-release-hero.jpg" width="1280" height="720" decoding="async" class="w-full h-auto object-cover"
               alt="CaretEDA 2026.12 release: the CaretEDA, OpenROAD and Verilator logos beside the open-source EDA stack diagram">
        </div>

        <p class="text-ink-2 text-base leading-relaxed mb-6"><span class="font-medium">CAMPBELL, CA AND BENGALURU, INDIA</span> &mdash; CaretEDA today announced immediate availability of the CaretEDA 2026.12 release, the latest release following 2026.08-SP1 in October 2026. The release focuses on CaretEDA's commercially supported open-source EDA stack, with upgrades to three core tools, and on making the Spec-to-Netlist multi-agent platform easier to use and faster to run.</p>

        <ul class="list-disc list-outside ml-6 text-ink-2 text-base leading-relaxed mb-6 space-y-4">
          <li>Yosys, the open-source synthesis framework, moves from version 0.61 to 0.70 in CaretEDA's stack. The upgrade helps teams build more efficient logic through smarter optimization of arithmetic and logic, supports newer SystemVerilog code through the integrated Slang frontend, and extends FPGA targeting to more devices.</li>
          <li>OpenROAD, the physical design suite, moves from 26Q3-85 to 26Q3-4265 in CaretEDA's stack. Engineers get faster place-and-route runs that use all available CPU cores by default, more effective timing repair that fixes setup violations, and fewer stalled runs, since routing now reports a clear error instead of hanging when required guidance is missing. A new placement legalizer improves detailed placement, and teams can automate routing checks within their own flows.</li>
          <li>
            Verilator, the open-source simulator, moves from version 5.052 to the 5.055 development build in CaretEDA's stack. The release also broadens verification capabilities, with richer functional coverage and more flexible constrained randomization, and speeds up compilation and simulation.
            <p class="mt-4"><span class="font-medium text-ink">Encryption support for verification IP.</span> A key unique feature of CaretEDA's Verilator build is encryption support compliant with IEEE 1735-2023, the IEEE Recommended Practice for Encryption and Management of Electronic Design Intellectual Property (IP). Verification IP authors can now encrypt their IP and make it available to Verilator users, in addition to commercial simulator support. This enables verification teams to scale their use significantly by leveraging CaretEDA's unlimited licenses model. For verification engineers, this means protected IP can run in an open-source simulator at scale, so teams can focus on coverage and debug rather than on licensing constraints.</p>
          </li>
        </ul>

        <p class="text-ink-2 text-base leading-relaxed mb-6">For the Spec-to-Netlist&trade; multi-agent platform, updates make it easier to integrate third-party lint and simulation tools into the framework. The enterprise Knowledge Portal solution supports PDF formats in this release and provides advanced customizability to improve user experience. Other agents in the platform have also been improved to better support real-world end-user workflows.</p>
        <blockquote class="border-l-2 border-accent pl-5 my-8 text-ink-2 text-base md:text-lg italic leading-relaxed">&ldquo;CaretEDA's agentic-first approach is built on a simple operating principle. Agents become useful when they can work with explicit goals, the right context, real tools, and evidence that engineers can inspect. The 2026.12 release applies that principle across the platform, so that agents can work with the tools engineering teams already rely on while keeping human engineering judgment at the center of decisions that matter.&rdquo;<span class="block mt-3 not-italic text-accent-ink text-sm font-medium">&mdash; Sashi Obilisetty, Co-founder and CEO, CaretEDA</span></blockquote>
        <p class="text-ink-2 text-base leading-relaxed mb-10">Companies interested in learning more about CaretEDA 2026.12, including CaretEDA's commercially supported open-source EDA stack, or the CaretEDA Startup Program can visit <a href="https://careteda.com" target="_blank" rel="noopener noreferrer" class="text-link">careteda.com</a>.</p>

        <h2 class="text-ink font-medium text-lg md:text-xl mb-3">About CaretEDA</h2>
        <p class="text-ink-2 text-base leading-relaxed mb-8">CaretEDA builds AI-native design systems for modern semiconductor teams, with its Spec-to-Netlist&trade; platform serving as a powerful force multiplier across the entire engineering workflow. CaretEDA's commercially supported Opensource EDA stack makes it seamless for chip design teams to combine Opensource EDA tools with third-party commercial tools within a single agentic workflow. The platform also ships with an extensive library of Agentic Building Blocks: pre-built, composable agents purpose-built for the rigor and complexity of chip design.</p>
        <p class="text-ink-3 text-xs leading-relaxed mb-10"><strong>Trademarks</strong><br>CaretEDA and Spec-to-Netlist are trademarks of CaretEDA, Inc. All other trademarks and registered trademarks referenced herein are the property of their respective owners. Use of these names does not imply any affiliation with or endorsement by their respective owners.</p>
        <p class="text-ink-3 text-sm leading-relaxed"><span class="font-medium text-ink-2">Media contact</span><br>Sashi Obilisetty, CEO, <a href="mailto:sashi@careteda.com" class="mail-inline font-medium text-accent-ink"><span class="icon icon--mail" aria-hidden="true"></span><span class="text-link">sashi&#64;careteda.com</span></a><br><br>Request a demo at <a href="https://www.careteda.com" target="_blank" rel="noopener noreferrer" class="text-link">www.CaretEDA.com</a></p>
      </article>
    </section>
  `
})
export class News202612ReleaseComponent implements OnInit {
  ngOnInit() { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); }
}
