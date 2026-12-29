"""Run python3 export.py to make the two portable Agenty attachments."""
from pathlib import Path
from collections import defaultdict
from io import BytesIO
from zipfile import ZipFile, ZipInfo, ZIP_STORED, ZIP_DEFLATED
import argparse
import base64
import json
import os
import re
import subprocess

os.chdir(Path(__file__).resolve().parent)
out = Path('exports')
out.mkdir(exist_ok=True)
stem = 'Agenty-Design-System'
md_name = stem + '.md'
html_name = stem + '.html'
live = 'https://aisubs2000-cyber.github.io/agenty-website/design-system/'
kit_name = 'Agenty-UI.zip'

def read(name):
    return Path(name).read_text(encoding='utf-8')

def check(page):
    subprocess.run(['node','build.mjs','--check',str(page)],check=True)

subprocess.run(['node','pearl/edition.cjs'],check=True)
check('exports/Agenty-Halo.html')
check('index.html')
data = json.loads(read('design-system.json'))
tokens, components = data['tokens'], data['components']
states = sum(len(c['states']) for c in components.values())

def v(path):
    return tokens[path]['resolved']

def code(value):
    return '`' + value.replace('|',r'\|') + '`'

def title(name):
    return name.replace('-',' ').title()

def table(columns, rows):
    def line(values):
        return '| ' + ' | '.join(map(str,values)) + ' |'
    return '\n'.join([line(columns),line(['---']*len(columns)), *map(line,rows)])

def typography():
    rows=[]
    for role in data['brand']['roles']:
        def get(locale,field):
            return v('type.'+locale+'-'+role+'-'+field)
        def pair(locale):
            return get(locale,'weight')+' / '+get(locale,'line')
        rows.append([title(role),get('en','size'),get('en','mobile'),pair('en'),pair('ar')])
    return table(['Role','Desktop','Mobile','English weight / line height','Arabic weight / line height'],rows)

def tokens_table(keys):
    rows=[]
    for name in keys:
        t=tokens[name]
        rows.append([code(name),t['type'],code(t['resolved']),code(t['value']) if t['resolved']!=t['value'] else '—'])
    return table(['Token','Type','Resolved value','Source if aliased'],rows)

def portable_fields():
    css=read('system.css').split('/* Shared form controls */')[1].split('/* End shared form controls */')[0].strip()
    values={entry['css']:entry['resolved'] for entry in tokens.values()}
    return re.sub(r'var\((--ag-[a-z0-9-]+)\)',lambda m:values[m[1]],css)

