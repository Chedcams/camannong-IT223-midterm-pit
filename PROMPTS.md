**#Appendix B: AI Prompt Log**



**Entry #1**

**Tool Used: *Claude AI***



**Prompt (copy-paste exactly):**

"format the about, education, skills, project with each of the section within a container, each separated with a horizontal border"



**AI Output (summary or screenshot reference):**

* Structure — Each section (About, Education, Projects, Skills) is now a <section class="section-block"> inside it.
* Layout per section — Each block uses a two-column grid: a narrow left label column (with a right border and a subtle background tint) and a wider right content column.
* Dividers — A <hr class="section-divider"> sits between each section, acting as a full-width horizontal border with no extra spacing.
* Education \& Projects were also cleaned up — education now shows level, year range, and school name in a structured stack, and projects use year tags with arrow-prefixed list items instead of raw <ol> tags.



**How I used/modified it in my project:**

made changes to how the UI will show up in the online resume webpage.

















**Entry #2**

**Tool Used: *Claude AI***



**Prompt (copy-paste exactly):** 

"make each of the section-block glow like the contact form"



**AI Output (summary or screenshot reference):**

Each section-block now uses the exact same glow behaviour as the contact form. Here's what happens on hover:

* Outer blue glow — a box-shadow spreads outward from the block, matching the contact form's blue ambient glow
* Left border pulse — the border-left shifts from transparent → var(--primary) blue, then pulses to var(--accent) cyan at the 50% mark with a deeper inset bloom
* White shimmer — the subtle horizontal shimmer layer still breathes across the full row
* Label column — lights up with var(--primary-light) background, tying into the same blue theme
* Both the section blocks and the contact form now share one unified blockGlowPulse keyframe, so the rhythm and intensity are identical across all containers.



**How I used/modified it in my project:**

Turned out that it did not highlight the whole section-blocks properly, therefore I modified it into letting it highlight only at the leftmost part of every section-block when it is hovered by the cursor, using border-left:

.section-label {

&#x20;   padding: 28px 20px;

&#x20;   font-size: .72rem;

&#x20;   font-weight: 700;

&#x20;   letter-spacing: .1em;

&#x20;   text-transform: uppercase;

&#x20;   color: var(--primary);

&#x20;   border-right: 1px solid var(--border);

&#x20;   border-left: 3px solid transparent;

&#x20;   background: var(--bg-alt);

&#x20;   align-self: stretch;

&#x20;   position: relative;

&#x20;   transition: border-left-color var(--t-base) var(--ease),

&#x20;               background var(--t-base) var(--ease),

&#x20;               color var(--t-fast) var(--ease);

}



.section-block:hover .section-label {

&#x20;   border-left-color: var(--primary);

&#x20;   background: var(--primary-light);

&#x20;   color: var(--primary-dark);

&#x20;   animation: leftBorderPulse 1.4s ease-in-out infinite;

}





















**Entry #3**

**Tool Used: *Copilot*** 



**Prompt (copy-paste exactly):**

"inline block the following:

<ul><li><a href="https://www.facebook.com/chedsmet.camannong" target="\_blank" class="btn-contact">Facebook</a></li><li><a href="https://mail.google.com/mail/?view=cm\&fs=1\&to=cchedsmet@gmail.com" class="btn-contact">cchedsmet@gmail.com</a></li><li><a href="https://www.linkedin.com/in/chedsmet-camannong-a073a4341/" target="\_blank" class="btn-contact">LinkedIn</a></li><li><a href="https://github.com/Chedcams" target="\_blank" class="btn-contact">Github</a></li></ul>"





**AI Output (summary or screenshot reference):**



To make those contact links display neatly  inline  instead of stacked vertically, you just need to adjust the list and anchor styles in CSS. Here’s a clean approach:

&#x20; 🎨 CSS for Inline Layout

```css

.contact-list {

&#x20; list-style: none;       /\* remove bullets \*/

&#x20; padding: 0;

&#x20; margin: 0;

&#x20; display: flex;          /\* flexbox for inline layout \*/

&#x20; gap: 12px;              /\* spacing between items \*/

&#x20; flex-wrap: wrap;        /\* wrap neatly on smaller screens \*/

}



.contact-list li {

&#x20; display: inline-block;  /\* ensures each <li> behaves inline \*/

}



.btn-contact {

&#x20; display: inline-block;

&#x20; padding: 8px 14px;

&#x20; background: #0066cc;

&#x20; color: #fff;

&#x20; text-decoration: none;

&#x20; border-radius: 6px;

&#x20; transition: background 0.3s;

}



.btn-contact:hover {

&#x20; background: #004a99;

}

```

