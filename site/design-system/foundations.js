// Shared by the live playground, the JSON manifest and the Markdown exporter.
window.AgentyFoundations=[
 {id:'materials',tab:'Glass',title:'Glass materials',use:'When asked to “use glass”, apply Agenty Liquid Glass. Start with one Frosted layer over artwork for floating controls or a compact preview. Keep text, inputs, switches, tables and reading panels opaque.',avoid:'Avoid stacking glass layers or lowering the opacity of the text itself.',options:[
 ['Clear','Floating navigation over quiet, light artwork.','surface.glass-clear','surface.liquid-filter','surface.liquid-rim'],
 ['Frosted','Floating controls over artwork. Keep everyday cards and form fields solid white.','surface.liquid-frost','surface.liquid-filter','surface.liquid-elevation'],
 ['Tinted','A selected item or an active group of controls.','surface.glass-tinted','surface.liquid-filter','semantic.primary'],
 ['Midnight','High-contrast controls on a dark hero. Use white labels.','surface.glass-midnight','semantic.on-primary','surface.liquid-filter'],
 ['Solid','Dense text, detailed tables and accessibility fallback.','semantic.surface','semantic.text','semantic.border']]},
 {id:'depth',tab:'Depth',title:'Elevation and depth',use:'Use elevation to show which layer is interactive and what sits above the page.',avoid:'Avoid heavy shadows on every tile. Use a border when elements share a plane.',options:[
 ['0 · Flat','In-flow content, table rows and static panels.','shadow.level-0'],
 ['1 · Control','Buttons, selected tabs and small controls.','shadow.level-1'],
 ['2 · Card','A grouped feature or a voice preview.','shadow.level-2'],
 ['3 · Floating','Menus and popovers over a card.','shadow.level-3'],
 ['4 · Dialog','A modal above the page. Pair it with a backdrop and focus management.','shadow.level-4','semantic.backdrop']]},
 {id:'grid',tab:'Grid',title:'Grid and layout',use:'Center the content frame. Align headings and controls to the same grid. Stack page sections at the page stack breakpoint.',avoid:'Avoid shrinking the desktop layout onto a phone. Reflow content in reading order.',options:[
 ['Desktop','Above the tablet breakpoint, use 12 columns. A 7 + 5 split pairs a headline with a product preview.','layout.columns-desktop','layout.content','layout.gap','layout.gutter','breakpoint.tablet'],
 ['Tablet','Between phone and desktop, use 8 columns. Stack the split at the page stack breakpoint.','layout.columns-tablet','layout.page-stack','layout.gap','layout.gutter'],
 ['Phone','At or below the mobile breakpoint, use 4 columns. Give both panels a full row.','layout.columns-phone','breakpoint.mobile','layout.gap','layout.gutter']]},
 {id:'feedback',tab:'Semantic colors',title:'Semantic colors',use:'Pair the text color with its matching surface, a status icon and a clear message.',avoid:'Avoid relying on color alone. Reserve error red for problems that need attention.',options:[
 ['Success','Your changes were saved.','semantic.success','semantic.success-fill'],
 ['Warning','Review the time before confirming.','semantic.warning','semantic.warning-fill'],
 ['Error','Enter a valid email address.','semantic.error','semantic.error-fill'],
 ['Information','Times are shown in Doha time.','semantic.info','semantic.info-fill'],
 ['Neutral','No updates yet.','semantic.neutral','semantic.neutral-fill']]},
 {id:'motion',tab:'Motion',title:'Motion and interaction',use:'Match timing to the size of the change. Let users reverse an interaction before it finishes.',avoid:'Avoid delaying input or hiding information until an animation ends. With reduced motion, show the final state immediately.',options:[
 ['Control','A small shift for a hover or a selection.','motion.duration','motion.ease','motion.hover'],
 ['Enter','Introduce a card with a short fade and lift.','motion.appear','motion.enter-ease','motion.offset'],
 ['Expand','Open a panel to fit its content.','motion.expand','motion.disclosure-ease'],
 ['Collapse','Close a panel with a shorter return.','motion.collapse','motion.disclosure-ease'],
 ['Feedback','Fade in a result without moving its control.','motion.feedback','motion.ease']]},
 {id:'intelligence',tab:'AI states',title:'Agent activity states',
 signals:[
  {tone:'signal',glyph:'mic',level:0,amplitude:0},
  {tone:'signal',glyph:'mic',level:.38,amplitude:12},
  {tone:'prism',glyph:'messages-square',level:.12,amplitude:5},
  {tone:'prism',glyph:'audio-lines',level:.85,amplitude:22},
  {tone:'amber',glyph:'clock',level:.24,amplitude:8},
  {tone:'signal',glyph:'circle-check',level:0,amplitude:0},
  {tone:'sand',glyph:'headset',level:0,amplitude:0},
  {tone:'coral',glyph:'circle-x',level:0,amplitude:0}
 ],use:'Use these tones for unassigned agents. Preserve a selected agent’s orb and change the activity label and icon. Announce changes politely. Only show microphone activity with permission and use actual audio levels in production.',avoid:'Avoid implying that an agent is listening, a task succeeded or a person joined before it happens. These previews simulate activity.',options:[
 ['Idle','Ready when you are.','semantic.agent-idle','motion.agent-still'],
 ['Listening','Listening for your question.','semantic.agent-listening','motion.agent-listening'],
 ['Thinking','Working out the next step.','semantic.agent-thinking','motion.agent-thinking'],
 ['Speaking','Playing the response.','semantic.agent-speaking','motion.agent-speaking'],
 ['Processing','Checking available times.','semantic.agent-processing','motion.agent-processing'],
 ['Success','Your request is complete.','semantic.agent-success','motion.agent-still'],
 ['Handoff','Waiting for a team member.','semantic.agent-handoff','motion.agent-still'],
 ['Error','Connection lost. Please try again.','semantic.agent-error','motion.agent-still']]}
]