def markdown():
    prompt=re.search(r'<p id="starter-prompt"[^>]*>([^<]+)</p>',read('index.html'))[1].strip()
    essentials=table(['Decision','Agenty default'],[
        ['Typography','IBM Plex Sans for English. Almarai for every Arabic glyph, including mixed-language labels.'],
        ['Text and canvas',f"Midnight {code(v('semantic.text'))} on {code(v('semantic.surface'))}. Supporting copy uses {code(v('semantic.text-muted'))}."],
        ['Content',f"{v('layout.page-width')} width, {v('layout.content')} maximum. Stack at {v('layout.page-stack')}. Keep paragraphs within {v('layout.page-prose')}."],
        ['Primary action',f"{v('component.buttons.height')} pill, {v('component.buttons.inset')} horizontal padding and a clear verb. No directional icons on CTAs."],
        ['Feedback',f"{v('motion.duration')} for controls and {v('motion.feedback')} for feedback. {v('motion.expand')} to open and {v('motion.collapse')} to close panels. Skip motion when requested."],
        ['Icons and imagery',f"Lucide at {v('icon.inline')} inline, {v('icon.default')} for fields and pagination and {v('icon.control')} for controls. Place interactive elements on a legible frosted or opaque surface."],
    ])
    palette=table(['Swatch','Hex','Use'],[
        [title(key.split('.')[1]),code(v(key)),note] for key,note in zip(data['brand']['palette'],[
            'Headlines, body text, dark backgrounds and filled buttons',
            'Feature icons, selection indicators and progress',
            'Waveform accents and highlights with Midnight text',
            'Light highlights with Midnight foreground',
            'Main canvas, cards and text on dark actions',
            'Approved black artwork and high-contrast details'
        ])
    ])
    tones=table(['Tone','Shadow','Body','Light','Reflection','Wave angle'],[
        [title(k),*[code(v('orb.'+k+'.'+part)) for part in ['shadow','body','light','reflection','angle']]]
        for k in dict.fromkeys(key.split('.')[1] for key in tokens if key.startswith('orb.'))
    ])
    home=live.removesuffix('design-system/')
    brief=[]
    for topic in data['foundations']:
        rows=[[label,desc,' · '.join(code('var('+tokens[key]['css']+')') for key in paths)] for label,desc,*paths in topic['options']]
        if 'signals' in topic:
            for row,signal in zip(rows,topic['signals'],strict=True):
                row[1]+=' '+signal['tone'].title()+' orb · '+signal['glyph']+' · '+('wave amplitude '+str(signal['amplitude'])+' px' if signal['amplitude'] else 'still')
        brief.extend(['### '+topic['title'],topic['use']+' '+topic['avoid'],table(['Variant','Example or purpose','CSS tokens'],rows)])
    foundation_guide='\n\n'.join(brief)
    release=data['release']
    agency=release['agency']
    families=table(['Family','Choose it for'],release['families'])
    applications=table(['Application','English','العربية','Artwork','Size'],[
        [name,en,ar,tone,f'{w} × {h}'] for name,en,ar,sub,tone,purpose,w,h in release['applications']])
    recipes=table(['Page','Composition','Component'],[[name,body,f'[{cta}]({live}#component-{index})'] for name,body,cta,index in release['patterns']])
    artwork=[f'[{title(key.split(".")[1])}]({live}{v(key)[5:-2]})' for key in tokens if key.startswith('background.') and key.count('.')==1 and not key.endswith('-default')]
    guide=f"""# Agenty Design System

Version {data['version']} · {len(tokens)} tokens · {len(components)} components · {states} preview states · English and Arabic

Attach this file to a new chat for Agenty copy, proposals, campaigns or product design. Start with the [agency brief](#agency-brief) for business context. For visual work, continue to the [design reference](#quick-reference), component states, token catalog and inline SVG signature. The source kit includes fonts, artwork, audio and working code.

[Live showcase]({live}) · [Design tokens]({live}#tokens) · [Source kit]({live}{kit_name}) · [JSON manifest]({live}design-system.json)

## Required brand rules

- Start with the customer task. Use only these service names in headings: {', '.join(release['services'])}. Keep service descriptions distinct from use cases.
- Set English in IBM Plex Sans and Arabic in Almarai. Mirror layout and navigation for Arabic. Preserve the original logo without reversing its paths. Keep the icon on the left of the wordmark.
- Use Midnight for a primary button on light surfaces, Ink on hover and white for the inverse button. Keep CTA labels free of arrows and chevrons. Preserve a visible focus state.
- When asked to “use glass”, apply Agenty Liquid Glass. Start with one Frosted layer over artwork for floating controls or a compact preview. Keep text, inputs, switches, tables and reading panels opaque. Default to solid panels. Opt into a single frosted layer only over artwork. Provide opaque and reduced motion fallbacks.
- Choose one visual family per composition. For signature artwork use the standalone ribbon folds, a crisp diamond print and stronger blue mesh. Do not blur Halo, use the full wordmark as texture or put text inside the exported background.
- Respect the chosen agent identity across activity changes. Never present a simulated booking, payment, microphone or handoff as real.

### Choices and migration

Select the artwork, language, format and interaction states that serve the brief. When these are unspecified, choose Midnight Halo for brand-led covers, Signal for demos and Arc for reports. Keep the original file paths and IDs for compatibility. Replace older “AI Systems Integration” and “AI Deployment & Management” headings with Systems Integration and AI Enablement where the brief describes the core services. Discuss ongoing deployment and support separately. Prefer `semantic.action` for a default CTA. `semantic.primary` remains available for interaction color. Prefer stable component IDs over numeric indices.

## Agency brief

**Agenty · أجينتي · Doha, Qatar**

{agency['intro']}

**Our mission** — “Our mission is to help every business in Qatar grow with AI, from local startups to large enterprises.”

**Our goal** — Help people find answers faster, spend less time on repetitive work and keep teams in sync. A salesperson should be able to draft a quote using approved rates. A finance manager should see a price discrepancy before a payment goes out.

**How we work** — {agency['approach']}

### Four core services

| Service | What we do | What the client controls |
| --- | --- | --- |
| [AI Agents]({home}#ai-agents) · وكلاء الذكاء الاصطناعي | {' '.join(agency['offers']['AI Agents'])} | Knowledge sources, tools, permissions and decisions that need review. |
| [Business Automation]({home}#automation) · أتمتة الأعمال | {' '.join(agency['offers']['Business Automation'])} | Approval rules and who reviews exceptions. |
| [Systems Integration]({home}#integration) · ربط الأنظمة | {' '.join(agency['offers']['Systems Integration'])} | Which record to trust, who can edit it and who gets notified when records disagree. |
| [AI Enablement]({home}#enablement) · تدريب الفرق على استخدام الذكاء الاصطناعي | {' '.join(agency['offers']['AI Enablement'])} | Each team’s languages, access and review process. |

### Seven use cases

Use these [homepage examples]({home}#workflow) to explain a capability. Treat names, amounts, times and outcomes in demos as illustrative. Never present them as customer testimonials or measured results.

| Use case | What it looks like |
| --- | --- |
| [WhatsApp AI]({home}services/whatsapp-ai.html) · مساعد واتساب | A restaurant guest asks for a table for two and confirms the booking in the same chat. |
| [Business Automation]({home}services/business-automation.html) · أتمتة الأعمال | Finance checks an invoice against the order and sends a price difference to a manager before payment. |
| [Receptionist AI]({home}services/receptionist.html) · موظف الاستقبال الذكي | A caller books an appointment after hours. |
| [Systems Integration]({home}services/systems-integration.html) · ربط الأنظمة | A sale updates stock across stores and warehouses. |
| [AI Search Ranking]({home}services/aeo.html) · الظهور في إجابات الذكاء الاصطناعي | Help customers discover a business through AI answers to questions such as which dentist is open late. |
| [Custom AI Development]({home}services/custom-ai-development.html) · حلول ذكاء اصطناعي مخصّصة | A team member asks when an agreement renews and gets the relevant clause for review. |
| [AI Enablement]({home}services/ai-enablement.html) · تدريب فرق العمل | Staff practise turning meeting notes into a client email with next steps. |

### Writing for Agenty

Speak as “we” to “you” and “your team.” Lead with a task the reader recognises. Explain what AI does, when a person steps in and what changes for the team. Use the [homepage]({home}) for wording and the [About section]({home}#about) for positioning. The English and Arabic lines below are the site’s localised versions.

| Purpose | English | العربية |
| --- | --- | --- |
| Opening | What happens when your business meets AI? | ماذا يضيف الذكاء الاصطناعي إلى أعمالك؟ |
| About | Human intelligence. Artificial intelligence. One direction. | خبرة فريقك هي نقطة البداية |
| Mission | Our mission is to help every business in Qatar grow with AI, from local startups to large enterprises. | من أول عميل إلى آلاف العملاء، نساعد الشركات في قطر على التوسّع مع الحفاظ على جودة الخدمة. |
| Contact | Let’s talk | تواصل معنا |

**Arabic introduction** — أجينتي شركة مقرّها الدوحة. نعمل مع فرق المبيعات والمالية والعمليات وخدمة العملاء لإدخال الذكاء الاصطناعي في أعمالها اليومية.

**Next step** — Use “Start a project” for a service enquiry or “Let’s talk” for general [contact]({home}#contact). The homepage asks for an email address or WhatsApp number. The current form is a preview. Confirm the destination before promising a callback.

Use only approved facts. Ask for missing prices, client names, performance figures, rankings, guarantees or contact details before publishing claims.

## Starter prompt

For writing or strategy:

> Use the Agenty agency brief to draft [deliverable] for [audience] in [language]. Focus on [task]. Choose the most relevant service and one practical example. Show what the team controls and close with [next step]. Flag anything that needs confirmation.

For design or development:

> {prompt}

Replace each bracketed phrase. Include approved copy, assets and the destination for each action. For example, “Build an English and Arabic service page for hotel managers in Doha. Show how the receptionist handles a reservation. Use a booking preview and label it clearly.”

## Quick reference

{essentials}

### Liquid glass

When asked to “use glass”, apply Agenty Liquid Glass. Start with one Frosted layer over artwork for floating controls or a compact preview. Keep text, inputs, switches, tables and reading panels opaque. Use the [Liquid Glass UI reference](https://liquidglass.onemorethink.dev/docs/installation) and the bundled adapter. For a new component use `AgentyUI.mount(root, "service-card", {{surface:"glass"}})`. For an existing component use `AgentyUI.setSurface(root, "glass")`. In standalone HTML without the kit, reproduce the Frosted finish using `surface.liquid-frost`, `surface.liquid-filter`, `surface.liquid-rim` and `surface.liquid-elevation` from the token catalog.

Use the Liquid Glass UI engine bundled in `glass.js` for floating controls and compact previews only. Use the `surface.liquid-*` tokens for the frosted fill, rim, tinted controls and elevation. Keep labels opaque, use Midnight for the primary action and preserve focus rings. Use white cards on Mist for everyday examples. Keep switches flat with no shadow, glaze or gradient. Reserve Signal for hero artwork and dedicated glass demonstrations. Leave production backgrounds to the page. When WebGL is unavailable, keep the CSS finish. Respect reduced motion, reduced transparency and forced colors.

## Working from this attachment

- Match the existing project and the user's brief. Read the relevant component entries, including their interaction states, before implementing them.
- With the source kit, load the files in [Implementation](#implementation) and reuse the named components. With only this document, implement the same behavior in the existing framework using the resolved values in the tables. Each component also links to a live example.
- Use semantic roles for shared choices and component tokens for local overrides. For example, `component.buttons.hover` maps to `--ag-component-buttons-hover` with the resolved value {code(v('component.buttons.hover'))}. Avoid copying a whole token catalog into each page.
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

Use the approved service names {', '.join(release['services'])}.

### Logo

Use the full signature at {v('logo.lockup-min')} or wider. The separate wordmark has a minimum width of {v('logo.wordmark-min')}. For a compact header, switch to the symbol at {v('logo.symbol-min')} or wider. Leave {float(v('logo.clear-space')):.0%} of the artwork height clear on every side. Keep the ribbon on the left in both languages. Use dark artwork on light surfaces and light artwork on dark surfaces. Preserve the original paths and proportions. Avoid stretching, recoloring, retyping or adding shadows. The original dark SVG is included at the end of this file.

### Color

{palette}

For supporting text use `semantic.text-muted` ({v('semantic.text-muted')}). Quiet surfaces use `semantic.surface-muted` ({v('semantic.surface-muted')}). Use `semantic.border` ({v('semantic.border')}) for hairlines and `semantic.focus` ({v('semantic.focus')}) for keyboard focus.

### Typography and language

Use **IBM Plex Sans** for English and **Almarai** for Arabic. Almarai ships in Light 300, Regular 400, Bold 700 and ExtraBold 800. Select the matching face for each language, including mixed-language passages. Generic fallbacks are for resilience. Reserve monospace for technical content and Lucide for icons.

{typography()}

Line heights are unitless. English display tracking is {v('tracking.display')}, title tracking is {v('tracking.title')} and body tracking is {v('tracking.body')}. Preserve natural Arabic spacing. For immersive display words use a responsive oversized scale. English uses weight {v('type.en-immersive-weight')}, line height {v('type.en-immersive-line')} and tracking {v('type.en-immersive-tracking')}. Arabic uses weight {v('type.ar-immersive-weight')}, line height {v('type.ar-immersive-line')} and tracking {v('type.ar-immersive-tracking')}. Derive Three.js text textures from computed DOM text styles after fonts load.

Set `lang="en" dir="ltr"` and `lang="ar" dir="rtl"` on localized blocks. Use logical CSS properties, mirror the flow of content and isolate Latin names with `bdi`. Have a native speaker review Arabic before launch.

### Spacing, layout and surfaces

- Use the core spacing scale {', '.join(v(k) for k in data['coreSpacing'])}. Default grid gap is {v('layout.gap')}.
- Center marketing pages at {v('layout.page-width')} width up to {v('layout.content')}. Separate major sections by {v('layout.page-section-min')} to {v('layout.page-section-max')}. Limit prose to {v('layout.page-prose')}.
- At {v('layout.page-stack')} and below, collapse page navigation, stack cards and show voice options in two columns. At {v('breakpoint.table')} and below, move the channel controls above the example. The documentation rail uses its own breakpoint.
- Use {v('radius.card')} corners on ordinary tiles and {v('deck.radius')} on cards in groups. Large demo panels use a {v('surface.radius')} radius, {v('surface.padding')} padding and a {v('surface.width')} maximum width. Mobile panels use {v('surface.mobile-radius')} corners and {v('surface.mobile-padding')} padding.
- Form fields are {v('field.height')} high with {v('field.radius')} corners. Center the language chevron vertically, {v('component.language-picker.icon-inset')} from the inline end. Leave room for it and preserve native select behavior.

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
{portable_fields()}
```

### Primary actions on light and dark surfaces

Use the filled button on a light surface. On dark artwork start with the white inverse button. Keep the following states consistent in the header, page body and closing section.

| State | Treatment |
| --- | --- |
| Default | {code(v('component.buttons.fill'))} fill with {code(v('component.buttons.text'))} text. The inverse variant starts with {code(v('component.buttons.inverse-fill'))} and {code(v('component.buttons.inverse-text'))} text. |
| Hover | Use {code(v('component.buttons.hover'))} with white text and `translateY({v('motion.hover')})`. Inverse and secondary buttons stay light with {code(v('component.buttons.secondary-hover'))} and Midnight text. |
| Pressed | Primary uses {code(v('component.buttons.pressed'))} with white text. Inverse and secondary use {code(v('component.buttons.secondary-pressed'))} with Midnight text. All use `scale({v('semantic.press-scale')})`. |
| Keyboard focus | Apply {code(v('component.buttons.focus'))} with a {v('semantic.focus-offset')} offset. |
| Loading or disabled | Keep the button size stable, block repeat submissions and expose the state to assistive technology. |

### Icons, motion and access

Use Lucide on a 24-unit grid with rounded caps and joins. Use {v('icon.inline')} for inline actions, {v('icon.default')} for fields and pagination, {v('icon.control')} for controls and {v('icon.feature')} inside a {v('component.feature-cards.tile-size')} tile for feature cards. Set a text alternative on icon-only buttons and hide decorative glyphs from screen readers.

Keep filter chips separate with {v('component.filter-chips.gap')} gaps and wrap them on narrow screens. Center pagination below its title with a 16px gap. Use solid footer surfaces edge to edge in both themes. Keep a control mounted when its selection changes. Controls transition over {v('motion.duration')} with `{v('motion.ease')}`. Accordions and contact dialogs open over {v('motion.expand')} and close over {v('motion.collapse')}. Animate the measured height, fade the answer and rotate the vertical stroke. Respect reduced motion and reverse from the current height. Use `border.focus` with a {v('semantic.focus-offset')} offset, native labels, keyboard access and text feedback in addition to color. Disable nonessential motion when the visitor prefers reduced motion. Start playback on request, pause the previous sample and provide a transcript or captions.

Keep the play button, elapsed time, total time and three speed choices in fixed positions. Draw the waveform from the recording. Preview time while dragging, seek once on release and resume only if the sample was playing. Arrow keys move a quarter second. Preserve the selected speed when switching voices.

### Art direction

{families}

[Brand applications]({live}#applications) · [Arc and textures]({live}#arc) · [Signal backgrounds]({live}#backgrounds)

{' · '.join(artwork)}

### Visual references

{applications}

These examples show artwork, headline placement and suggested dimensions. Use a single short idea, preserve symbol clearance and check the final crop. For web and email use live text with working links. For print confirm trim, bleed and color conversion with the printer. Treat sample names and statistics as placeholders.

### Pattern recipes

{recipes}

Use the segmented control for views, radio group for one answer and checkboxes for independent choices. Use a switch for immediate settings. Use a comparison table for capabilities and a data table for sortable records. Prefer a status badge for a stable attribute, agent status for live activity and progress only for measured work.

### Lists, tables and dates

Use native checkboxes inside clickable labels. Pair a {v('component.checklist.size')} checkbox with a {v('component.checklist.target')} row. Keep keyboard focus visible. Use pale cyan {code(v('table.header'))} on table headers, {code(v('table.line'))} for dividers and {code(v('table.row-hover'))} for row hover. Keep the cells white at rest.

The date reel uses five visible rows per column and a single glass selection band. Support tapping, dragging, scrolling and arrow keys. Snap over {v('component.date-reel.snap')} and remove momentum when reduced motion is requested. Clamp the day to the selected month and year.

### Preferred scales

Use 8, 12, 16, 24 and 32 px corners for details through hero panels and a pill for actions. Use 16px inline icons, 18px field and pagination icons, 20px control icons and 24px or 32px display icons. Feature tiles use a 26px glyph inside 56px. Text actions use 36px for compact layouts, 44px by default and 52px for large actions. Preserve 40px navigation and close controls and the 48px voice play control. Use {v('motion.duration')} for controls, {v('motion.feedback')} for feedback, 300 ms for exits and 380 ms for expansion. Preserve component-level exceptions.

### Surface and implementation rules

Start from the named component and its semantic tokens. Component-specific roles take precedence over general scales. Follow the supplied interaction examples for states. Preserve stable IDs when a display name changes.

| Surface | HTML implementation | Use |
| --- | --- | --- |
| Solid | `AgentyUI.mount(root, 'service-card')` | Default for every new component and page. White cards on a neutral background. |
| Glass | `AgentyUI.mount(root, 'service-card', {{surface:'glass'}})` | One layer over artwork. Inputs, reading panels, switches and tables remain solid. |
| Inverse | `AgentyUI.mount(root, 'service-card', {{surface:'inverse'}})` | Midnight backdrop with light content panels. Use inverse actions directly on Midnight. |

Use `AgentyUI.setSurface(root, 'solid')` to switch without losing input values. For new pages, start with a header, one outcome and primary action, a working example, supporting evidence and a closing action. Keep the same button width through loading. Use a spinner over the original label and block repeat actions. Verify both languages, phone and desktop, focus, reduced motion and a standalone mount before delivery.

### Halo signature pattern

Use the [Halo studio]({live}#halo) or its [standalone HTML]({live}exports/Agenty-Halo.html) for covers, campaigns and editorial backgrounds. Azure is the Halo edition stored under the legacy ID `halo-signal` and `background.halo.signal.*` tokens. Signal by itself means the wave family. Halo follows the two central curves of the standalone Agenty ribbon icon. Retain the fine printed diamonds and the stronger blue mesh. Keep blur at zero. Never build the pattern from the wordmark or substitute it for the official logo.

Choose Midnight or Azure for dark compositions, Ice or Sand for light layouts, Prism or Rose for accents. Use the open area for short copy. Keep the original logo separate, check contrast at the final crop and put dense text on a solid surface. Export the 3200 × 1600 PNG without copy. In the UI kit, open `exports/Agenty-Halo.html` offline.

### Wave backgrounds and glass orbs

Keep the grain and soft wave edges consistent across colorways. Use warm tones for artwork. Place dense text on a solid panel. Signal is the blue anchor. Prism uses cobalt, gold and coral. Amber descends, Coral rises, Rose arches through the center and Sand forms layered waves. Keep the orb tone and scene coordinated. Use the matching still image when motion is reduced or WebGL is unavailable.

{tones}

### Receptionist page example

Lead with a short headline and a single sentence above the video. Follow with voice comparison, a call example, three capability cards, channel examples and a final invitation. The announcement links to voice examples. Use “Watch demo” for the full video and “Hear the call” for the conversation.

| Section | Artwork | Interaction |
| --- | --- | --- |
| Voice player | Rose at {float(v('semantic.rose-opacity')):.0%} | Keep the background and control positions fixed. Use one heading color. |
| Call example | Signal | Pair a short explanation with a playback CTA. |
| Capabilities | Sand at {float(v('semantic.sand-opacity')):.0%} | Show one example per card. |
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

{foundation_guide}

### Agent identity and activity

The foundation lab shows suggested tones for unassigned agents. A selected agent keeps its own orb across all eight states. Use the label, icon and measured voice level for activity. Mount `agent-status` with foundations.js loaded and call `root.firstElementChild.setActivity('listening')` only after permission. Replace the sample state button with real events.

## Component catalog

Each entry lists the reusable ID, preview states, related groups and component-specific tokens. Shared token definitions follow the catalog.
"""
    parts=[guide.strip()]
    seen=[]
    for ident,c in components.items():
        keys=c['tokens']
        seen.extend(keys)
        details=c['usage'].replace(';','.')
        if ident=='plan-cards':
            details+=' Separate list rows with spacing and omit dashed dividers.'
        if ident=='feature-cards':
            details+=' Keep icons centered and columns equal in height.'
        if ident=='comparison-table':
            details+=' Pair each checkmark with an accessible availability label.'
        parts.append(f"### {c['index']+1:02d} / {c['name']} · {code(ident)}\n\n[Live example]({live}{c['preview']}) · {code(c['mount'])}\n\n{details}\n\n{c['spec']}\n\n**States** · {' · '.join(c['states'])}\n\n**Shared groups** · {', '.join(map(code,c['sharedGroups']))}\n\n"+tokens_table(keys))
    parts.append('## Shared state roles\n\n'+table(['Interaction','Tokens'],[[key.title(),', '.join(map(code,vals))] for key,vals in data['stateRoles'].items()]))
    groups=defaultdict(list)
    for k in tokens:
        if not k.startswith('component.'):
            groups[k.split('.')[0]].append(k)
    parts.append('## Shared token reference\n\nRead the resolved column for the exact CSS value. A dash in the final column means the token defines its value directly.')
    labels={'semantic':'Semantic roles','type':'Typography','deck':'Card groups','orb':'Glass orb palettes','container':'Container queries','breakpoint':'Responsive breakpoints','font':'Font families','font-size':'Type sizes','space':'Spacing','size':'Dimensions','leading':'Line heights','tracking':'Letter spacing'}
    for group in ['semantic','border','surface','field','deck','table','layout','breakpoint','container','type','font','font-size','weight','leading','tracking','color','gradient','background','orb','logo','icon','motion','shadow','space','radius','size']:
        if group in groups:
            keys=groups.pop(group)
            seen.extend(keys)
            parts.append('### '+labels.get(group,title(group))+'\n\n'+tokens_table(keys))
    assert not groups and len(seen)==len(set(seen))==len(tokens)
    parts.append('## Approved signature\n\nDark artwork for a light surface. Scale the complete SVG proportionally.\n\n```svg\n'+read('assets/logo/agenty-brand-lockup-dark.svg').strip()+'\n```')
    return '\n\n'.join(parts)+'\n'