&#x20; 🎯 Result

\- All links (Facebook, Gmail, LinkedIn, GitHub) appear  side by side  in a neat row.  

\- They wrap automatically if the screen is narrow.  

\- Each button has consistent styling and hover effect.  





**How I used/modified it in my project:**

This prompt response was used to create a one-line list of my contacts which are clickable and access profiles.

These HTML code lines were affected by the CSS changes:
<ul class="contact-list">

&#x20;           <li><a href="https://www.facebook.com/chedsmet.camannong" target="\_blank" class="btn-contact">Facebook</a></li>

&#x20;           <li><a href="https://mail.google.com/mail/?view=cm\&fs=1\&to=cchedsmet@gmail.com" target="\_blank" class="btn-contact">cchedsmet@gmail.com</a></li>

&#x20;           <li><a href="https://www.linkedin.com/in/chedsmet-camannong-a073a4341/" target="\_blank" class="btn-contact">LinkedIn</a></li>

&#x20;           <li><a href="https://github.com/Chedcams" target="\_blank" class="btn-contact">Github</a></li>

&#x20;       </ul>























**Entry #4**

**Tool Used:** *Copilot*



**Prompt (copy-paste exactly):**

"care to share what this meant:

.form-group textarea:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(0,102,204,.12); } .form-group input.error, .form-group textarea.error { border-color: var(--error); box-shadow: 0 0 0 3px rgba(239,68,68,.1); } .form-group textarea { resize: vertical; min-height: 130px; }"



**AI Output (summary or screenshot reference):**

That CSS snippet is defining  styling rules for your form inputs and textareas , specifically how they look when focused, when they have errors, and their default behavior. 



🎯 In practice

This means:

\- When you click into a textarea, it highlights with your primary color.

\- If validation fails, the input/textarea gets a red border and glow.

\- Textareas are user-friendly: they start at a decent size and can be stretched taller but not wider.

\---



**How I used/modified it in my project:**

By being able to revise from lines 402 until 821, where the contact form UI elements are appropriated for each corresponding form validation and feedback feature(ex. email required, messages must not be below 10, name required etc.).



























**Entry #5:**

**Tool Used:** *Copilot*

**Prompt (copy-paste exactly):**

*"enhance the code:*

*<section id="skills" class="skills-section"><div class="container"><div class="section-header"><span class="section-tag">Expertise</span><h2 class="section-title">Skills \&amp; Technologies</h2><p class="section-subtitle">What I work with and how well I know it</p></div><div class="skill-filters" role="group" aria-label="Filter skills by category">*

&#x20;           *<button class="skill-filter-btn active" data-filter="all">*

&#x20;               *<i class="fa-solid fa-th-large"></i> All*

&#x20;           *</button>*

&#x20;           *<button class="skill-filter-btn" data-filter="frontend">*

&#x20;               *<i class="fa-solid fa-desktop"></i> Frontend*

&#x20;           *</button>*

&#x20;           *<button class="skill-filter-btn" data-filter="backend">*

&#x20;               *<i class="fa-solid fa-server"></i> Backend*

&#x20;           *</button>*

&#x20;           *<button class="skill-filter-btn" data-filter="tools">*

&#x20;               *<i class="fa-solid fa-wrench"></i> Tools*

&#x20;           *</button>*

&#x20;           *<button class="skill-filter-btn" data-filter="design">*

&#x20;               *<i class="fa-solid fa-palette"></i> Design*

&#x20;           *</button>*

&#x20;       *</div>*



&#x20;       *<div class="skills-grid">*



&#x20;           *<div class="skill-card" data-category="frontend">*

&#x20;               *<div class="skill-icon"><i class="fa-brands fa-html5" style="color:#e34f26"></i></div>*

&#x20;               *<h3>HTML5</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:98%"></div></div>*

&#x20;               *<p class="skill-level">Expert (90%)</p>*

&#x20;           *</div>*

&#x20;           *<div class="skill-card" data-category="frontend">*

&#x20;               *<div class="skill-icon"><i class="fa-brands fa-css3-alt" style="color:#1572b6"></i></div>*

&#x20;               *<h3>CSS3</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:95%"></div></div>*

&#x20;               *<p class="skill-level">Expert (85%)</p>*

&#x20;           *</div>*

&#x20;           *<div class="skill-card" data-category="frontend">*

&#x20;               *<div class="skill-icon"><i class="fa-brands fa-js" style="color:#f7df1e"></i></div>*

&#x20;               *<h3>JavaScript</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:90%"></div></div>*

