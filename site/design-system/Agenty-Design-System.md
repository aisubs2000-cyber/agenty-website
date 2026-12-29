# Agenty Design System

Version 2.2.5 · 747 tokens · 35 components · 147 preview states · English and Arabic

Attach this file to a new chat for Agenty copy, proposals, campaigns or product design. Start with the [agency brief](#agency-brief) for business context. For visual work, continue to the [design reference](#quick-reference), component states, token catalog and inline SVG signature. The source kit includes fonts, artwork, audio and working code.

[Live showcase](https://aisubs2000-cyber.github.io/agenty-website/design-system/) · [Design tokens](https://aisubs2000-cyber.github.io/agenty-website/design-system/#tokens) · [Source kit](https://aisubs2000-cyber.github.io/agenty-website/design-system/Agenty-UI.zip) · [JSON manifest](https://aisubs2000-cyber.github.io/agenty-website/design-system/design-system.json)

## Required brand rules

- Start with the customer task. Use only these service names in headings: AI Agents, Business Automation, Systems Integration, AI Enablement. Keep service descriptions distinct from use cases.
- Set English in IBM Plex Sans and Arabic in Almarai. Mirror layout and navigation for Arabic. Preserve the original logo without reversing its paths. Keep the icon on the left of the wordmark.
- Use Midnight for a primary button on light surfaces, Ink on hover and white for the inverse button. Keep CTA labels free of arrows and chevrons. Preserve a visible focus state.
- When asked to “use glass”, apply Agenty Liquid Glass. Start with one Frosted layer over artwork for floating controls or a compact preview. Keep text, inputs, switches, tables and reading panels opaque. Default to solid panels. Opt into a single frosted layer only over artwork. Provide opaque and reduced motion fallbacks.
- Choose one visual family per composition. For signature artwork use the standalone ribbon folds, a crisp diamond print and stronger blue mesh. Do not blur Halo, use the full wordmark as texture or put text inside the exported background.
- Respect the chosen agent identity across activity changes. Never present a simulated booking, payment, microphone or handoff as real.

### Choices and migration

Select the artwork, language, format and interaction states that serve the brief. When these are unspecified, choose Midnight Halo for brand-led covers, Signal for demos and Arc for reports. Keep the original file paths and IDs for compatibility. Replace older “AI Systems Integration” and “AI Deployment & Management” headings with Systems Integration and AI Enablement where the brief describes the core services. Discuss ongoing deployment and support separately. Prefer `semantic.action` for a default CTA. `semantic.primary` remains available for interaction color. Prefer stable component IDs over numeric indices.

## Agency brief

**Agenty · أجينتي · Doha, Qatar**

Agenty is an AI agency based in Doha. We help businesses in Qatar grow by giving teams more time for customers and less work chasing updates, checking paperwork and copying data between tools.

**Our mission** — “Our mission is to help every business in Qatar grow with AI, from local startups to large enterprises.”

**Our goal** — Help people find answers faster, spend less time on repetitive work and keep teams in sync. A salesperson should be able to draft a quote using approved rates. A finance manager should see a price discrepancy before a payment goes out.

**How we work** — We start with one task your team does often. Together we decide what AI can access, when a person needs to step in and how to measure improvement. We test real requests with your team and adjust the setup as your business changes.

### Four core services

| Service | What we do | What the client controls |
| --- | --- | --- |
| [AI Agents](https://aisubs2000-cyber.github.io/agenty-website/#ai-agents) · وكلاء الذكاء الاصطناعي | We build agents for roles in sales, purchasing and customer service. A sales agent drafts a quote using your approved rates. A purchasing agent compares supplier offers against your criteria. | Knowledge sources, tools, permissions and decisions that need review. |
| [Business Automation](https://aisubs2000-cyber.github.io/agenty-website/#automation) · أتمتة الأعمال | We automate routine checks, follow-ups and approvals. When an invoice differs from the purchase order, the finance manager sees the price difference before payment. | Approval rules and who reviews exceptions. |
| [Systems Integration](https://aisubs2000-cyber.github.io/agenty-website/#integration) · ربط الأنظمة | We connect your sales, project and finance tools so teams enter information once. When a store makes a sale, the stock count updates across branches and warehouses. | Which record to trust, who can edit it and who gets notified when records disagree. |
| [AI Enablement](https://aisubs2000-cyber.github.io/agenty-website/#enablement) · تدريب الفرق على استخدام الذكاء الاصطناعي | We train teams to use AI in Arabic and English with examples from their own work. Staff turn meeting notes into a client email, review it together and save a template for the next meeting. | Each team’s languages, access and review process. |

### Seven use cases

Use these [homepage examples](https://aisubs2000-cyber.github.io/agenty-website/#workflow) to explain a capability. Treat names, amounts, times and outcomes in demos as illustrative. Never present them as customer testimonials or measured results.

| Use case | What it looks like |
| --- | --- |
| [WhatsApp AI](https://aisubs2000-cyber.github.io/agenty-website/services/whatsapp-ai.html) · مساعد واتساب | A restaurant guest asks for a table for two and confirms the booking in the same chat. |
| [Business Automation](https://aisubs2000-cyber.github.io/agenty-website/services/business-automation.html) · أتمتة الأعمال | Finance checks an invoice against the order and sends a price difference to a manager before payment. |
| [Receptionist AI](https://aisubs2000-cyber.github.io/agenty-website/services/receptionist.html) · موظف الاستقبال الذكي | A caller books an appointment after hours. |
| [Systems Integration](https://aisubs2000-cyber.github.io/agenty-website/services/systems-integration.html) · ربط الأنظمة | A sale updates stock across stores and warehouses. |
| [AI Search Ranking](https://aisubs2000-cyber.github.io/agenty-website/services/aeo.html) · الظهور في إجابات الذكاء الاصطناعي | Help customers discover a business through AI answers to questions such as which dentist is open late. |
| [Custom AI Development](https://aisubs2000-cyber.github.io/agenty-website/services/custom-ai-development.html) · حلول ذكاء اصطناعي مخصّصة | A team member asks when an agreement renews and gets the relevant clause for review. |
| [AI Enablement](https://aisubs2000-cyber.github.io/agenty-website/services/ai-enablement.html) · تدريب فرق العمل | Staff practise turning meeting notes into a client email with next steps. |

### Writing for Agenty

Speak as “we” to “you” and “your team.” Lead with a task the reader recognises. Explain what AI does, when a person steps in and what changes for the team. Use the [homepage](https://aisubs2000-cyber.github.io/agenty-website/) for wording and the [About section](https://aisubs2000-cyber.github.io/agenty-website/#about) for positioning. The English and Arabic lines below are the site’s localised versions.

| Purpose | English | العربية |
| --- | --- | --- |
| Opening | What happens when your business meets AI? | ماذا يضيف الذكاء الاصطناعي إلى أعمالك؟ |
| About | Human intelligence. Artificial intelligence. One direction. | خبرة فريقك هي نقطة البداية |
| Mission | Our mission is to help every business in Qatar grow with AI, from local startups to large enterprises. | من أول عميل إلى آلاف العملاء، نساعد الشركات في قطر على التوسّع مع الحفاظ على جودة الخدمة. |
| Contact | Let’s talk | تواصل معنا |

**Arabic introduction** — أجينتي شركة مقرّها الدوحة. نعمل مع فرق المبيعات والمالية والعمليات وخدمة العملاء لإدخال الذكاء الاصطناعي في أعمالها اليومية.

**Next step** — Use “Start a project” for a service enquiry or “Let’s talk” for general [contact](https://aisubs2000-cyber.github.io/agenty-website/#contact). The homepage asks for an email address or WhatsApp number. The current form is a preview. Confirm the destination before promising a callback.

Use only approved facts. Ask for missing prices, client names, performance figures, rankings, guarantees or contact details before publishing claims.

## Starter prompt

For writing or strategy:

> Use the Agenty agency brief to draft [deliverable] for [audience] in [language]. Focus on [task]. Choose the most relevant service and one practical example. Show what the team controls and close with [next step]. Flag anything that needs confirmation.

For design or development:

> Use the attached Agenty Design System to build [page or component] for [audience]. The main action is [action]. Use [English, Arabic or both]. Follow the brand tokens and component states. Use the shared .field style for text, email, phone, search, textarea, select and dropdown controls. Use solid surfaces by default. When asked to “use glass”, apply Agenty Liquid Glass. Start with one Frosted layer over artwork for floating controls or a compact preview. Keep text, inputs, switches, tables and reading panels opaque. Preserve button widths while loading. Keep CTA labels free of arrows and chevrons. Check mobile and desktop layouts, keyboard access and reduced motion. Flag missing assets or content.

Replace each bracketed phrase. Include approved copy, assets and the destination for each action. For example, “Build an English and Arabic service page for hotel managers in Doha. Show how the receptionist handles a reservation. Use a booking preview and label it clearly.”

## Quick reference

| Decision | Agenty default |
| --- | --- |
| Typography | IBM Plex Sans for English. Almarai for every Arabic glyph, including mixed-language labels. |
| Text and canvas | Midnight `#010432` on `#FFFFFF`. Supporting copy uses `#5d6273`. |
| Content | 90% width, 1120px maximum. Stack at 840px. Keep paragraphs within 75ch. |
| Primary action | 44px pill, 20px horizontal padding and a clear verb. No directional icons on CTAs. |
| Feedback | 160ms for controls and 240ms for feedback. 380ms to open and 300ms to close panels. Skip motion when requested. |
| Icons and imagery | Lucide at 16px inline, 18px for fields and pagination and 20px for controls. Place interactive elements on a legible frosted or opaque surface. |

### Liquid glass

When asked to “use glass”, apply Agenty Liquid Glass. Start with one Frosted layer over artwork for floating controls or a compact preview. Keep text, inputs, switches, tables and reading panels opaque. Use the [Liquid Glass UI reference](https://liquidglass.onemorethink.dev/docs/installation) and the bundled adapter. For a new component use `AgentyUI.mount(root, "service-card", {surface:"glass"})`. For an existing component use `AgentyUI.setSurface(root, "glass")`. In standalone HTML without the kit, reproduce the Frosted finish using `surface.liquid-frost`, `surface.liquid-filter`, `surface.liquid-rim` and `surface.liquid-elevation` from the token catalog.

Use the Liquid Glass UI engine bundled in `glass.js` for floating controls and compact previews only. Use the `surface.liquid-*` tokens for the frosted fill, rim, tinted controls and elevation. Keep labels opaque, use Midnight for the primary action and preserve focus rings. Use white cards on Mist for everyday examples. Keep switches flat with no shadow, glaze or gradient. Reserve Signal for hero artwork and dedicated glass demonstrations. Leave production backgrounds to the page. When WebGL is unavailable, keep the CSS finish. Respect reduced motion, reduced transparency and forced colors.

## Working from this attachment

- Match the existing project and the user's brief. Read the relevant component entries, including their interaction states, before implementing them.
- With the source kit, load the files in [Implementation](#implementation) and reuse the named components. With only this document, implement the same behavior in the existing framework using the resolved values in the tables. Each component also links to a live example.
- Use semantic roles for shared choices and component tokens for local overrides. For example, `component.buttons.hover` maps to `--ag-component-buttons-hover` with the resolved value `#25283F`. Avoid copying a whole token catalog into each page.
- Keep supplied copy and real destinations intact. If a logo or font file is missing, use the approved SVG or request the relevant kit asset. Label previews and sample records clearly. A demo action must never imply that a booking or payment succeeded.
- Check [Brand](#brand), [Component catalog](#component-catalog), [Shared state roles](#shared-state-roles) and [Shared token reference](#shared-token-reference) as needed. The [approved signature](#approved-signature) is at the end.

## Build a page

1. Lead with one specific customer outcome. Give the visitor one main action. Use the dark filled pill for that action and the outlined pill for an alternative.
2. Keep headings short and place a working example close to the claim. Use solid controls by default. Reserve optional frosted panels for short controls over artwork.
3. Start with the semantic roles in the token reference. For each component, check its state list and local tokens before changing shared values.
4. **Never add arrows or chevrons to calls to action.** This includes buttons, links and announcement banners. Reserve directional icons for controls such as pagination, selection and Back to top. Check the rendered UI, including script-inserted icons and CSS pseudo-elements.
5. Test a small phone, a wide screen and both writing directions. Review keyboard navigation, reduced motion, focus, error messages, loading and disabled behavior.

## Brand

Agenty is based in Doha, Qatar. It connects AI agents to the tools businesses use for calls, bookings and customer support. Describe the task, show what changes for the team and give a clear next step. Use fictional customer details in examples. Publish performance claims only with a verified baseline, time period and permission.

| Language | Outcome | Action |
| --- | --- | --- |
| English | Keep taking bookings when your team is busy. | Book a demo |
| العربية | استمر في استقبال الحجوزات حتى عندما يكون فريقك مشغولاً. | احجز عرضاً توضيحياً |

Use the approved service names AI Agents, Business Automation, Systems Integration, AI Enablement.

### Logo

Use the full signature at 130px or wider. The separate wordmark has a minimum width of 96px. For a compact header, switch to the symbol at 16px or wider. Leave 25% of the artwork height clear on every side. Keep the ribbon on the left in both languages. Use dark artwork on light surfaces and light artwork on dark surfaces. Preserve the original paths and proportions. Avoid stretching, recoloring, retyping or adding shadows. The original dark SVG is included at the end of this file.

### Color

| Swatch | Hex | Use |
| --- | --- | --- |
| Midnight | `#010432` | Headlines, body text, dark backgrounds and filled buttons |
| Deep Blue | `#001962` | Feature icons, selection indicators and progress |
| Electric Cyan | `#4CB8E5` | Waveform accents and highlights with Midnight text |
| Signal Ice | `#B2E8FF` | Light highlights with Midnight foreground |
| White | `#FFFFFF` | Main canvas, cards and text on dark actions |
| Black | `#000000` | Approved black artwork and high-contrast details |

For supporting text use `semantic.text-muted` (#5d6273). Quiet surfaces use `semantic.surface-muted` (#f5f6f8). Use `semantic.border` (#e5e6ea) for hairlines and `semantic.focus` (#3778cf) for keyboard focus.

### Typography and language

Use **IBM Plex Sans** for English and **Almarai** for Arabic. Almarai ships in Light 300, Regular 400, Bold 700 and ExtraBold 800. Select the matching face for each language, including mixed-language passages. Generic fallbacks are for resilience. Reserve monospace for technical content and Lucide for icons.

| Role | Desktop | Mobile | English weight / line height | Arabic weight / line height |
| --- | --- | --- | --- | --- |
| Display | 64px | 44px | 400 / 1.08 | 700 / 1.35 |
| Heading | 40px | 32px | 400 / 1.20 | 700 / 1.40 |
| Title | 24px | 24px | 500 / 1.35 | 700 / 1.50 |
| Body | 16px | 16px | 400 / 1.60 | 400 / 1.80 |
| Label | 14px | 14px | 500 / 1.45 | 400 / 1.60 |
| Caption | 12px | 12px | 400 / 1.50 | 400 / 1.70 |

Line heights are unitless. English display tracking is -.04em, title tracking is -.03em and body tracking is 0em. Preserve natural Arabic spacing. For immersive display words use a responsive oversized scale. English uses weight 400, line height 1.05 and tracking -.04em. Arabic uses weight 400, line height 1.21 and tracking 0em. Derive Three.js text textures from computed DOM text styles after fonts load.

Set `lang="en" dir="ltr"` and `lang="ar" dir="rtl"` on localized blocks. Use logical CSS properties, mirror the flow of content and isolate Latin names with `bdi`. Have a native speaker review Arabic before launch.

### Spacing, layout and surfaces

- Use the core spacing scale 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px. Default grid gap is 16px.
- Center marketing pages at 90% width up to 1120px. Separate major sections by 76px to 122px. Limit prose to 75ch.
- At 840px and below, collapse page navigation, stack cards and show voice options in two columns. At 660px and below, move the channel controls above the example. The documentation rail uses its own breakpoint.
- Use 12px corners on ordinary tiles and 16px on cards in groups. Large demo panels use a 24px radius, 26px padding and a 464px maximum width. Mobile panels use 18px corners and 18px padding.
- Form fields are 44px high with 12px corners. Center the language chevron vertically, 14px from the inline end. Leave room for it and preserve native select behavior.

### Form controls for every generated page and artifact

Use the same `.field` class for text, email, telephone, password, number, URL, date, search, multiline and selection fields. Use visible labels, logical spacing and one solid white surface. Keep the search icon at the start and a single Lucide chevron at the end of a dropdown. Use native selects by default. The operating system draws the expanded native options. Use the kit’s `dropdown-menu` for a styled interactive menu. Reserve pills for actions and segmented choices. Keep checkbox, radio, range and switch semantics.

With the kit, load the shared styles once. For standalone HTML, copy the CSS below and load IBM Plex Sans and Almarai. Set `lang="ar" dir="rtl"` on Arabic containers. Link feedback using `aria-describedby`, set `aria-invalid="true"` on errors and use native `readonly` or `disabled` where appropriate.

```html
<label>Full name<input class="field" name="name" autocomplete="name" required></label>
<label>Work email<input class="field" type="email" name="email" autocomplete="email"></label>
<label>Channel<span class="select-wrap"><select class="field" name="channel"><option>Phone</option><option>WhatsApp</option></select>
<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></label>
<label class="field-search"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><input class="field" type="search" aria-label="Find an agent" placeholder="Find an agent"></label>
<label>Request<textarea class="field" rows="3" name="request"></textarea></label>
```

```css
.field{
 box-sizing:border-box;display:block;width:100%;min-width:0;height:44px;margin:0;
 padding:0 13px;border:1px solid #cdd1dc;
 border-radius:12px;background:#FFFFFF;color:#010432;
 font:400 16px/1.5 "IBM Plex Sans", "Almarai", sans-serif;
 text-align:start;letter-spacing:normal;box-shadow:none;
 transition-property:background-color,border-color,color,box-shadow;transition-duration:160ms;transition-timing-function:cubic-bezier(.22,1,.36,1)
}
.field:lang(ar),.field:dir(rtl){font-family:"Almarai"}
.field::placeholder{opacity:1;color:#5d6273}
.field:enabled:where(:not([readonly])):hover{border-color:#808899;background-color:#FFFFFF;color:#010432}
.field:is(:focus,.simulate-focus,[aria-expanded=true]){outline:3px solid #3778cf;outline-offset:3px;border-color:#3778cf}
.field[aria-invalid=true]{border-color:#bc283a}
.field:is(:disabled,[readonly]){background:#f5f6f8;color:#5d6273;border-color:#cdd1dc}
.field:disabled{cursor:default;opacity:.55}
.field-search svg,.select-wrap svg{display:block}
.field-search i,.select-wrap i{display:contents}
.field:disabled+svg,.field-search:has(:disabled) svg{opacity:.55}
.field:read-only[readonly]{cursor:text}
.field[aria-invalid=true]:hover{border-color:#bc283a}
label>.field,label>.select-wrap{margin-block:8px 16px}
.field-search,.select-wrap{display:block;position:relative;min-width:0}
.field-search>.field{margin:0;padding-inline-start:44px;appearance:none}
select.field,.field.sort-toggle{appearance:none;-webkit-appearance:none;cursor:pointer;padding-inline-end:44px;text-overflow:ellipsis}
.field.sort-toggle{position:relative;display:block;white-space:nowrap;overflow:hidden;transform:none}
.select-wrap svg,.field-search svg{
 position:absolute;pointer-events:none;top:50%;transform:translateY(-50%);
 inset-inline-end:14px;width:18px;height:18px;color:#010432
}
.field-search svg{inset-inline-end:auto;inset-inline-start:14px}
.field.sort-toggle+svg{transition:transform 160ms cubic-bezier(.22,1,.36,1)}
.field.sort-toggle[aria-expanded=true]+svg{transform:translateY(-50%) rotate(180deg)}
textarea.field{height:auto;min-height:110px;padding-block:10px;resize:vertical}
@media(forced-colors:active){.field:focus{outline-color:Highlight}}
@media(prefers-reduced-motion:reduce){.field,.field.sort-toggle+svg{transition:none}}
```

### Primary actions on light and dark surfaces

Use the filled button on a light surface. On dark artwork start with the white inverse button. Keep the following states consistent in the header, page body and closing section.

| State | Treatment |
| --- | --- |
| Default | `#010432` fill with `#FFFFFF` text. The inverse variant starts with `#FFFFFF` and `#010432` text. |
| Hover | Use `#25283F` with white text and `translateY(-1px)`. Inverse and secondary buttons stay light with `#f0f2f6` and Midnight text. |
| Pressed | Primary uses `#010432` with white text. Inverse and secondary use `#e5e6ea` with Midnight text. All use `scale(.97)`. |
| Keyboard focus | Apply `3px solid #3778cf` with a 3px offset. |
| Loading or disabled | Keep the button size stable, block repeat submissions and expose the state to assistive technology. |

### Icons, motion and access

Use Lucide on a 24-unit grid with rounded caps and joins. Use 16px for inline actions, 18px for fields and pagination, 20px for controls and 26px inside a 56px tile for feature cards. Set a text alternative on icon-only buttons and hide decorative glyphs from screen readers.

Keep filter chips separate with 8px gaps and wrap them on narrow screens. Center pagination below its title with a 16px gap. Use solid footer surfaces edge to edge in both themes. Keep a control mounted when its selection changes. Controls transition over 160ms with `cubic-bezier(.22,1,.36,1)`. Accordions and contact dialogs open over 380ms and close over 300ms. Animate the measured height, fade the answer and rotate the vertical stroke. Respect reduced motion and reverse from the current height. Use `border.focus` with a 3px offset, native labels, keyboard access and text feedback in addition to color. Disable nonessential motion when the visitor prefers reduced motion. Start playback on request, pause the previous sample and provide a transcript or captions.

Keep the play button, elapsed time, total time and three speed choices in fixed positions. Draw the waveform from the recording. Preview time while dragging, seek once on release and resume only if the sample was playing. Arrow keys move a quarter second. Preserve the selected speed when switching voices.

### Art direction

| Family | Choose it for |
| --- | --- |
| Halo | Signature artwork for launches, campaigns and covers. Keep the printed diamonds sharp, with the blue mesh on. |
| Signal | Grainy waves for storytelling, social posts and product demos. |
| Arc | Quiet gradients for proposals, education and case studies. |
| Glass orbs | Show agent identity and activity in voice interfaces. |
| Liquid Glass | When asked to “use glass”, apply Agenty Liquid Glass. Start with one Frosted layer over artwork for floating controls or a compact preview. Keep text, inputs, switches, tables and reading panels opaque. |
| Paper and Horizon | Use restrained textures for presentations and long-form editorial work. |

[Brand applications](https://aisubs2000-cyber.github.io/agenty-website/design-system/#applications) · [Arc and textures](https://aisubs2000-cyber.github.io/agenty-website/design-system/#arc) · [Signal backgrounds](https://aisubs2000-cyber.github.io/agenty-website/design-system/#backgrounds)

[Midnight Arc](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/backgrounds/agenty-midnight-arc.png) · [Ice Arc](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/backgrounds/agenty-ice-arc.png) · [Cobalt Arc](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/backgrounds/agenty-cobalt-arc.png) · [Blue Hour Arc](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/backgrounds/agenty-blue-hour-arc.png) · [Silver Arc](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/backgrounds/agenty-silver-arc.png) · [Daylight Paper](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/backgrounds/agenty-daylight-paper.png) · [Midnight Horizon](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/backgrounds/agenty-midnight-horizon.png) · [Signal Prism](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/signal-prism.jpg) · [Signal](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/signal.jpg) · [Signal Amber](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/signal-amber.jpg) · [Signal Coral](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/signal-coral.jpg) · [Signal Rose](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/signal-rose.jpg) · [Signal Sand](https://aisubs2000-cyber.github.io/agenty-website/design-system/assets/signal-sand.jpg)

### Visual references

| Application | English | العربية | Artwork | Size |
| --- | --- | --- | --- | --- |
| Product demo | Show the workflow | اعرض سير العمل | signal | 1080 × 1350 |
| Carousel | One idea per slide | فكرة واحدة لكل شريحة | signal-rose | 1080 × 1350 |
| Prompt card | A prompt to try | جرّب هذا الطلب | signal-sand | 1080 × 1350 |
| Business solution | From inquiry to booking | من الاستفسار إلى الحجز | signal-prism | 1080 × 1350 |
| Case study | Results in focus | النتائج بالأرقام | midnight-arc | 1080 × 1350 |
| Educational post | How it works | كيف يعمل؟ | ice-arc | 1080 × 1350 |
| Product announcement | Meet your AI receptionist | تعرّف على موظف الاستقبال الذكي | halo-midnight | 1080 × 1080 |
| Presentation | AI for your team | الذكاء الاصطناعي لفريقك | midnight-horizon | 1920 × 1080 |
| Proposal | Project proposal | مقترح المشروع | daylight-paper | 1240 × 1754 |
| Website hero | One direction. | اتجاه واحد | halo-signal | 1920 × 960 |
| Event stage | Intelligence in motion | ذكاء يتطوّر | halo-prism | 2560 × 1080 |
| Email signature | Your name | اسمك | silver-arc | 1200 × 360 |
| Business card | Your name | اسمك | blue-hour-arc | 1050 × 600 |

These examples show artwork, headline placement and suggested dimensions. Use a single short idea, preserve symbol clearance and check the final crop. For web and email use live text with working links. For print confirm trim, bleed and color conversion with the printer. Treat sample names and statistics as placeholders.

### Pattern recipes

| Page | Composition | Component |
| --- | --- | --- |
| Marketing pages | Lead with one outcome, show a working example, then offer one next step. | [Service card](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-3) |
| AI experiences | Keep identity stable. Pair each activity with a text label, then offer a human handoff. | [Agent status](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-29) |
| Forms and booking | Use the shared field for contact details, search and choices. Confirm only after a successful response. | [Text input](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-34) |
| Dashboards | Lead with a searchable table. Include loading, empty, recovery and success states. | [Data table](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-16) |

Use the segmented control for views, radio group for one answer and checkboxes for independent choices. Use a switch for immediate settings. Use a comparison table for capabilities and a data table for sortable records. Prefer a status badge for a stable attribute, agent status for live activity and progress only for measured work.

### Lists, tables and dates

Use native checkboxes inside clickable labels. Pair a 22px checkbox with a 44px row. Keep keyboard focus visible. Use pale cyan `#E3F7FF` on table headers, `#CDEAF5` for dividers and `#F1FBFF` for row hover. Keep the cells white at rest.

The date reel uses five visible rows per column and a single glass selection band. Support tapping, dragging, scrolling and arrow keys. Snap over 240ms and remove momentum when reduced motion is requested. Clamp the day to the selected month and year.

### Preferred scales

Use 8, 12, 16, 24 and 32 px corners for details through hero panels and a pill for actions. Use 16px inline icons, 18px field and pagination icons, 20px control icons and 24px or 32px display icons. Feature tiles use a 26px glyph inside 56px. Text actions use 36px for compact layouts, 44px by default and 52px for large actions. Preserve 40px navigation and close controls and the 48px voice play control. Use 160ms for controls, 240ms for feedback, 300 ms for exits and 380 ms for expansion. Preserve component-level exceptions.

### Surface and implementation rules

Start from the named component and its semantic tokens. Component-specific roles take precedence over general scales. Follow the supplied interaction examples for states. Preserve stable IDs when a display name changes.

| Surface | HTML implementation | Use |
| --- | --- | --- |
| Solid | `AgentyUI.mount(root, 'service-card')` | Default for every new component and page. White cards on a neutral background. |
| Glass | `AgentyUI.mount(root, 'service-card', {surface:'glass'})` | One layer over artwork. Inputs, reading panels, switches and tables remain solid. |
| Inverse | `AgentyUI.mount(root, 'service-card', {surface:'inverse'})` | Midnight backdrop with light content panels. Use inverse actions directly on Midnight. |

Use `AgentyUI.setSurface(root, 'solid')` to switch without losing input values. For new pages, start with a header, one outcome and primary action, a working example, supporting evidence and a closing action. Keep the same button width through loading. Use a spinner over the original label and block repeat actions. Verify both languages, phone and desktop, focus, reduced motion and a standalone mount before delivery.

### Halo signature pattern

Use the [Halo studio](https://aisubs2000-cyber.github.io/agenty-website/design-system/#halo) or its [standalone HTML](https://aisubs2000-cyber.github.io/agenty-website/design-system/exports/Agenty-Halo.html) for covers, campaigns and editorial backgrounds. Azure is the Halo edition stored under the legacy ID `halo-signal` and `background.halo.signal.*` tokens. Signal by itself means the wave family. Halo follows the two central curves of the standalone Agenty ribbon icon. Retain the fine printed diamonds and the stronger blue mesh. Keep blur at zero. Never build the pattern from the wordmark or substitute it for the official logo.

Choose Midnight or Azure for dark compositions, Ice or Sand for light layouts, Prism or Rose for accents. Use the open area for short copy. Keep the original logo separate, check contrast at the final crop and put dense text on a solid surface. Export the 3200 × 1600 PNG without copy. In the UI kit, open `exports/Agenty-Halo.html` offline.

### Wave backgrounds and glass orbs

Keep the grain and soft wave edges consistent across colorways. Use warm tones for artwork. Place dense text on a solid panel. Signal is the blue anchor. Prism uses cobalt, gold and coral. Amber descends, Coral rises, Rose arches through the center and Sand forms layered waves. Keep the orb tone and scene coordinated. Use the matching still image when motion is reduced or WebGL is unavailable.

| Tone | Shadow | Body | Light | Reflection | Wave angle |
| --- | --- | --- | --- | --- | --- |
| Signal | `#001962` | `#0875dc` | `#a8edff` | `#299de5` | `.25` |
| Prism | `#030941` | `#1645ff` | `#ffbd68` | `#5bbaff` | `.08` |
| Amber | `#271333` | `#f78b06` | `#fff0a5` | `#c27628` | `-.94` |
| Coral | `#391134` | `#fa4629` | `#ffbca1` | `#f55b54` | `.60` |
| Rose | `#390d45` | `#ed3172` | `#ffd0cf` | `#c44987` | `-.36` |
| Sand | `#291c32` | `#bb865d` | `#ffebc8` | `#af927d` | `-.09` |

### Receptionist page example

Lead with a short headline and a single sentence above the video. Follow with voice comparison, a call example, three capability cards, channel examples and a final invitation. The announcement links to voice examples. Use “Watch demo” for the full video and “Hear the call” for the conversation.

| Section | Artwork | Interaction |
| --- | --- | --- |
| Voice player | Rose at 30% | Keep the background and control positions fixed. Use one heading color. |
| Call example | Signal | Pair a short explanation with a playback CTA. |
| Capabilities | Sand at 25% | Show one example per card. |
| Channels | Prism | Pair WhatsApp, phone and web chat icons with labels beside the example. |

Use “Book a demo” in the header and “Call AI receptionist” at the end. Start the booking preview in English and recall the selected Arabic voice when the visitor switches languages. Explain speech processing before requesting the microphone and offer tap replies. Use Doha time for the Qatar demo. Make preview status clear before and after a simulated booking.

### Interaction checks before delivery

- Compare the header and closing actions in default, hover, active and focus states. Check rendered icons, including pseudo-elements.
- Open one answer with Enter, close it with Space and reverse direction halfway through. Only one item in an exclusive group should remain open. Escape dismisses a dialog and returns focus.
- Switch between English and Arabic. Verify Almarai rendered, check wrapping and confirm that controls stay in place. Test at phone and desktop widths.
- On audio pages, switch voices and change speed. Confirm that playing, pausing and dragging work with touch and keyboard. Never request microphone access on page load.

## Implementation

Paths use dots. CSS variables begin with `--ag-` and replace each dot with a hyphen. For example, `component.feature-cards.icon-size` becomes `var(--ag-component-feature-cards-icon-size)`. Braces in source values identify dependencies. Use a component role for one UI element, a semantic role for a shared intent and a foundation for a scale. For a scoped change, override the final component role at its container. Root aliases resolve where declared.

The source kit is available from **Download kit** in the HTML. Load the shared files in this order when using it.

```html
<link rel="stylesheet" href="brand-tokens.css">
<link rel="stylesheet" href="system.css">
<link rel="stylesheet" href="interactions.css">
<div id="language"></div>
<script src="glass.js"></script>
<script src="interactions.js"></script>
<script src="foundations.js"></script>
<script src="components.js"></script>
<script>
  AgentyUI.mount(document.getElementById('language'), 'language-picker')
</script>
```

Mount into an empty element using the component ID. The preview toolbar demonstrates each state. Replace illustrative data and actions before launch. Keep font and icon licenses with distributed assets.

For a global update, edit `tokens.json` and `release.json` in the kit. Run `node build.mjs` and `python3 export.py` with Python 3.10 or later. Check a page with `node build.mjs --check path/to/page.html` and inspect the rendered CTAs. Keep breakpoint markers, artwork and reduced-motion stills in sync.

## Foundation recipes

### Glass materials

When asked to “use glass”, apply Agenty Liquid Glass. Start with one Frosted layer over artwork for floating controls or a compact preview. Keep text, inputs, switches, tables and reading panels opaque. Avoid stacking glass layers or lowering the opacity of the text itself.

| Variant | Example or purpose | CSS tokens |
| --- | --- | --- |
| Clear | Floating navigation over quiet, light artwork. | `var(--ag-surface-glass-clear)` · `var(--ag-surface-liquid-filter)` · `var(--ag-surface-liquid-rim)` |
| Frosted | Floating controls over artwork. Keep everyday cards and form fields solid white. | `var(--ag-surface-liquid-frost)` · `var(--ag-surface-liquid-filter)` · `var(--ag-surface-liquid-elevation)` |
| Tinted | A selected item or an active group of controls. | `var(--ag-surface-glass-tinted)` · `var(--ag-surface-liquid-filter)` · `var(--ag-semantic-primary)` |
| Midnight | High-contrast controls on a dark hero. Use white labels. | `var(--ag-surface-glass-midnight)` · `var(--ag-semantic-on-primary)` · `var(--ag-surface-liquid-filter)` |
| Solid | Dense text, detailed tables and accessibility fallback. | `var(--ag-semantic-surface)` · `var(--ag-semantic-text)` · `var(--ag-semantic-border)` |

### Elevation and depth

Use elevation to show which layer is interactive and what sits above the page. Avoid heavy shadows on every tile. Use a border when elements share a plane.

| Variant | Example or purpose | CSS tokens |
| --- | --- | --- |
| 0 · Flat | In-flow content, table rows and static panels. | `var(--ag-shadow-level-0)` |
| 1 · Control | Buttons, selected tabs and small controls. | `var(--ag-shadow-level-1)` |
| 2 · Card | A grouped feature or a voice preview. | `var(--ag-shadow-level-2)` |
| 3 · Floating | Menus and popovers over a card. | `var(--ag-shadow-level-3)` |
| 4 · Dialog | A modal above the page. Pair it with a backdrop and focus management. | `var(--ag-shadow-level-4)` · `var(--ag-semantic-backdrop)` |

### Grid and layout

Center the content frame. Align headings and controls to the same grid. Stack page sections at the page stack breakpoint. Avoid shrinking the desktop layout onto a phone. Reflow content in reading order.

| Variant | Example or purpose | CSS tokens |
| --- | --- | --- |
| Desktop | Above the tablet breakpoint, use 12 columns. A 7 + 5 split pairs a headline with a product preview. | `var(--ag-layout-columns-desktop)` · `var(--ag-layout-content)` · `var(--ag-layout-gap)` · `var(--ag-layout-gutter)` · `var(--ag-breakpoint-tablet)` |
| Tablet | Between phone and desktop, use 8 columns. Stack the split at the page stack breakpoint. | `var(--ag-layout-columns-tablet)` · `var(--ag-layout-page-stack)` · `var(--ag-layout-gap)` · `var(--ag-layout-gutter)` |
| Phone | At or below the mobile breakpoint, use 4 columns. Give both panels a full row. | `var(--ag-layout-columns-phone)` · `var(--ag-breakpoint-mobile)` · `var(--ag-layout-gap)` · `var(--ag-layout-gutter)` |

### Semantic colors

Pair the text color with its matching surface, a status icon and a clear message. Avoid relying on color alone. Reserve error red for problems that need attention.

| Variant | Example or purpose | CSS tokens |
| --- | --- | --- |
| Success | Your changes were saved. | `var(--ag-semantic-success)` · `var(--ag-semantic-success-fill)` |
| Warning | Review the time before confirming. | `var(--ag-semantic-warning)` · `var(--ag-semantic-warning-fill)` |
| Error | Enter a valid email address. | `var(--ag-semantic-error)` · `var(--ag-semantic-error-fill)` |
| Information | Times are shown in Doha time. | `var(--ag-semantic-info)` · `var(--ag-semantic-info-fill)` |
| Neutral | No updates yet. | `var(--ag-semantic-neutral)` · `var(--ag-semantic-neutral-fill)` |

### Motion and interaction

Match timing to the size of the change. Let users reverse an interaction before it finishes. Avoid delaying input or hiding information until an animation ends. With reduced motion, show the final state immediately.

| Variant | Example or purpose | CSS tokens |
| --- | --- | --- |
| Control | A small shift for a hover or a selection. | `var(--ag-motion-duration)` · `var(--ag-motion-ease)` · `var(--ag-motion-hover)` |
| Enter | Introduce a card with a short fade and lift. | `var(--ag-motion-appear)` · `var(--ag-motion-enter-ease)` · `var(--ag-motion-offset)` |
| Expand | Open a panel to fit its content. | `var(--ag-motion-expand)` · `var(--ag-motion-disclosure-ease)` |
| Collapse | Close a panel with a shorter return. | `var(--ag-motion-collapse)` · `var(--ag-motion-disclosure-ease)` |
| Feedback | Fade in a result without moving its control. | `var(--ag-motion-feedback)` · `var(--ag-motion-ease)` |

### Agent activity states

Use these tones for unassigned agents. Preserve a selected agent’s orb and change the activity label and icon. Announce changes politely. Only show microphone activity with permission and use actual audio levels in production. Avoid implying that an agent is listening, a task succeeded or a person joined before it happens. These previews simulate activity.

| Variant | Example or purpose | CSS tokens |
| --- | --- | --- |
| Idle | Ready when you are. Signal orb · mic · still | `var(--ag-semantic-agent-idle)` · `var(--ag-motion-agent-still)` |
| Listening | Listening for your question. Signal orb · mic · wave amplitude 12 px | `var(--ag-semantic-agent-listening)` · `var(--ag-motion-agent-listening)` |
| Thinking | Working out the next step. Prism orb · messages-square · wave amplitude 5 px | `var(--ag-semantic-agent-thinking)` · `var(--ag-motion-agent-thinking)` |
| Speaking | Playing the response. Prism orb · audio-lines · wave amplitude 22 px | `var(--ag-semantic-agent-speaking)` · `var(--ag-motion-agent-speaking)` |
| Processing | Checking available times. Amber orb · clock · wave amplitude 8 px | `var(--ag-semantic-agent-processing)` · `var(--ag-motion-agent-processing)` |
| Success | Your request is complete. Signal orb · circle-check · still | `var(--ag-semantic-agent-success)` · `var(--ag-motion-agent-still)` |
| Handoff | Waiting for a team member. Sand orb · headset · still | `var(--ag-semantic-agent-handoff)` · `var(--ag-motion-agent-still)` |
| Error | Connection lost. Please try again. Coral orb · circle-x · still | `var(--ag-semantic-agent-error)` · `var(--ag-motion-agent-still)` |

### Agent identity and activity

The foundation lab shows suggested tones for unassigned agents. A selected agent keeps its own orb across all eight states. Use the label, icon and measured voice level for activity. Mount `agent-status` with foundations.js loaded and call `root.firstElementChild.setActivity('listening')` only after permission. Replace the sample state button with real events.

## Component catalog

Each entry lists the reusable ID, preview states, related groups and component-specific tokens. Shared token definitions follow the catalog.

### 01 / Voice player · `voice-player`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-0) · `AgentyUI.mount(root, 'voice-player')`

Use a real waveform and a fixed play button. Drag to preview, release to seek, or use the arrow keys. Offer three playback speeds.

48px play control · 48px seek area · 0.25 s keyboard steps

**States** · Ready · Playing · Paused · Disabled

**Shared groups** · `surface`, `component.buttons`, `component.glass-orb`, `component.dialog`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.voice-player.avatar` | dimension | `62px` | `{size.62}` |
| `component.voice-player.avatar-mobile` | dimension | `42px` | `{size.42}` |
| `component.voice-player.play-size` | dimension | `48px` | `{size.48}` |
| `component.voice-player.play-icon` | dimension | `22px` | `{size.22}` |
| `component.voice-player.wave-height` | dimension | `48px` | `{size.48}` |
| `component.voice-player.wave-gap` | dimension | `2.6px` | — |
| `component.voice-player.wave-fill` | color | `#aebbd0` | `{color.silver-400}` |
| `component.voice-player.progress` | color | `#001962` | `{semantic.primary}` |
| `component.voice-player.wave-min` | dimension | `4px` | `{size.4}` |
| `component.voice-player.wave-range` | dimension | `34px` | `{size.34}` |
| `component.voice-player.thumb` | dimension | `14px` | `{size.14}` |
| `component.voice-player.stroke` | dimension | `2.8px` | — |
| `component.voice-player.rate-width` | dimension | `48px` | `{size.48}` |
| `component.voice-player.rate-height` | dimension | `32px` | `{size.32}` |

### 02 / Buttons · `buttons`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-1) · `AgentyUI.mount(root, 'buttons')`

Use a filled pill for the main action, an outline for a second choice and a white pill on dark artwork. Keep CTA labels free of arrows and chevrons.

44px height · 20px horizontal padding · 160ms transition

**States** · Default · Hover · Focus · Pressed · Loading · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.buttons.height` | dimension | `44px` | `{size.44}` |
| `component.buttons.inset` | dimension | `20px` | `{space.20}` |
| `component.buttons.fill` | color | `#010432` | `{semantic.action}` |
| `component.buttons.text` | color | `#FFFFFF` | `{semantic.on-primary}` |
| `component.buttons.radius` | dimension | `999px` | `{radius.pill}` |
| `component.buttons.secondary-fill` | color | `#FFFFFF` | `{semantic.surface}` |
| `component.buttons.secondary-border` | color | `#e5e6ea` | `{semantic.border}` |
| `component.buttons.secondary-text` | color | `#010432` | `{semantic.text}` |
| `component.buttons.hover` | color | `#25283F` | `{semantic.action-hover}` |
| `component.buttons.pressed` | color | `#010432` | `{semantic.action-pressed}` |
| `component.buttons.weight` | number | `500` | `{weight.medium}` |
| `component.buttons.label` | dimension | `15px` | `{font-size.15}` |
| `component.buttons.gap` | dimension | `9px` | `{space.9}` |
| `component.buttons.duration` | duration | `160ms` | `{motion.duration}` |
| `component.buttons.disabled-opacity` | number | `.55` | `{semantic.disabled-opacity}` |
| `component.buttons.focus` | border | `3px solid #3778cf` | `{border.focus}` |
| `component.buttons.loading-opacity` | number | `.82` | `{semantic.busy-opacity}` |
| `component.buttons.loading-size` | dimension | `16px` | `{icon.inline}` |
| `component.buttons.secondary-hover` | color | `#f0f2f6` | `{semantic.action-secondary-hover}` |
| `component.buttons.secondary-pressed` | color | `#e5e6ea` | `{semantic.action-secondary-pressed}` |
| `component.buttons.secondary-pressed-border` | color | `#cdd1dc` | `{color.slate-300}` |
| `component.buttons.inverse-fill` | color | `#FFFFFF` | `{color.white}` |
| `component.buttons.inverse-text` | color | `#010432` | `{color.midnight}` |
| `component.buttons.inverse-ring` | color | `#ffffff80` | `{color.white-50}` |
| `component.buttons.small-height` | dimension | `36px` | `{size.36}` |
| `component.buttons.large-height` | dimension | `52px` | — |

### 03 / Segmented control · `segmented-control`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-2) · `AgentyUI.mount(root, 'segmented-control')`

Switch related views in place. Keep the labels short and show a single active choice.

36px options · 4px inset · raised selection

**States** · English · Arabic · Focus · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.segmented-control.height` | dimension | `36px` | `{size.36}` |
| `component.segmented-control.inset` | dimension | `4px` | `{space.4}` |
| `component.segmented-control.padding` | dimension | `20px` | `{space.20}` |
| `component.segmented-control.fill` | color | `#f5f6f8` | `{semantic.surface-muted}` |
| `component.segmented-control.selected` | color | `#FFFFFF` | `{semantic.surface}` |
| `component.segmented-control.shadow` | shadow | `0 1px 4px #01043220` | `{shadow.selection}` |
| `component.segmented-control.text` | color | `#5d6273` | `{semantic.text-muted}` |
| `component.segmented-control.selected-text` | color | `#001962` | `{semantic.primary}` |

### 04 / Service card · `service-card`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-3) · `AgentyUI.mount(root, 'service-card')`

Introduce one service with a brief outcome and a single action that reveals more detail.

24px title · 16px body · 24px radius

**States** · Default · Hover · Focus · Disabled

**Shared groups** · `surface`, `component.buttons`, `component.dialog`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.service-card.title` | dimension | `24px` | `{type.en-title-size}` |
| `component.service-card.body` | dimension | `16px` | `{type.en-body-size}` |
| `component.service-card.radius` | dimension | `24px` | `{surface.radius}` |

### 05 / Accordion · `accordion`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-4) · `AgentyUI.mount(root, 'accordion')`

Let people scan questions, then open an answer with a click, Enter or Space. Reverse smoothly if they change their mind.

380ms open · 300ms close · instant with reduced motion

**States** · Collapsed · Expanded · Focus · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.accordion.question` | dimension | `17px` | `{font-size.17}` |
| `component.accordion.answer` | dimension | `15px` | `{font-size.15}` |
| `component.accordion.icon` | dimension | `20px` | `{icon.control}` |
| `component.accordion.open` | duration | `380ms` | `{motion.expand}` |
| `component.accordion.close` | duration | `300ms` | `{motion.collapse}` |
| `component.accordion.easing` | css | `cubic-bezier(.25,.85,.25,1)` | `{motion.disclosure-ease}` |

### 06 / Chat composer · `chat-composer`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-5) · `AgentyUI.mount(root, 'chat-composer')`

Let visitors try a question before starting a conversation. This local demo accepts text without sending it.

Single-line input · Enter to preview

**States** · Empty · Focus · Filled · Sent · Disabled

**Shared groups** · `surface`, `component.buttons`, `field`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.chat-composer.send-size` | dimension | `44px` | `{field.height}` |
| `component.chat-composer.send-icon` | dimension | `22px` | `{size.22}` |
| `component.chat-composer.field-height` | dimension | `44px` | `{field.height}` |
| `component.chat-composer.gap` | dimension | `14px` | `{space.14}` |

### 07 / Language picker · `language-picker`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-6) · `AgentyUI.mount(root, 'language-picker')`

Offer a native selector when the available languages need more space than tabs.

44px field · mirrored Arabic sample

**States** · English · Arabic · Focus · Disabled

**Shared groups** · `surface`, `field`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.language-picker.height` | dimension | `44px` | `{field.height}` |
| `component.language-picker.icon-size` | dimension | `18px` | `{field.icon-size}` |
| `component.language-picker.icon-inset` | dimension | `14px` | `{field.icon-inset}` |
| `component.language-picker.icon-color` | color | `#010432` | `{field.icon-color}` |
| `component.language-picker.end-padding` | dimension | `44px` | `{field.icon-space}` |
| `component.language-picker.focus` | border | `3px solid #3778cf` | `{field.focus}` |

### 08 / Switch · `switch`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-7) · `AgentyUI.mount(root, 'switch')`

Use a switch for a setting that takes effect immediately.

44px × 26px track · on and off states

**States** · Off · On · Focus · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.switch.width` | dimension | `44px` | `{size.44}` |
| `component.switch.height` | dimension | `26px` | `{size.26}` |
| `component.switch.thumb` | dimension | `20px` | `{size.20}` |
| `component.switch.inset` | dimension | `3px` | `{space.3}` |
| `component.switch.thumb-fill` | color | `#FFFFFF` | `{semantic.surface}` |
| `component.switch.on` | color | `#001962` | `{semantic.primary}` |
| `component.switch.off` | color | `#b4b9c6` | `{color.slate-400}` |

### 09 / Filter chips · `filter-chips`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-8) · `AgentyUI.mount(root, 'filter-chips')`

Narrow a list to a single channel. Keep an option to restore the full list.

36px chips · selected fill

**States** · All · Voice · SMS · Web · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.filter-chips.gap` | dimension | `8px` | `{space.8}` |
| `component.filter-chips.fill` | color | `#f5f6f8` | `{semantic.surface-muted}` |
| `component.filter-chips.text` | dimension | `14px` | `{type.en-label-size}` |
| `component.filter-chips.active` | color | `#010432` | `{semantic.action}` |
| `component.filter-chips.active-text` | color | `#FFFFFF` | `{semantic.on-primary}` |
| `component.filter-chips.inset-x` | dimension | `12px` | `{space.12}` |
| `component.filter-chips.inset-y` | dimension | `5px` | `{space.5}` |
| `component.filter-chips.height` | dimension | `36px` | `{size.36}` |

### 10 / Speech speed · `speech-speed`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-9) · `AgentyUI.mount(root, 'speech-speed')`

Let listeners fine-tune the sample. Show the new value while they drag.

0.5× to 2× · 0.1× increments

**States** · Normal · Slow · Fast · Disabled

**Shared groups** · `surface`, `component.buttons`, `component.voice-player`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.speech-speed.accent` | color | `#001962` | `{semantic.primary}` |
| `component.speech-speed.play-size` | dimension | `48px` | `{component.voice-player.play-size}` |
| `component.speech-speed.value` | dimension | `20px` | `{font-size.20}` |

### 11 / Email field · `email-field`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-10) · `AgentyUI.mount(root, 'email-field')`

Check the address format before moving to the next step. This example stores nothing.

Email input · inline feedback

**States** · Empty · Focus · Filled · Error · Valid · Disabled

**Shared groups** · `surface`, `field`, `component.buttons`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.email-field.border` | color | `#cdd1dc` | `{field.border}` |
| `component.email-field.invalid` | color | `#bc283a` | `{field.invalid}` |
| `component.email-field.error` | color | `#a72035` | `{semantic.error}` |
| `component.email-field.valid` | color | `#166446` | `{semantic.success}` |

### 12 / Checklist · `checklist`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-11) · `AgentyUI.mount(root, 'checklist')`

Show how many steps remain in a short setup process.

22px checkboxes · 44px tap rows · live progress

**States** · Empty · Partial · Complete · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.checklist.gap` | dimension | `10px` | `{space.10}` |
| `component.checklist.check` | color | `#001962` | `{semantic.primary}` |
| `component.checklist.progress` | dimension | `20px` | `{font-size.20}` |
| `component.checklist.size` | dimension | `22px` | `{size.22}` |
| `component.checklist.target` | dimension | `44px` | `{size.44}` |
| `component.checklist.radius` | dimension | `6px` | — |

### 13 / Pagination · `pagination`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-12) · `AgentyUI.mount(root, 'pagination')`

Move between related examples without changing the surrounding layout.

40px arrows · bounded navigation

**States** · First · Middle · Last · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.pagination.arrow-size` | dimension | `40px` | `{size.40}` |
| `component.pagination.arrow-icon` | dimension | `18px` | `{icon.default}` |
| `component.pagination.gap` | dimension | `14px` | `{space.14}` |
| `component.pagination.muted` | number | `.35` | `{semantic.unavailable-opacity}` |

### 14 / Dialog · `dialog`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-13) · `AgentyUI.mount(root, 'dialog')`

Keep longer supporting information available without leaving the current view.

380ms open · 300ms close · Escape to dismiss

**States** · Closed · Open · Focus · Disabled

**Shared groups** · `surface`, `component.buttons`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.dialog.padding` | dimension | `32px` | `{space.32}` |
| `component.dialog.radius` | dimension | `24px` | `{surface.radius}` |
| `component.dialog.scrim` | color | `#01043255` | `{semantic.backdrop}` |
| `component.dialog.close-size` | dimension | `40px` | `{size.40}` |
| `component.dialog.width` | dimension | `540px` | — |

### 15 / Notification · `notification`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-14) · `AgentyUI.mount(root, 'notification')`

Confirm a reversible action and offer a way to undo it.

Inline status · undo action

**States** · Default · Saved · Error

**Shared groups** · `surface`, `component.buttons`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.notification.error` | color | `#a72035` | `{semantic.error}` |
| `component.notification.status` | color | `#010432` | `{semantic.text}` |
| `component.notification.gap` | dimension | `14px` | `{space.14}` |

### 16 / Comparison table · `comparison-table`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-15) · `AgentyUI.mount(root, 'comparison-table')`

Switch categories to compare sample agent configurations. Pair each checkmark with an accessible availability label.

Category tabs · dotted rows · labeled checkmarks

**States** · Channels · Workflows · Support · Disabled

**Shared groups** · `surface`, `table`, `component.segmented-control`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.comparison-table.marker` | dimension | `24px` | `{size.24}` |
| `component.comparison-table.fill` | color | `#dff3ff` | `{semantic.surface-selected}` |
| `component.comparison-table.icon` | dimension | `16px` | `{icon.inline}` |
| `component.comparison-table.stroke` | number | `2.6` | `{icon.heavy-stroke}` |
| `component.comparison-table.check` | color | `#001962` | `{semantic.primary}` |
| `component.comparison-table.unavailable` | color | `#808899` | `{color.slate-500}` |
| `component.comparison-table.tab-gap` | dimension | `18px` | `{space.18}` |
| `component.comparison-table.divider` | border | `1px dashed #CDEAF5` | `{size.1} dashed {table.line}` |

### 17 / Data table · `data-table`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-16) · `AgentyUI.mount(root, 'data-table')`

Select a column heading to sort the sample agent directory. Select it again to reverse the order.

Sortable headings · text status labels

**States** · Ascending · Descending · Loading · Empty

**Shared groups** · `surface`, `table`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.data-table.sort-size` | dimension | `14px` | `{icon.small}` |
| `component.data-table.status-size` | dimension | `13px` | `{font-size.13}` |
| `component.data-table.live` | color | `#B2E8FF` | `{semantic.highlight}` |
| `component.data-table.testing` | color | `#fff0d5` | `{semantic.pending}` |
| `component.data-table.draft` | color | `#f5f6f8` | `{semantic.surface-muted}` |
| `component.data-table.placeholder` | dimension | `150px` | `{size.150}` |
| `component.data-table.divider` | border | `1px dashed #CDEAF5` | `{size.1} dashed {table.line}` |

### 18 / Plan cards · `plan-cards`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-17) · `AgentyUI.mount(root, 'plan-cards')`

Compare three rollout stages. Highlight one stage with the Signal background. Separate list rows with spacing and omit dashed dividers.

Full-width actions · feature lists · illustrative stages

**States** · Default · Pilot · Rollout · Expansion

**Shared groups** · `surface`, `deck`, `component.buttons`, `component.dialog`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.plan-cards.header-height` | dimension | `144px` | `{size.144}` |
| `component.plan-cards.header-padding` | dimension | `18px` | `{space.18}` |
| `component.plan-cards.header-radius` | dimension | `12px` | `{radius.card}` |
| `component.plan-cards.header-fill` | color | `#f5f6f8` | `{semantic.surface-muted}` |
| `component.plan-cards.artwork` | asset | `url("assets/signal.jpg")` | `{background.signal}` |
| `component.plan-cards.overlay` | gradient | `linear-gradient(#ffffffde,transparent 55%,#010432db)` | `{gradient.plan}` |
| `component.plan-cards.selected` | color | `#001962` | `{semantic.primary}` |
| `component.plan-cards.icon` | dimension | `16px` | `{icon.inline}` |
| `component.plan-cards.row-padding` | dimension | `7px` | `{space.7}` |
| `component.plan-cards.check-stroke` | number | `2.2` | `{icon.strong-stroke}` |

### 19 / Feature cards · `feature-cards`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-18) · `AgentyUI.mount(root, 'feature-cards')`

Use a Lucide icon and one example to explain each capability. Keep icons centered and columns equal in height.

26px Lucide icons · equal-height columns · detail dialogs

**States** · Default · Hover · Focus · Disabled

**Shared groups** · `surface`, `deck`, `component.dialog`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.feature-cards.icon-size` | dimension | `26px` | `{icon.feature}` |
| `component.feature-cards.tile-size` | dimension | `56px` | `{size.56}` |
| `component.feature-cards.tile-radius` | dimension | `16px` | `{radius.16}` |
| `component.feature-cards.tile-fill` | color | `#FFFFFF` | `{semantic.surface}` |
| `component.feature-cards.tile-shadow` | shadow | `0 3px 9px #0019620b,0 1px 2px #00196210` | `{shadow.icon}` |
| `component.feature-cards.foreground` | color | `#001962` | `{semantic.primary}` |
| `component.feature-cards.panel` | gradient | `linear-gradient(140deg,#fafbfc,#e7f5ff)` | `{gradient.feature}` |
| `component.feature-cards.panel-height` | dimension | `112px` | `{size.112}` |
| `component.feature-cards.stroke` | number | `1.7` | `{icon.feature-stroke}` |
| `component.feature-cards.hover-shadow` | shadow | `0 8px 24px #0019621c` | `{shadow.lift}` |

### 20 / Footer · `footer`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-19) · `AgentyUI.mount(root, 'footer')`

Group navigation and downloads by purpose. Keep the logo and primary action together.

Three link groups · responsive columns

**States** · Default · Dark · Compact

**Shared groups** · `surface`, `component.buttons`, `logo`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.footer.fill` | color | `#FFFFFF` | `{semantic.surface}` |
| `component.footer.text` | color | `#010432` | `{semantic.text}` |
| `component.footer.dark-fill` | color | `#010432` | `{semantic.text}` |
| `component.footer.dark-text` | color | `#FFFFFF` | `{semantic.on-primary}` |
| `component.footer.dark-label` | color | `#B2E8FF` | `{semantic.highlight}` |
| `component.footer.link` | color | `#001962` | `{semantic.link}` |
| `component.footer.icon` | dimension | `14px` | `{icon.small}` |
| `component.footer.gap` | dimension | `24px` | `{space.24}` |
| `component.footer.padding` | dimension | `48px` | `{space.48}` |
| `component.footer.compact-padding` | dimension | `18px` | `{space.18}` |

### 21 / Glass orb · `glass-orb`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-20) · `AgentyUI.mount(root, 'glass-orb')`

Each orb shares its palette and wave direction with an Agenty background. Play a sample to see the glow respond to speech.

Voice-reactive WebGL · 768px transparent PNG

**States** · Signal · Prism · Amber · Coral · Rose · Sand

**Shared groups** · `surface`, `component.buttons`, `orb`, `background`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.glass-orb.halo` | dimension | `16px` | `{size.16}` |
| `component.glass-orb.swatch` | dimension | `34px` | `{size.34}` |
| `component.glass-orb.swatch-mobile` | dimension | `28px` | `{size.28}` |
| `component.glass-orb.size-mobile` | dimension | `150px` | `{size.150}` |
| `component.glass-orb.overlay` | gradient | `linear-gradient(180deg,#0104321c,#01043238 65%,#01043285)` | `{gradient.glass}` |
| `component.glass-orb.playback` | color | `#010432ba` | `{semantic.overlay}` |
| `component.glass-orb.panel` | color | `#FFFFFF` | `{semantic.surface}` |
| `component.glass-orb.size` | dimension | `clamp(160px,17vw,218px)` | — |
| `component.glass-orb.default-size` | dimension | `44px` | `{size.44}` |
| `component.glass-orb.default-halo` | dimension | `3px` | `{size.3}` |
| `component.glass-orb.swatch-active` | color | `#001962` | `{semantic.primary}` |

### 22 / Tab bar · `tab-bar`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-21) · `AgentyUI.mount(root, 'tab-bar')`

Move between the main areas of a workspace. Pair each icon with a short label.

62px navigation · sliding selection

**States** · Calls · Inbox · Team · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.tab-bar.height` | dimension | `62px` | `{size.62}` |

### 23 / Slide to confirm · `slide-to-confirm`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-22) · `AgentyUI.mount(root, 'slide-to-confirm')`

Ask for a deliberate gesture before a consequential step. This preview never books a call.

56px track · release to confirm · keyboard support

**States** · Ready · Dragging · Confirmed · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.slide-to-confirm.height` | dimension | `56px` | `{size.56}` |

### 24 / Search · `search`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-23) · `AgentyUI.mount(root, 'search')`

Filter a small directory as the visitor types. Keep a clear way back to the full list.

44px search field · live matches · Escape to clear

**States** · Empty · Results · No results · Disabled

**Shared groups** · `surface`, `field`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.search.height` | dimension | `44px` | `{field.height}` |

### 25 / Date reel · `date-reel`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-24) · `AgentyUI.mount(root, 'date-reel')`

Tap a visible date, drag a column or scroll. Use arrow keys for one step and Home or End for the limits.

44px rows · momentum and snap · calendar-aware days

**States** · Today · Selected · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.date-reel.row` | dimension | `44px` | `{size.44}` |
| `component.date-reel.fill` | color | `#F0F2F6CC` | — |
| `component.date-reel.snap` | duration | `240ms` | `{motion.feedback}` |

### 26 / Action button · `action-button`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-25) · `AgentyUI.mount(root, 'action-button')`

Give a frequent action a single round control. This example simulates a microphone without requesting access.

64px touch target · toggle state

**States** · Idle · Listening · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.action-button.size` | dimension | `64px` | — |

### 27 / Badge · `badge`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-26) · `AgentyUI.mount(root, 'badge')`

Pair a short status with a symbol so color is never the only signal.

34px status pill · icon and label

**States** · Ready · Testing · Offline

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.badge.height` | dimension | `34px` | `{size.34}` |

### 28 / Button group · `button-group`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-27) · `AgentyUI.mount(root, 'button-group')`

Keep related channel filters together. Show a clear selection and update the summary in place.

44px joined controls · single selection

**States** · All · Voice · Chat · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.button-group.height` | dimension | `44px` | `{size.44}` |

### 29 / Dropdown menu · `dropdown-menu`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-28) · `AgentyUI.mount(root, 'dropdown-menu')`

Choose how to order the agent directory. Press Escape to dismiss the choices.

44px options · selected indicator

**States** · Closed · Open · Selected · Disabled

**Shared groups** · `surface`, `field`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.dropdown-menu.row` | dimension | `44px` | `{field.height}` |

### 30 / Agent status · `agent-status`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-29) · `AgentyUI.mount(root, 'agent-status')`

Keep the chosen agent visible as its activity changes. Use real events in production.

Eight activity states · fixed identity

**States** · Idle · Listening · Thinking · Speaking · Processing · Success · Handoff · Error

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.agent-status.size` | dimension | `48px` | — |

### 31 / Text area · `text-area`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-30) · `AgentyUI.mount(root, 'text-area')`

Collect a short request. Show the character limit before submission.

Multiline · 240 characters

**States** · Empty · Filled · Focus · Disabled

**Shared groups** · `surface`, `field`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.text-area.size` | dimension | `110px` | — |

### 32 / Radio group · `radio-group`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-31) · `AgentyUI.mount(root, 'radio-group')`

Choose one contact channel. Use arrow keys to move between options.

Native single selection

**States** · Phone · WhatsApp · Web · Disabled

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.radio-group.size` | dimension | `20px` | — |

### 33 / Progress · `progress`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-32) · `AgentyUI.mount(root, 'progress')`

Show progress when the amount of work is known.

Determinate · native progress

**States** · Start · Half · Complete

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.progress.size` | dimension | `8px` | — |

### 34 / Empty state · `empty-state`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-33) · `AgentyUI.mount(root, 'empty-state')`

Explain what is missing and give one next step.

Empty, filtered and recovery views

**States** · Empty · Filtered · Error

**Shared groups** · `surface`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.empty-state.size` | dimension | `32px` | — |

### 35 / Text input · `text-input`

[Live example](https://aisubs2000-cyber.github.io/agenty-website/design-system/#component-34) · `AgentyUI.mount(root, 'text-input')`

Use one field style for names, contact details, search and dropdowns. Give each field a visible label.

{component.text-input.height} height · {field.radius} corners · {field.inset} inset

**States** · Empty · Focus · Filled · Error · Read only · Disabled

**Shared groups** · `surface`, `field`

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `component.text-input.height` | dimension | `44px` | `{field.height}` |

## Shared state roles

| Interaction | Tokens |
| --- | --- |
| Focus | `border.focus`, `semantic.focus-offset` |
| Hover | `semantic.action-hover`, `semantic.action-secondary-hover`, `motion.hover` |
| Pressed | `semantic.action-pressed`, `semantic.action-secondary-pressed`, `semantic.press-scale` |
| Disabled | `semantic.disabled-opacity`, `semantic.disabled-grayscale`, `semantic.unavailable-opacity` |
| Loading | `semantic.busy-opacity`, `motion.spinner` |
| Error | `semantic.error`, `semantic.error-border` |
| Valid | `semantic.success` |

## Shared token reference

Read the resolved column for the exact CSS value. A dash in the final column means the token defines its value directly.

### Semantic roles

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `semantic.text` | color | `#010432` | `{color.midnight}` |
| `semantic.surface` | color | `#FFFFFF` | `{color.white}` |
| `semantic.primary` | color | `#001962` | `{color.deep-blue}` |
| `semantic.on-primary` | color | `#FFFFFF` | `{color.white}` |
| `semantic.accent` | color | `#4CB8E5` | `{color.electric-cyan}` |
| `semantic.highlight` | color | `#B2E8FF` | `{color.signal-ice}` |
| `semantic.on-accent` | color | `#010432` | `{color.midnight}` |
| `semantic.text-muted` | color | `#5d6273` | `{color.slate-600}` |
| `semantic.text-nav` | color | `#45495e` | `{color.slate-700}` |
| `semantic.surface-muted` | color | `#f5f6f8` | `{color.mist}` |
| `semantic.surface-rail` | color | `#fafbfc` | `{color.frost}` |
| `semantic.border` | color | `#e5e6ea` | `{color.slate-100}` |
| `semantic.border-field` | color | `#cdd1dc` | `{color.slate-300}` |
| `semantic.action` | color | `#010432` | `{color.midnight}` |
| `semantic.action-hover` | color | `#25283F` | `{color.ink}` |
| `semantic.action-pressed` | color | `#010432` | `{color.midnight}` |
| `semantic.action-secondary-hover` | color | `#f0f2f6` | `{color.cloud-100}` |
| `semantic.action-secondary-pressed` | color | `#e5e6ea` | `{color.slate-100}` |
| `semantic.focus` | color | `#3778cf` | `{color.blue-500}` |
| `semantic.link` | color | `#001962` | `{semantic.primary}` |
| `semantic.selection` | color | `#e7eefb` | `{color.blue-100}` |
| `semantic.error` | color | `#a72035` | `{color.red-700}` |
| `semantic.error-border` | color | `#bc283a` | `{color.red-600}` |
| `semantic.success` | color | `#166446` | `{color.green-700}` |
| `semantic.pending` | color | `#fff0d5` | `{color.amber-100}` |
| `semantic.backdrop` | color | `#01043255` | `{color.cloud-400}` |
| `semantic.surface-hover` | color | `#f5f6f8` | `{color.mist}` |
| `semantic.surface-selected` | color | `#dff3ff` | `{color.sky-200}` |
| `semantic.focus-width` | dimension | `3px` | `{size.3}` |
| `semantic.focus-offset` | dimension | `3px` | `{size.3}` |
| `semantic.disabled-opacity` | number | `.55` | — |
| `semantic.unavailable-opacity` | number | `.35` | — |
| `semantic.disabled-grayscale` | number | `.65` | — |
| `semantic.busy-opacity` | number | `.82` | — |
| `semantic.press-scale` | number | `.97` | — |
| `semantic.overlay` | color | `#010432ba` | — |
| `semantic.rose-opacity` | number | `.3` | — |
| `semantic.sand-opacity` | number | `.25` | — |
| `semantic.on-dark` | color | `#FFFFFF` | `{color.white}` |
| `semantic.voice-background` | asset | `url("assets/signal-rose.jpg")` | `{background.signal-rose}` |
| `semantic.call-background` | asset | `url("assets/signal.jpg")` | `{background.signal}` |
| `semantic.services-background` | asset | `url("assets/signal-sand.jpg")` | `{background.signal-sand}` |
| `semantic.channels-background` | asset | `url("assets/signal-prism.jpg")` | `{background.signal-prism}` |
| `semantic.wave-accent` | color | `#4CB8E5` | `{color.electric-cyan}` |
| `semantic.success-fill` | color | `#E4F6EE` | — |
| `semantic.warning` | color | `#824300` | — |
| `semantic.warning-fill` | color | `#fff0d5` | `{semantic.pending}` |
| `semantic.error-fill` | color | `#FFE9EE` | — |
| `semantic.info` | color | `#001962` | `{color.deep-blue}` |
| `semantic.info-fill` | color | `#E5F3FF` | — |
| `semantic.neutral` | color | `#5d6273` | `{semantic.text-muted}` |
| `semantic.neutral-fill` | color | `#f5f6f8` | `{semantic.surface-muted}` |
| `semantic.agent-idle` | color | `#5d6273` | `{semantic.neutral}` |
| `semantic.agent-listening` | color | `#001962` | `{semantic.primary}` |
| `semantic.agent-thinking` | color | `#001962` | `{semantic.primary}` |
| `semantic.agent-speaking` | color | `#001962` | `{semantic.primary}` |
| `semantic.agent-processing` | color | `#001962` | `{semantic.info}` |
| `semantic.agent-success` | color | `#166446` | `{semantic.success}` |
| `semantic.agent-handoff` | color | `#824300` | `{semantic.warning}` |
| `semantic.agent-error` | color | `#a72035` | `{semantic.error}` |

### Border

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `border.default` | border | `1px solid #e5e6ea` | `{size.1} solid {semantic.border}` |
| `border.focus` | border | `3px solid #3778cf` | `{semantic.focus-width} solid {semantic.focus}` |

### Surface

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `surface.fill` | color | `#FFFFFF` | `{semantic.surface}` |
| `surface.radius` | dimension | `24px` | `{radius.24}` |
| `surface.padding` | dimension | `26px` | `{size.26}` |
| `surface.mobile-padding` | dimension | `18px` | `{space.18}` |
| `surface.mobile-radius` | dimension | `18px` | `{radius.18}` |
| `surface.shadow` | shadow | `0 14px 38px #00196221,0 2px 5px #0019620a` | `{shadow.raised}` |
| `surface.sample-shadow` | shadow | `0 3px 12px #01043209` | `{shadow.panel}` |
| `surface.width` | dimension | `464px` | — |
| `surface.liquid-frost` | color | `#FFFFFFE8` | — |
| `surface.liquid-rim` | color | `#FFFFFFDB` | — |
| `surface.liquid-wash` | color | `#F1F1F3ED` | — |
| `surface.liquid-filter` | filter | `blur(20px) saturate(105%)` | — |
| `surface.liquid-elevation` | shadow | `inset 0 1px 1px #FFFFFF80, 0 4px 16px #1818200A` | — |
| `surface.liquid-glaze` | gradient | `linear-gradient(165deg, #FFFFFF99, #FFFFFF14 43%, #FFFFFF00)` | — |
| `surface.liquid-tint` | gradient | `linear-gradient(175deg, #FFFFFF14, #FFFFFF00 56%)` | — |
| `surface.liquid-control` | shadow | `0 1px 3px #18182012` | — |
| `surface.glass-clear` | color | `#FFFFFF66` | — |
| `surface.glass-tinted` | color | `#B2E8FFCC` | — |
| `surface.glass-midnight` | color | `#010432E6` | — |

### Field

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `field.height` | dimension | `44px` | `{size.44}` |
| `field.inset` | dimension | `13px` | `{space.13}` |
| `field.radius` | dimension | `12px` | `{radius.card}` |
| `field.border` | color | `#cdd1dc` | `{semantic.border-field}` |
| `field.fill` | color | `#FFFFFF` | `{semantic.surface}` |
| `field.text` | color | `#010432` | `{semantic.text}` |
| `field.placeholder` | color | `#5d6273` | `{semantic.text-muted}` |
| `field.hover` | color | `#808899` | `{color.slate-500}` |
| `field.focus` | border | `3px solid #3778cf` | `{border.focus}` |
| `field.invalid` | color | `#bc283a` | `{semantic.error-border}` |
| `field.muted-fill` | color | `#f5f6f8` | `{semantic.surface-muted}` |
| `field.size` | dimension | `16px` | `{type.en-body-size}` |
| `field.icon-size` | dimension | `18px` | `{icon.default}` |
| `field.icon-inset` | dimension | `14px` | `{space.14}` |
| `field.icon-color` | color | `#010432` | `{semantic.text}` |
| `field.icon-space` | dimension | `44px` | `{size.44}` |
| `field.label-gap` | dimension | `8px` | `{space.8}` |
| `field.menu-gap` | dimension | `8px` | `{space.8}` |

### Card groups

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `deck.gap` | dimension | `16px` | `{space.16}` |
| `deck.padding` | dimension | `14px` | `{space.14}` |
| `deck.radius` | dimension | `16px` | `{radius.16}` |
| `deck.fill` | color | `#FFFFFF` | `{semantic.surface}` |
| `deck.title` | dimension | `22px` | `{font-size.22}` |

### Table

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `table.header` | color | `#E3F7FF` | `{color.cyan-100}` |
| `table.line` | color | `#CDEAF5` | `{color.cyan-200}` |
| `table.row-hover` | color | `#F1FBFF` | `{color.cyan-50}` |
| `table.cell-x` | dimension | `10px` | `{space.10}` |
| `table.cell-y` | dimension | `15px` | `{space.15}` |
| `table.font-size` | dimension | `15px` | `{font-size.15}` |
| `table.line-height` | number | `1.3` | `{leading.table}` |

### Layout

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `layout.content` | dimension | `1120px` | — |
| `layout.gutter` | dimension | `clamp(20px,5vw,80px)` | — |
| `layout.gap` | dimension | `16px` | `{space.16}` |
| `layout.rail` | dimension | `234px` | — |
| `layout.showcase` | dimension | `1176px` | — |
| `layout.stage-height` | dimension | `clamp(400px,32vw,500px)` | — |
| `layout.stage-mobile` | dimension | `380px` | — |
| `layout.section` | dimension | `60px` | — |
| `layout.section-mobile` | dimension | `42px` | `{space.42}` |
| `layout.prose` | dimension | `720px` | — |
| `layout.entry` | dimension | `360px` | — |
| `layout.page-section-min` | dimension | `76px` | `{space.76}` |
| `layout.page-section-max` | dimension | `122px` | — |
| `layout.page-width` | dimension | `90%` | — |
| `layout.page-stack` | dimension | `840px` | — |
| `layout.page-prose` | dimension | `75ch` | — |
| `layout.columns-desktop` | number | `12` | — |
| `layout.columns-tablet` | number | `8` | — |
| `layout.columns-phone` | number | `4` | — |

### Responsive breakpoints

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `breakpoint.narrow` | dimension | `360px` | — |
| `breakpoint.orb-stack` | dimension | `440px` | — |
| `breakpoint.state-grid` | dimension | `480px` | — |
| `breakpoint.dialog` | dimension | `520px` | — |
| `breakpoint.gallery` | dimension | `600px` | — |
| `breakpoint.states` | dimension | `620px` | — |
| `breakpoint.table` | dimension | `660px` | — |
| `breakpoint.orb` | dimension | `680px` | — |
| `breakpoint.small` | dimension | `700px` | — |
| `breakpoint.mobile` | dimension | `760px` | — |
| `breakpoint.tones` | dimension | `800px` | — |
| `breakpoint.sidebar` | dimension | `850px` | — |
| `breakpoint.tablet` | dimension | `960px` | — |
| `breakpoint.palette` | dimension | `1050px` | — |
| `breakpoint.columns` | dimension | `1120px` | — |
| `breakpoint.desktop` | dimension | `761px` | — |
| `breakpoint.guidelines` | dimension | `740px` | — |

### Container queries

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `container.footer-stack` | dimension | `320px` | — |
| `container.deck-stack` | dimension | `640px` | — |
| `container.footer-wrap` | dimension | `670px` | — |

### Typography

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `type.en-display-size` | dimension | `64px` | `{font-size.64}` |
| `type.en-display-line` | number | `1.08` | — |
| `type.en-display-weight` | number | `400` | `{weight.regular}` |
| `type.en-display-mobile` | dimension | `44px` | `{font-size.44}` |
| `type.ar-display-size` | dimension | `64px` | `{font-size.64}` |
| `type.ar-display-line` | number | `1.35` | — |
| `type.ar-display-weight` | number | `700` | `{weight.bold}` |
| `type.ar-display-mobile` | dimension | `44px` | `{font-size.44}` |
| `type.en-heading-size` | dimension | `40px` | `{font-size.40}` |
| `type.en-heading-line` | number | `1.20` | — |
| `type.en-heading-weight` | number | `400` | `{weight.regular}` |
| `type.en-heading-mobile` | dimension | `32px` | `{font-size.32}` |
| `type.ar-heading-size` | dimension | `40px` | `{font-size.40}` |
| `type.ar-heading-line` | number | `1.40` | — |
| `type.ar-heading-weight` | number | `700` | `{weight.bold}` |
| `type.ar-heading-mobile` | dimension | `32px` | `{font-size.32}` |
| `type.en-title-size` | dimension | `24px` | `{font-size.24}` |
| `type.en-title-line` | number | `1.35` | — |
| `type.en-title-weight` | number | `500` | `{weight.medium}` |
| `type.en-title-mobile` | dimension | `24px` | `{font-size.24}` |
| `type.ar-title-size` | dimension | `24px` | `{font-size.24}` |
| `type.ar-title-line` | number | `1.50` | — |
| `type.ar-title-weight` | number | `700` | `{weight.bold}` |
| `type.ar-title-mobile` | dimension | `24px` | `{font-size.24}` |
| `type.en-body-size` | dimension | `16px` | `{font-size.16}` |
| `type.en-body-line` | number | `1.60` | — |
| `type.en-body-weight` | number | `400` | `{weight.regular}` |
| `type.en-body-mobile` | dimension | `16px` | `{font-size.16}` |
| `type.ar-body-size` | dimension | `16px` | `{font-size.16}` |
| `type.ar-body-line` | number | `1.80` | — |
| `type.ar-body-weight` | number | `400` | `{weight.regular}` |
| `type.ar-body-mobile` | dimension | `16px` | `{font-size.16}` |
| `type.en-label-size` | dimension | `14px` | `{font-size.14}` |
| `type.en-label-line` | number | `1.45` | — |
| `type.en-label-weight` | number | `500` | `{weight.medium}` |
| `type.en-label-mobile` | dimension | `14px` | `{font-size.14}` |
| `type.ar-label-size` | dimension | `14px` | `{font-size.14}` |
| `type.ar-label-line` | number | `1.60` | — |
| `type.ar-label-weight` | number | `400` | `{weight.regular}` |
| `type.ar-label-mobile` | dimension | `14px` | `{font-size.14}` |
| `type.en-caption-size` | dimension | `12px` | `{font-size.12}` |
| `type.en-caption-line` | number | `1.50` | — |
| `type.en-caption-weight` | number | `400` | `{weight.regular}` |
| `type.en-caption-mobile` | dimension | `12px` | `{font-size.12}` |
| `type.ar-caption-size` | dimension | `12px` | `{font-size.12}` |
| `type.ar-caption-line` | number | `1.70` | — |
| `type.ar-caption-weight` | number | `400` | `{weight.regular}` |
| `type.ar-caption-mobile` | dimension | `12px` | `{font-size.12}` |
| `type.en-immersive-weight` | number | `400` | `{weight.regular}` |
| `type.ar-immersive-weight` | number | `400` | `{weight.regular}` |
| `type.en-immersive-line` | number | `1.05` | — |
| `type.ar-immersive-line` | number | `1.21` | — |
| `type.en-immersive-tracking` | dimension | `-.04em` | `{tracking.display}` |
| `type.ar-immersive-tracking` | dimension | `0em` | `{tracking.body}` |

### Font families

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `font.en` | fontFamily | `"IBM Plex Sans", "Almarai", sans-serif` | `"IBM Plex Sans", {font.ar}, sans-serif` |
| `font.ar` | fontFamily | `"Almarai"` | — |
| `font.mono` | fontFamily | `ui-monospace, "SFMono-Regular", Consolas, monospace` | — |
| `font.icon` | fontFamily | `Lucide` | — |

### Type sizes

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `font-size.12` | dimension | `12px` | — |
| `font-size.13` | dimension | `13px` | — |
| `font-size.14` | dimension | `14px` | — |
| `font-size.15` | dimension | `15px` | — |
| `font-size.16` | dimension | `16px` | — |
| `font-size.17` | dimension | `17px` | — |
| `font-size.18` | dimension | `18px` | — |
| `font-size.19` | dimension | `19px` | — |
| `font-size.20` | dimension | `20px` | — |
| `font-size.22` | dimension | `22px` | — |
| `font-size.24` | dimension | `24px` | — |
| `font-size.26` | dimension | `26px` | — |
| `font-size.27` | dimension | `27px` | — |
| `font-size.30` | dimension | `30px` | — |
| `font-size.32` | dimension | `32px` | — |
| `font-size.36` | dimension | `36px` | — |
| `font-size.40` | dimension | `40px` | — |
| `font-size.42` | dimension | `42px` | — |
| `font-size.44` | dimension | `44px` | — |
| `font-size.56` | dimension | `56px` | — |
| `font-size.64` | dimension | `64px` | — |

### Weight

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `weight.regular` | number | `400` | — |
| `weight.medium` | number | `500` | — |
| `weight.bold` | number | `700` | — |
| `weight.book` | number | `400` | — |

### Line heights

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `leading.tight` | number | `1.1` | — |
| `leading.text` | number | `1.5` | — |
| `leading.table` | number | `1.3` | — |

### Letter spacing

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `tracking.title` | dimension | `-.03em` | — |
| `tracking.label` | dimension | `-.02em` | — |
| `tracking.brand` | dimension | `-.035em` | — |
| `tracking.display` | dimension | `-.04em` | — |
| `tracking.counter` | dimension | `.05em` | — |
| `tracking.body` | dimension | `0em` | — |

### Color

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `color.signal-ice` | color | `#B2E8FF` | — |
| `color.electric-cyan` | color | `#4CB8E5` | — |
| `color.deep-blue` | color | `#001962` | — |
| `color.midnight` | color | `#010432` | — |
| `color.black` | color | `#000000` | — |
| `color.white` | color | `#FFFFFF` | — |
| `color.slate-600` | color | `#5d6273` | — |
| `color.slate-100` | color | `#e5e6ea` | — |
| `color.mist` | color | `#f5f6f8` | — |
| `color.frost` | color | `#fafbfc` | — |
| `color.midnight-4` | color | `#01043209` | — |
| `color.sky-50` | color | `#f5faff` | — |
| `color.sky-100` | color | `#e7f5ff` | — |
| `color.sky-200` | color | `#dff3ff` | — |
| `color.slate-200` | color | `#dedfe6` | — |
| `color.slate-300` | color | `#cdd1dc` | — |
| `color.slate-400` | color | `#b4b9c6` | — |
| `color.slate-500` | color | `#808899` | — |
| `color.slate-700` | color | `#45495e` | — |
| `color.blue-50` | color | `#e8edf6` | — |
| `color.blue-100` | color | `#e7eefb` | — |
| `color.blue-200` | color | `#e5efff` | — |
| `color.blue-300` | color | `#cbdaf2` | — |
| `color.blue-500` | color | `#3778cf` | — |
| `color.blue-600` | color | `#1258a7` | — |
| `color.blue-700` | color | `#1850a3` | — |
| `color.blue-800` | color | `#182f78` | — |
| `color.green-700` | color | `#166446` | — |
| `color.red-600` | color | `#bc283a` | — |
| `color.red-700` | color | `#a72035` | — |
| `color.amber-100` | color | `#fff0d5` | — |
| `color.silver-100` | color | `#f7f8fa` | — |
| `color.silver-200` | color | `#dce0e8` | — |
| `color.silver-300` | color | `#dadce3` | — |
| `color.silver-400` | color | `#aebbd0` | — |
| `color.silver-500` | color | `#9dafc8` | — |
| `color.cloud-100` | color | `#f0f2f6` | — |
| `color.cloud-200` | color | `#e3f2ff` | — |
| `color.cloud-300` | color | `#01043212` | — |
| `color.cloud-400` | color | `#01043255` | — |
| `color.white-96` | color | `#fffffff5` | — |
| `color.white-44` | color | `#ffffff70` | — |
| `color.white-9` | color | `#ffffff16` | — |
| `color.white-50` | color | `#ffffff80` | — |
| `color.white-22` | color | `#ffffff38` | — |
| `color.ink` | color | `#25283F` | — |
| `color.cyan-50` | color | `#F1FBFF` | — |
| `color.cyan-100` | color | `#E3F7FF` | — |
| `color.cyan-200` | color | `#CDEAF5` | — |

### Gradient

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `gradient.afterlight` | gradient | `linear-gradient(110deg,#010432,#B2E8FF)` | `linear-gradient(110deg,{color.midnight},{color.signal-ice})` |
| `gradient.signal` | gradient | `linear-gradient(110deg,#010432,#4CB8E5)` | `linear-gradient(110deg,{color.midnight},{color.electric-cyan})` |
| `gradient.emergence` | gradient | `linear-gradient(90deg,#000000 5%,#010432 48%,#B2E8FF 100%)` | `linear-gradient(90deg,{color.black} 5%,{color.midnight} 48%,{color.signal-ice} 100%)` |
| `gradient.feature` | gradient | `linear-gradient(140deg,#fafbfc,#e7f5ff)` | `linear-gradient(140deg,{color.frost},{color.sky-100})` |
| `gradient.plan` | gradient | `linear-gradient(#ffffffde,transparent 55%,#010432db)` | — |
| `gradient.glass` | gradient | `linear-gradient(180deg,#0104321c,#01043238 65%,#01043285)` | — |
| `gradient.brand` | gradient | `linear-gradient(95deg,#010432fa,#001962ee 38%,#00196240)` | — |
| `gradient.brand-mobile` | gradient | `linear-gradient(#010432f2,#001962b8)` | — |
| `gradient.stage` | gradient | `linear-gradient(transparent 65%,rgba(0,0,12,.62) 87%,rgba(0,0,12,.72) 100%)` | — |
| `gradient.art-light` | gradient | `radial-gradient(ellipse 95% 90% at 15% 10%,#ffffffeb 0%,#ffffffc7 44%,transparent 86%)` | — |
| `gradient.art-dark` | gradient | `radial-gradient(ellipse 90% 80% at 12% 8%,#0104329e,transparent 80%)` | — |

### Background

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `background.midnight-arc` | asset | `url("assets/backgrounds/agenty-midnight-arc.png")` | — |
| `background.ice-arc` | asset | `url("assets/backgrounds/agenty-ice-arc.png")` | — |
| `background.cobalt-arc` | asset | `url("assets/backgrounds/agenty-cobalt-arc.png")` | — |
| `background.blue-hour-arc` | asset | `url("assets/backgrounds/agenty-blue-hour-arc.png")` | — |
| `background.silver-arc` | asset | `url("assets/backgrounds/agenty-silver-arc.png")` | — |
| `background.daylight-paper` | asset | `url("assets/backgrounds/agenty-daylight-paper.png")` | — |
| `background.midnight-horizon` | asset | `url("assets/backgrounds/agenty-midnight-horizon.png")` | — |
| `background.signal-prism` | asset | `url("assets/signal-prism.jpg")` | — |
| `background.signal` | asset | `url("assets/signal.jpg")` | — |
| `background.signal-amber` | asset | `url("assets/signal-amber.jpg")` | — |
| `background.signal-coral` | asset | `url("assets/signal-coral.jpg")` | — |
| `background.signal-rose` | asset | `url("assets/signal-rose.jpg")` | — |
| `background.signal-sand` | asset | `url("assets/signal-sand.jpg")` | — |
| `background.signal-default` | asset | `url("assets/signal.jpg")` | `{background.signal}` |
| `background.arc-default` | asset | `url("assets/backgrounds/agenty-midnight-arc.png")` | `{background.midnight-arc}` |
| `background.paper-default` | asset | `url("assets/backgrounds/agenty-daylight-paper.png")` | `{background.daylight-paper}` |
| `background.horizon-default` | asset | `url("assets/backgrounds/agenty-midnight-horizon.png")` | `{background.midnight-horizon}` |
| `background.arc.midnight` | asset | `url("assets/backgrounds/agenty-midnight-arc.png")` | `{background.midnight-arc}` |
| `background.arc.ice` | asset | `url("assets/backgrounds/agenty-ice-arc.png")` | `{background.ice-arc}` |
| `background.arc.cobalt` | asset | `url("assets/backgrounds/agenty-cobalt-arc.png")` | `{background.cobalt-arc}` |
| `background.arc.blue-hour` | asset | `url("assets/backgrounds/agenty-blue-hour-arc.png")` | `{background.blue-hour-arc}` |
| `background.arc.silver` | asset | `url("assets/backgrounds/agenty-silver-arc.png")` | `{background.silver-arc}` |
| `background.waves.signal` | asset | `url("assets/signal.jpg")` | `{background.signal}` |
| `background.waves.amber` | asset | `url("assets/signal-amber.jpg")` | `{background.signal-amber}` |
| `background.waves.coral` | asset | `url("assets/signal-coral.jpg")` | `{background.signal-coral}` |
| `background.waves.prism` | asset | `url("assets/signal-prism.jpg")` | `{background.signal-prism}` |
| `background.waves.rose` | asset | `url("assets/signal-rose.jpg")` | `{background.signal-rose}` |
| `background.waves.sand` | asset | `url("assets/signal-sand.jpg")` | `{background.signal-sand}` |
| `background.halo.midnight.ground` | color | `#010432` | — |
| `background.halo.midnight.shadow` | color | `#001962` | — |
| `background.halo.midnight.body` | color | `#147be2` | — |
| `background.halo.midnight.highlight` | color | `#b2e8ff` | — |
| `background.halo.ice.ground` | color | `#f5faff` | — |
| `background.halo.ice.shadow` | color | `#c6eaff` | — |
| `background.halo.ice.body` | color | `#4cb8e5` | — |
| `background.halo.ice.highlight` | color | `#001962` | — |
| `background.halo.prism.ground` | color | `#040632` | — |
| `background.halo.prism.shadow` | color | `#3234ba` | — |
| `background.halo.prism.body` | color | `#6895ff` | — |
| `background.halo.prism.highlight` | color | `#ffbd68` | — |
| `background.halo.sand.ground` | color | `#fffaf3` | — |
| `background.halo.sand.shadow` | color | `#ffebc8` | — |
| `background.halo.sand.body` | color | `#cf9773` | — |
| `background.halo.sand.highlight` | color | `#391134` | — |
| `background.halo.rose.ground` | color | `#240e30` | — |
| `background.halo.rose.shadow` | color | `#772456` | — |
| `background.halo.rose.body` | color | `#ed548e` | — |
| `background.halo.rose.highlight` | color | `#ffd0cf` | — |
| `background.halo.signal.ground` | color | `#001962` | — |
| `background.halo.signal.shadow` | color | `#045bd6` | — |
| `background.halo.signal.body` | color | `#4cb8e5` | — |
| `background.halo.signal.highlight` | color | `#efffff` | — |
| `background.halo.mesh-820-light` | color | `#93d7ff` | — |
| `background.halo.mesh-820-dark` | color | `#124bff` | — |
| `background.halo.mesh-800-light` | color | `#a8edff` | — |
| `background.halo.mesh-800-dark` | color | `#0875dc` | — |
| `background.halo.mesh-1270-light` | color | `#ffffff` | — |
| `background.halo.mesh-1270-dark` | color | `#84e4ff` | — |
| `background.halo.mesh-1570-light` | color | `#699bff` | — |
| `background.halo.mesh-1570-dark` | color | `#183ceb` | — |

### Glass orb palettes

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `orb.signal.shadow` | color | `#001962` | `{color.deep-blue}` |
| `orb.signal.body` | color | `#0875dc` | — |
| `orb.signal.light` | color | `#a8edff` | — |
| `orb.signal.reflection` | color | `#299de5` | — |
| `orb.signal.angle` | number | `.25` | — |
| `orb.prism.shadow` | color | `#030941` | — |
| `orb.prism.body` | color | `#1645ff` | — |
| `orb.prism.light` | color | `#ffbd68` | — |
| `orb.prism.reflection` | color | `#5bbaff` | — |
| `orb.prism.angle` | number | `.08` | — |
| `orb.amber.shadow` | color | `#271333` | — |
| `orb.amber.body` | color | `#f78b06` | — |
| `orb.amber.light` | color | `#fff0a5` | — |
| `orb.amber.reflection` | color | `#c27628` | — |
| `orb.amber.angle` | number | `-.94` | — |
| `orb.coral.shadow` | color | `#391134` | — |
| `orb.coral.body` | color | `#fa4629` | — |
| `orb.coral.light` | color | `#ffbca1` | — |
| `orb.coral.reflection` | color | `#f55b54` | — |
| `orb.coral.angle` | number | `.60` | — |
| `orb.rose.shadow` | color | `#390d45` | — |
| `orb.rose.body` | color | `#ed3172` | — |
| `orb.rose.light` | color | `#ffd0cf` | — |
| `orb.rose.reflection` | color | `#c44987` | — |
| `orb.rose.angle` | number | `-.36` | — |
| `orb.sand.shadow` | color | `#291c32` | — |
| `orb.sand.body` | color | `#bb865d` | — |
| `orb.sand.light` | color | `#ffebc8` | — |
| `orb.sand.reflection` | color | `#af927d` | — |
| `orb.sand.angle` | number | `-.09` | — |

### Logo

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `logo.lockup-min` | dimension | `130px` | — |
| `logo.wordmark-min` | dimension | `96px` | — |
| `logo.symbol-min` | dimension | `16px` | — |
| `logo.navigation` | dimension | `22px` | `{size.22}` |
| `logo.clear-space` | number | `0.25` | — |
| `logo.brand-lockup-light` | asset | `url("assets/logo/agenty-brand-lockup-light.svg")` | — |
| `logo.brand-lockup-dark` | asset | `url("assets/logo/agenty-brand-lockup-dark.svg")` | — |
| `logo.wordmark-light` | asset | `url("assets/logo/agenty-wordmark-light.svg")` | — |
| `logo.wordmark-dark` | asset | `url("assets/logo/agenty-wordmark-dark.svg")` | — |
| `logo.symbol-light` | asset | `url("assets/logo/agenty-symbol-light.svg")` | — |
| `logo.symbol-dark` | asset | `url("assets/logo/agenty-symbol-dark.svg")` | — |

### Icon

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `icon.stroke` | number | `1.8` | — |
| `icon.strong-stroke` | number | `2.2` | — |
| `icon.heavy-stroke` | number | `2.6` | — |
| `icon.medium-stroke` | number | `2` | — |
| `icon.feature-stroke` | number | `1.7` | — |
| `icon.small` | dimension | `14px` | `{size.14}` |
| `icon.inline` | dimension | `16px` | `{size.16}` |
| `icon.default` | dimension | `18px` | `{size.18}` |
| `icon.control` | dimension | `20px` | `{size.20}` |
| `icon.feature` | dimension | `26px` | `{size.26}` |
| `icon.scale-16` | dimension | `16px` | — |
| `icon.scale-20` | dimension | `20px` | — |
| `icon.scale-24` | dimension | `24px` | — |
| `icon.scale-32` | dimension | `32px` | — |

### Motion

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `motion.duration` | duration | `160ms` | — |
| `motion.ease` | css | `cubic-bezier(.22,1,.36,1)` | — |
| `motion.appear` | duration | `300ms` | — |
| `motion.spinner` | duration | `850ms` | — |
| `motion.lift` | dimension | `-3px` | — |
| `motion.hover` | dimension | `-1px` | — |
| `motion.offset` | dimension | `5px` | — |
| `motion.enter-ease` | css | `ease` | — |
| `motion.spin-ease` | css | `linear` | — |
| `motion.expand` | duration | `380ms` | — |
| `motion.collapse` | duration | `300ms` | — |
| `motion.disclosure-ease` | css | `cubic-bezier(.25,.85,.25,1)` | — |
| `motion.agent-still` | duration | `0ms` | — |
| `motion.agent-listening` | duration | `920ms` | — |
| `motion.agent-thinking` | duration | `1800ms` | — |
| `motion.agent-speaking` | duration | `530ms` | — |
| `motion.agent-processing` | duration | `1200ms` | — |
| `motion.feedback` | duration | `240ms` | — |

### Shadow

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `shadow.button` | shadow | `0 2px 3px #01043209` | `0 2px 3px {color.midnight-4}` |
| `shadow.raised` | shadow | `0 14px 38px #00196221,0 2px 5px #0019620a` | — |
| `shadow.selection` | shadow | `0 1px 4px #01043220` | — |
| `shadow.panel` | shadow | `0 3px 12px #01043209` | `0 3px 12px {color.midnight-4}` |
| `shadow.rail` | shadow | `0 15px 25px #01043212` | `0 15px 25px {color.cloud-300}` |
| `shadow.icon` | shadow | `0 3px 9px #0019620b,0 1px 2px #00196210` | — |
| `shadow.lift` | shadow | `0 8px 24px #0019621c` | — |
| `shadow.level-0` | shadow | `none` | — |
| `shadow.level-1` | shadow | `0 2px 3px #01043209` | `{shadow.button}` |
| `shadow.level-2` | shadow | `0 3px 12px #01043209` | `{shadow.panel}` |
| `shadow.level-3` | shadow | `0 8px 24px #0019621c` | `{shadow.lift}` |
| `shadow.level-4` | shadow | `0 14px 38px #00196221,0 2px 5px #0019620a` | `{shadow.raised}` |

### Spacing

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `space.1` | dimension | `1px` | — |
| `space.2` | dimension | `2px` | — |
| `space.3` | dimension | `3px` | — |
| `space.4` | dimension | `4px` | — |
| `space.5` | dimension | `5px` | — |
| `space.6` | dimension | `6px` | — |
| `space.7` | dimension | `7px` | — |
| `space.8` | dimension | `8px` | — |
| `space.9` | dimension | `9px` | — |
| `space.10` | dimension | `10px` | — |
| `space.11` | dimension | `11px` | — |
| `space.12` | dimension | `12px` | — |
| `space.13` | dimension | `13px` | — |
| `space.14` | dimension | `14px` | — |
| `space.15` | dimension | `15px` | — |
| `space.16` | dimension | `16px` | — |
| `space.17` | dimension | `17px` | — |
| `space.18` | dimension | `18px` | — |
| `space.20` | dimension | `20px` | — |
| `space.21` | dimension | `21px` | — |
| `space.22` | dimension | `22px` | — |
| `space.23` | dimension | `23px` | — |
| `space.24` | dimension | `24px` | — |
| `space.26` | dimension | `26px` | — |
| `space.28` | dimension | `28px` | — |
| `space.30` | dimension | `30px` | — |
| `space.32` | dimension | `32px` | — |
| `space.34` | dimension | `34px` | — |
| `space.36` | dimension | `36px` | — |
| `space.38` | dimension | `38px` | — |
| `space.40` | dimension | `40px` | — |
| `space.42` | dimension | `42px` | — |
| `space.44` | dimension | `44px` | — |
| `space.48` | dimension | `48px` | — |
| `space.54` | dimension | `54px` | — |
| `space.56` | dimension | `56px` | — |
| `space.64` | dimension | `64px` | — |
| `space.72` | dimension | `72px` | — |
| `space.76` | dimension | `76px` | — |
| `space.84` | dimension | `84px` | — |
| `space.88` | dimension | `88px` | — |
| `space.90` | dimension | `90px` | — |
| `space.96` | dimension | `96px` | — |
| `space.98` | dimension | `98px` | — |
| `space.110` | dimension | `110px` | — |

### Radius

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `radius.card` | dimension | `12px` | — |
| `radius.pill` | dimension | `999px` | — |
| `radius.circle` | dimension | `50%` | — |
| `radius.4` | dimension | `4px` | — |
| `radius.9` | dimension | `9px` | — |
| `radius.13` | dimension | `13px` | — |
| `radius.15` | dimension | `15px` | — |
| `radius.16` | dimension | `16px` | — |
| `radius.17` | dimension | `17px` | — |
| `radius.18` | dimension | `18px` | — |
| `radius.20` | dimension | `20px` | — |
| `radius.24` | dimension | `24px` | — |
| `radius.32` | dimension | `32px` | — |
| `radius.8` | dimension | `8px` | — |
| `radius.12` | dimension | `12px` | — |

### Dimensions

| Token | Type | Resolved value | Source if aliased |
| --- | --- | --- | --- |
| `size.1` | dimension | `1px` | — |
| `size.2` | dimension | `2px` | — |
| `size.3` | dimension | `3px` | — |
| `size.4` | dimension | `4px` | — |
| `size.6` | dimension | `6px` | — |
| `size.8` | dimension | `8px` | — |
| `size.9` | dimension | `9px` | — |
| `size.10` | dimension | `10px` | — |
| `size.12` | dimension | `12px` | — |
| `size.13` | dimension | `13px` | — |
| `size.14` | dimension | `14px` | — |
| `size.16` | dimension | `16px` | — |
| `size.18` | dimension | `18px` | — |
| `size.19` | dimension | `19px` | — |
| `size.20` | dimension | `20px` | — |
| `size.22` | dimension | `22px` | — |
| `size.24` | dimension | `24px` | — |
| `size.26` | dimension | `26px` | — |
| `size.28` | dimension | `28px` | — |
| `size.30` | dimension | `30px` | — |
| `size.32` | dimension | `32px` | — |
| `size.34` | dimension | `34px` | — |
| `size.36` | dimension | `36px` | — |
| `size.38` | dimension | `38px` | — |
| `size.40` | dimension | `40px` | — |
| `size.42` | dimension | `42px` | — |
| `size.44` | dimension | `44px` | — |
| `size.48` | dimension | `48px` | — |
| `size.54` | dimension | `54px` | — |
| `size.56` | dimension | `56px` | — |
| `size.62` | dimension | `62px` | — |
| `size.80` | dimension | `80px` | — |
| `size.82` | dimension | `82px` | — |
| `size.90` | dimension | `90px` | — |
| `size.100` | dimension | `100px` | — |
| `size.112` | dimension | `112px` | — |
| `size.124` | dimension | `124px` | — |
| `size.126` | dimension | `126px` | — |
| `size.130` | dimension | `130px` | — |
| `size.140` | dimension | `140px` | — |
| `size.144` | dimension | `144px` | — |
| `size.150` | dimension | `150px` | — |
| `size.156` | dimension | `156px` | — |
| `size.170` | dimension | `170px` | — |
| `size.220` | dimension | `220px` | — |
| `size.225` | dimension | `225px` | — |
| `size.270` | dimension | `270px` | — |
| `size.310` | dimension | `310px` | — |
| `size.400` | dimension | `400px` | — |
| `size.420` | dimension | `420px` | — |
| `size.440` | dimension | `440px` | — |
| `size.460` | dimension | `460px` | — |
| `size.560` | dimension | `560px` | — |
| `size.570` | dimension | `570px` | — |
| `size.600` | dimension | `600px` | — |
| `size.660` | dimension | `660px` | — |
| `size.740` | dimension | `740px` | — |
| `size.760` | dimension | `760px` | — |
| `size.control-36` | dimension | `36px` | — |
| `size.control-44` | dimension | `44px` | — |
| `size.control-52` | dimension | `52px` | — |

## Approved signature

Dark artwork for a light surface. Scale the complete SVG proportionally.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 478 114" width="478" height="114" fill="#080313">
  <title>Agenty</title>
  <g transform="translate(0 1.35) scale(0.94)">  <path  fill-rule="evenodd" transform="translate(0 4.5) scale(0.614285714)" d="M70 0C108 0 140 17 140 35C140 42 136 48 130 53C118 42 96 34 70 34Z M70 34C33 34 0 50 0 68C0 75 4 81 10 86C23 73 45 67 70 67Z M130 53C136 58 140 64 140 71C140 90 108 107 70 107L70 74C97 74 119 66 130 53Z M10 86C22 99 45 107 70 107L70 140C32 140 0 123 0 104C0 97 4 91 10 86Z"/></g>
  <g transform="translate(100.84 86)"><path transform="translate(0 0) scale(0.12034383954154727 -0.12034383954154727)" d="M638 0H520L459 189H198L136 0H22L260 698H401ZM431 286 362 493 330 594H325L293 493L224 286Z"/><path transform="translate(75.4269340974212 0) scale(0.12034383954154727 -0.12034383954154727)" d="M514 520V23Q514 -86 452.0 -149.0Q390 -212 273 -212Q204 -212 156.5 -191.5Q109 -171 79 -139L140 -68Q165 -94 198.0 -108.0Q231 -122 272 -122Q337 -122 371.0 -86.5Q405 -51 405 15V92H400Q382 46 344.0 20.0Q306 -6 254 -6Q189 -6 142.5 26.0Q96 58 71.5 118.5Q47 179 47 263Q47 347 71.5 407.5Q96 468 142.5 500.0Q189 532 254 532Q306 532 345.0 506.5Q384 481 400 434H405V520ZM288 86Q321 86 347.5 97.0Q374 108 389.5 129.0Q405 150 405 180V350Q405 377 389.5 397.0Q374 417 347.5 428.0Q321 439 288 439Q232 439 197.0 401.5Q162 364 162 304V222Q162 162 197.0 124.0Q232 86 288 86Z"/><path transform="translate(142.67048710601716 0) scale(0.12034383954154727 -0.12034383954154727)" d="M283 -12Q209 -12 155.0 21.5Q101 55 71.5 116.0Q42 177 42 260Q42 343 71.0 403.5Q100 464 153.0 498.0Q206 532 280 532Q357 532 408.5 497.5Q460 463 486.0 404.0Q512 345 512 273V232H156V215Q156 155 191.5 116.5Q227 78 293 78Q341 78 374.0 99.0Q407 120 429 156L494 93Q464 46 409.5 17.0Q355 -12 283 -12ZM282 447Q244 447 215.5 429.5Q187 412 171.5 381.5Q156 351 156 311V304H398V314Q398 354 384.0 384.0Q370 414 344.0 430.5Q318 447 282 447Z"/><path transform="translate(205.46131805157592 0) scale(0.12034383954154727 -0.12034383954154727)" d="M187 0H78V520H187V434H192Q209 476 243.5 504.0Q278 532 338 532Q418 532 462.5 479.0Q507 426 507 330V0H398V317Q398 378 374.5 408.5Q351 439 300 439Q271 439 245.5 429.5Q220 420 203.5 400.0Q187 380 187 350Z"/><path transform="translate(271.26074498567334 0) scale(0.12034383954154727 -0.12034383954154727)" d="M317 0H222Q166 0 136.5 30.5Q107 61 107 114V431H26V520H70Q97 520 107.5 532.0Q118 544 118 571V662H216V520H325V431H216V89H317Z"/><path transform="translate(311.1862464183381 0) scale(0.12034383954154727 -0.12034383954154727)" d="M293 214 397 520H502L283 -103Q271 -138 254.5 -159.5Q238 -181 212.5 -190.5Q187 -200 146 -200H83V-111H171L201 -23L12 520H121L225 214L255 101H260Z"/></g>
</svg>
```