# Keep the actual kit in the page once. The browser reads original media directly
# from byte ranges within the ZIP, so the offline downloads need no network or codec.
def pack(md):
    mime={'jpg':'image/jpeg','svg':'image/svg+xml','png':'image/png','woff2':'font/woff2',
          'ttf':'font/ttf','wav':'audio/wav','md':'text/markdown;charset=utf-8',
          'json':'application/json','css':'text/css','txt':'text/plain'}
    files={t['resolved'][5:-2] for t in tokens.values() if t['type']=='asset'}
    files.update('assets/orbs/'+tone.lower()+'.png' for tone in components['glass-orb']['states'])
    files.update(p.as_posix() for p in Path('assets/fonts').iterdir() if p.is_file() and not p.name.startswith('.'))
    files.update(['release.json','release.js','arabic.js','studio.js','halo-paint.js','regression.cjs'])
    files.update(['pearl/edition.html','pearl/edition.cjs','exports/Agenty-Halo.html'])
    mime['html']='text/html;charset=utf-8'
    files.update(['assets/voice.wav','assets/LUCIDE-LICENSE.txt'])
    # Only ship the kit sources. Exclude the generated offline HTML on rebuild.
    files.update([md_name,'export.py','AI-GUIDE.md','README.md','index.html','build.mjs',
        'brand-tokens.css','brand-tokens.json','design-system.json','tokens.json','token-index.js',
        'components.js','states.js','foundations.js','system.js','inspector.js','interactions.js','glass.js',
        'lucide-catalog.js','fonts.css','interactions.css','system.css'])
    files.update(['liquid.ts','build-liquid.sh','components/liquid-glass/engine.ts','components/liquid-glass/LICENSE'])
    content=BytesIO()
    offsets={}
    with ZipFile(content,'w') as archive:
        for name in sorted(files):
            payload=md.encode() if name==md_name else Path(name).read_bytes()
            ext=name.rsplit('.',1)[-1]
            # Only directly accessed assets and downloads need an uncompressed range.
            direct=ext in mime and name not in ('system.css','index.html','pearl/edition.html')
            # Stable dates keep a rebuild of the same sources byte-identical.
            archive.writestr(ZipInfo(name),payload,compress_type=ZIP_STORED if direct else ZIP_DEFLATED)
            if direct:
                entry=archive.getinfo(name)
                offset=entry.header_offset+len(entry.FileHeader())
                assert content.getbuffer()[offset:offset+len(payload)]==payload
                offsets[name]=[offset,len(payload),mime[ext]]
    # Standard MIME wrapping keeps the embedded archive off a single 24 MB line.
    # Both browser decoders below accept whitespace without changing the ZIP.
    return content.getvalue(),offsets