&#x20;               *<p class="skill-level">Expert (80%)</p>*

&#x20;           *</div>*

&#x20;           *<div class="skill-card" data-category="frontend">*

&#x20;               *<div class="skill-icon"><i class="fa-solid fa-dollar-sign" style="color:#0769ad"></i></div>*

&#x20;               *<h3>jQuery</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:88%"></div></div>*

&#x20;               *<p class="skill-level">Advanced (75%)</p>*

&#x20;           *</div>*

&#x20;   

&#x20;           *<div class="skill-card" data-category="frontend">*

&#x20;               *<div class="skill-icon"><i class="fa-solid fa-mobile-screen" style="color:#0066cc"></i></div>*

&#x20;               *<h3>Responsive Design</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:96%"></div></div>*

&#x20;               *<p class="skill-level">Expert (96%)</p>*

&#x20;           *</div>*



&#x20;           *<div class="skill-card" data-category="backend">*

&#x20;               *<div class="skill-icon"><i class="fa-brands fa-php" style="color:#8892be"></i></div>*

&#x20;               *<h3>PHP</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:82%"></div></div>*

&#x20;               *<p class="skill-level">Advanced (82%)</p>*

&#x20;           *</div>*

&#x20;           *<div class="skill-card" data-category="backend">*

&#x20;               *<div class="skill-icon"><i class="fa-solid fa-database" style="color:#00758f"></i></div>*

&#x20;               *<h3>MySQL</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:85%"></div></div>*

&#x20;               *<p class="skill-level">Advanced (85%)</p>*

&#x20;           *</div>*

&#x20;           *<div class="skill-card" data-category="backend">*

&#x20;               *<div class="skill-icon"><i class="fa-brands fa-node-js" style="color:#68a063"></i></div>*

&#x20;               *<h3>Node.js</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:78%"></div></div>*

&#x20;               *<p class="skill-level">Intermediate (78%)</p>*

&#x20;           *</div>*



&#x20;           *<div class="skill-card" data-category="tools">*

&#x20;               *<div class="skill-icon"><i class="fa-brands fa-git-alt" style="color:#f05032"></i></div>*

&#x20;               *<h3>Git \&amp; GitHub</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:92%"></div></div>*

&#x20;               *<p class="skill-level">Expert (92%)</p>*

&#x20;           *</div>*

&#x20;           *<div class="skill-card" data-category="tools">*

&#x20;               *<div class="skill-icon"><i class="fa-solid fa-code" style="color:#007acc"></i></div>*

&#x20;               *<h3>VS Code</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:95%"></div></div>*

&#x20;               *<p class="skill-level">Expert (95%)</p>*

&#x20;           *</div>*



&#x20;           *<!-- Design -->*

&#x20;           *<div class="skill-card" data-category="design">*

&#x20;               *<div class="skill-icon"><i class="fa-brands fa-figma" style="color:#f24e1e"></i></div>*

&#x20;               *<h3>Figma</h3>*

&#x20;               *<div class="skill-bar"><div class="skill-progress" style="width:85%"></div></div>*

&#x20;               *<p class="skill-level">Advanced (85%)</p>*

&#x20;           *</div>*

&#x20;       *</div>*

&#x20;   *</div>*

*</section>"*



**AI Output (summary or screenshot reference):**

Your current  skills section  is already solid, but it can be polished for clarity, accessibility, and maintainability. Let me show you how to enhance it:

&#x20; 🔎 Key Improvements

1\.  Consistency in percentages   

&#x20;  Align the progress bar width with the text percentage (e.g., `Expert (90%)` → `width:90%`).



2\.  Accessibility   

&#x20;  Add `role="progressbar"` and `aria-valuenow` attributes so screen readers can interpret skill levels.



3\.  Avoid inline styles   

&#x20;  Move icon colors and progress widths into CSS classes instead of `style=""`.



4\.  Responsive layout   

&#x20;  Use CSS Grid/Flexbox to make the skill cards wrap neatly on smaller screens.



5\.  Filter functionality   

&#x20;  Add jQuery/JS so clicking filter buttons shows only relevant skill cards.

\---

&#x20; 🎯 Result

\- Clean, consistent skill percentages.  

\- Accessible progress bars for screen readers.  

\- No inline styles — easier to maintain.  

\- Responsive grid layout.  

\- Interactive filtering with jQuery.



**How I used/modified it in my project:**

That line of code was applied and customized to display a list of skills, along with the "frontend" and "backend" button filters, just to make sure that search is optimized and also animation on the skill progress bars using JQuery.

