def local_attrs(markup,files):
    # Avoid any early file requests by the browser's preload scanner.
    def convert(m):
        attr,path=m.groups()
        if path in files or path=='Agenty-UI.zip':
            return 'data-local-'+attr+'="'+path+'"'
        return m[0]
    return re.sub(r'\b(src|href)="([^"]+)"',convert,markup)

def change(source,old,new):
    if old not in source:
        raise ValueError('The original showcase has changed. Check '+old[:80])
    return source.replace(old,new)

def inline_js(file,files):
    js=read(file)
    if file=='glass.js':
        js=change(js,'tone=>scenes[tone]||scenes.signal','tone=>localKit.file(scenes[tone]||scenes.signal)')
        js=change(js,"url='assets/orbs/'+this.tone+'.png?v=5'","url=localKit.file('assets/orbs/'+this.tone+'.png')")
    if file=='components.js':
        js=local_attrs(js,files)
        js=change(js,'components[index][3](root.firstChild)','components[index][3](root.firstChild)\n localKit.bind(root)')
        js=change(js,"link.href='assets/orbs/'+tone+'.png'","link.href=localKit.file('assets/orbs/'+tone+'.png')")
        js=js.replace("${icon('download')}",'').replace("PNG '+icon('download')+'",'PNG')
    if file=='states.js':
        js=change(js,".src='assets/logo/agenty-brand-lockup-light.svg'",".src=localKit.file('assets/logo/agenty-brand-lockup-light.svg')")
    if file=='system.js':
        js=change(js,"window.AgentyUI.siteFooter($('#footer'))","window.AgentyUI.siteFooter($('#footer'))\nlocalKit.bind($('#footer'))")
        js=change(js,'?v=waves2','')
        js=change(js,'download aria-label="Download ${variant}','download="agenty-${key}-${variant}.svg" aria-label="Download ${variant}')
        js=js.replace("${label} ${icon('download')}","${label}")
        js=js.replace("${icon('download')} SVG","SVG")
    if file=='inspector.js':
        js=change(js,'const resolved=value(path)','const resolved=localKit.label(value(path))')
    assert '</script' not in js.lower()
    return '<script>\n'+js+'\n</script>\n'

def standalone(archive,files):
    encoded=base64.encodebytes(archive).decode('ascii')
    base=read('index.html')
    styles=re.findall(r'<link rel="stylesheet" href="([^"]+)">',base)
    scripts=re.findall(r'<script defer src="([^"]+)"></script>',base)
    styles=[path.split('?')[0] for path in styles]
    scripts=[path.split('?')[0] for path in scripts]
    assert len(styles)==3 and len(scripts)>=6
    css='\n'.join(map(read,styles))
    body=base[base.index('<body'):base.rindex('</body>')]
    body=change(body,'<a href="https://lucide.dev/icons/" target="_blank" rel="noopener">Lucide 1.96.0</a>','<span>Lucide 1.96.0</span>')
    body=change(body,'<a class="btn secondary" href="https://aisubs2000-cyber.github.io/agenty-website/services/receptionist.html" target="_blank" rel="noopener">View Receptionist AI</a>','')
    body=change(body,'<i data-icon="download"></i>','')
    body=re.sub(r'<a [^>]*id="get-offline"[^>]*>[^<]*</a>', '', body)
    body=local_attrs(body,files)
    assert not re.search(r'\s(?:src|href)="(?!#|data:)',body)
    icon=base64.b64encode(Path('assets/logo/agenty-symbol-dark.svg').read_bytes()).decode()
    head=f"""<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src blob: data:; font-src blob: data:; frame-src 'self'; media-src blob:; base-uri 'none'; form-action 'none'">
<title>Agenty Design System</title>
<link rel="icon" href="data:image/svg+xml;base64,{icon}">
<style>body{{visibility:hidden}}</style>
<noscript><style>body{{visibility:visible;font-family:sans-serif}}aside,main,footer{{display:none}}</style></noscript>
</head>
"""
    bootstrap=r"""
<noscript>Open this file in a browser with JavaScript enabled for the interactive Agenty design system.</noscript>
<script id="kit-data" type="application/octet-stream">__PAYLOAD__</script>
<script>
const localKit=(()=>{
  const source=document.getElementById('kit-data')
  const bytes=Uint8Array.fromBase64
    ? Uint8Array.fromBase64(source.textContent)
    : Uint8Array.from(atob(source.textContent),c=>c.charCodeAt(0))
  source.remove()
  const kit=new Blob([bytes],{type:'application/zip'})
  const urls=new Map([['Agenty-UI.zip',URL.createObjectURL(kit)]])
  const names=new Map()
  const entries=__OFFSETS__
  for(const [name,[start,size,type]] of Object.entries(entries)){
    const url=URL.createObjectURL(kit.slice(start,start+size,type))
    urls.set(name,url)
    names.set(url,name)
  }
  function file(path){
    if(!urls.has(path))throw new Error('Missing kit item '+path)
    return urls.get(path)
  }
  function bind(root){
    for(const item of root.querySelectorAll('[data-local-src]')){
      if(item.id==='halo-preview'){
        const [start,size]=entries['exports/Agenty-Halo.html']
        item.loading='eager'
        item.srcdoc=new TextDecoder().decode(bytes.subarray(start,start+size))
      }else item.src=file(item.dataset.localSrc)
    }
    for(const item of root.querySelectorAll('[data-local-href]')){
      const name=item.dataset.localHref
      item.href=file(name)
      item.download=name.split('/').pop()
    }
  }
  function label(value){
    return value.replace(/blob:[^"')\s]+/g,key=>names.get(key)||key)
  }
  const style=document.createElement('style')
  style.textContent=__CSS__.replace(/url\(["']?(assets\/[^)"']+)["']?\)/g,
    (_,name)=>'url("'+file(name)+'")')
  document.head.append(style)
  bind(document)
  return {file,bind,label}
})()
</script>
"""
    bootstrap=bootstrap.replace('__CSS__',json.dumps(css)).replace('__OFFSETS__',json.dumps(files)).replace('__PAYLOAD__',encoded)
    sources=''.join(inline_js(s,files) for s in scripts)
    return head+body+bootstrap+sources+"""<script>
document.body.style.visibility='visible'
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
</script>
</body></html>
"""

def publish(dest,archive):
    # Use exactly the files shipped in the kit for the network-backed showcase.
    # Keep the self-contained HTML available at its original stable URL.
    dest.mkdir(exist_ok=True,parents=True)
    with ZipFile(BytesIO(archive)) as kit:
        assert kit.testzip() is None
        for name in kit.namelist():
            target=dest/name
            if not target.resolve().is_relative_to(dest.resolve()):
                raise ValueError(name)
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(kit.read(name))
    (dest/kit_name).write_bytes(archive)
    (dest/html_name).write_bytes((out/html_name).read_bytes())
    check(dest/'index.html')

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--site-dir',type=Path,help='Write the live showcase and downloads to this directory')
    args=parser.parse_args()
    md=markdown()
    archive,files=pack(md)
    Path(kit_name).write_bytes(archive)
    page=standalone(archive,files)
    Path(md_name).write_text(md,encoding='utf-8')
    (out/md_name).write_text(md,encoding='utf-8')
    (out/html_name).write_text(page,encoding='utf-8')
    check(out/html_name)
    if args.site_dir:
        publish(args.site_dir,archive)
    for path in (out/md_name,out/html_name):
        print(path,path.stat().st_size,'bytes')
