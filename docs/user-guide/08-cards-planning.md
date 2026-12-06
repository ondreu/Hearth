# 8. Cards for planning: tasks, calendars, clocks and countdowns

This chapter documents the Hearth cards in the **Planning** category of the Add
card picker: **Tasks**, **Calendar**, **Mini calendar**, **Clock & greeting**
and **Countdown**. These are the largest and most configurable cards Hearth
has, and the Tasks card in particular repays reading in full.

Cards are added with **Arrange → Add card** in Hearth's Home view and configured
from each card's own gear button while arranging; see
[chapter 6](06-arranging-cards.md).

---

## The Tasks card

**What it shows:** your tasks, as a list, a drag-and-drop Kanban board or an
Eisenhower matrix — drawn by Hearth, whatever the source.

**Requires:** nothing for Markdown checkboxes. The TaskNotes, Kanban or Tasks
community plugins for those sources.

### Choosing a source

*Source* is the first decision, and it changes what the rest of the card offers.

| Source | What it reads |
| --- | --- |
| **Markdown checkboxes** | Ordinary `- [ ]` checkboxes anywhere in your vault. Works with no plugin at all |
| **TaskNotes plugin** | One-note-per-task vaults managed by the TaskNotes community plugin, read from frontmatter |
| **Kanban plugin** | A single board note from the Kanban community plugin, one column per heading |
| **Tasks plugin** | The [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) community plugin's tasks — its statuses (including custom ones) and task format — drawn by Hearth like every other source |

#### The Markdown checkboxes source

Reads checkboxes from your notes. Two options shape how they are read:

- *Dates & priorities* — read the dates, priority and repeat marks written
  inline on each checkbox, in the format the
  [obsidian-tasks](https://github.com/obsidian-tasks-group/obsidian-tasks)
  plugin uses, so they show as indicators, sort the list, and can be edited from
  the item's right-click menu. Off reads checkboxes as plain text.
- *Task states (board columns)* — the checkbox states shown as columns on a
  Kanban board, one per line as `[symbol] Label`, where the symbol is the
  character inside `- [ ]`. Add `(done)` to mark a state complete. Dragging a
  card to a column writes that column's symbol. Leave it empty for the default
  set of To do, In progress and Done.

Lines indented under a checkbox are its **description**, shown as muted
sub-bullets under the task exactly as a Kanban card's description is. The
description stops at the first nested checkbox: a sub-task is a task in its own
right and shows as one, rather than as a line of its parent's description.

A description is edited in the quick view and in *Edit details* — one sub-bullet
is written under the checkbox per line you type. Only those lines
are rewritten, and only when you actually change the description: a sub-task,
anything nested under it, and an untouched description keep exactly the shape
the note gave them.

#### The TaskNotes source

TaskNotes stores each task as its own note, with the task's metadata in
frontmatter. TaskNotes has no stable API for other plugins to query, so Hearth
reads that frontmatter directly — which means it has to be told the field names.

The field names live at **Settings → Hearth → Integrations → Tasks /
TaskNotes**: *Status field*, *Due date field*, *Priority field* and the
*"Done" status value*. The defaults are TaskNotes' own defaults (`status`,
`due`, `priority`, `done`). If you renamed a field inside TaskNotes, match it
here.

The setup wizard reads these from TaskNotes for you when it builds a Tasks card;
see [chapter 2](02-getting-started.md).

On the card itself, *Statuses counted as complete* lets one card treat extra
status values as complete — one per line. Leave it empty to use just the done
value from the vault-wide settings; add, for example, `canceled` to count
cancelled tasks as complete too. Complete tasks are hidden unless *Show
completed* is on, and struck through when shown.

#### The Kanban source

Reads a single Kanban-plugin board note, one column per heading.

- *Board note* — which board to read. Leave it empty to auto-detect the first
  note in scope carrying a `kanban-plugin` frontmatter key.
- *Dates & priorities* — as above, reading the obsidian-tasks-compatible marks
  written on each card.

**Kanban write-back:** when you drag a card between columns, Hearth writes the
change in Kanban's own format, so the note stays fully editable in the Kanban
plugin. Hearth is not a second, disagreeing owner of the board.

#### The Tasks plugin source

The card draws what the Tasks plugin says are tasks — any checkbox line whose
status symbol the plugin knows (its built-ins plus your custom statuses, read
live from the plugin), with the vault's task format (Emoji or Dataview inline
fields) parsed off each line — as Hearth's own rows, board and matrix, with
Hearth's chips, dots and colours. The card's filter, sort, *Show completed*
and *Max tasks shown* all apply over those tasks, and the custom-field system
works too: priority, dates, status, repeat and tags all flow through Hearth's
normal task rendering, so a field can be a chip, a dot, text, or colour the
whole task.

Ticking, editing and creating stay the plugin's, so the note is never
converted to another format: the list/board checkbox toggles through the
plugin's own toggle command (recurrence rolls and done dates stamp the way the
plugin does), clicking a task (or its right-click menu) opens the plugin's own
edit dialog and writes its returned line back verbatim, and the `+` button
opens the plugin's own create dialog, whose line is appended verbatim to the
destination note (*New tasks go to* — today's daily note, created when missing,
or one specific note).

The board and matrix group the plugin's tasks but stay read-only: dragging
between statuses, or dropping a task into a quadrant to change its priority,
would rewrite the line outside the plugin, so columns group without accepting
drops and quadrant moves are not offered — the controls that would be dead are
not drawn. If the Tasks plugin is not installed or disabled, the card says so
and offers a switch back to Markdown checkboxes.

### Description formatting

Every line of a description is stored as one sub-bullet under the task, so it
can carry what a bullet can and no more. Under the description field, *What
formatting works here?* opens the same list:

| Works | Doesn't work |
| --- | --- |
| `**bold**`, `*italic*`, `~~strikethrough~~`, `==highlight==`, `` `code` `` | Headings (`# …`) — shown as text starting with `#` |
| `[[Note]]` and `[text](https://…)` links — clickable on the card | Checkboxes (`- [ ] …`) — the line becomes a sub-task |
| `#tags` | Quotes, code blocks, tables, dividers |
| | Embeds and images (`![[…]]`) — shown as link text |
| | Indentation — every line sits at one level |

While you type, a line that falls in the right-hand column is flagged under the
field with its line number and what will happen to it, before anything is
saved. Blank lines are dropped. A card shows its description with the
formatting from the left-hand column applied.

### Notes from tasks

The quick view of a checkbox or Kanban task has a **Create note** button. It
makes a note named after the task and replaces the task's text with a link to
it — the checkbox, its state and its dates stay on the task's line, and the
task's description moves into the note as bullet points. The note opens once
it is made. The same thing is **Convert to note** in the task's right-click
menu.

Where the note goes and what it starts from are set under *Notes from tasks* in
the card's settings:

- *Folder* — where the note is created; a folder that doesn't exist yet is
  made. Empty uses Obsidian's default location for new notes.
- *Note template* — the note's starting content. A template written for
  [Templater](https://github.com/SilentVoid13/Templater) is run through
  Templater when it is installed; any other template has `{{title}}`,
  `{{date}}` and `{{time}}` (and `{{date:FORMAT}}`) filled in.
- *Scrape metadata to frontmatter* — move the task's dates, priority and repeat
  into the note's frontmatter instead of keeping them on the task's line.

Edits not yet saved in the quick view have to be saved first; **Create note**
says so rather than losing them. A task that is already a link to a note, and
a TaskNotes task, are notes already and don't get the button.

### Layout: list, board or matrix

*Layout* is **List**, **Kanban board** or **Eisenhower matrix**.

On a board:

- Drag cards between columns.
- Drag column headers to reorder columns.
- Use a column's eye icon to hide it.
- Use a column's check icon to make it auto-complete cards dropped into it.
- Right-click a card to convert it into its own note (see *Notes from tasks*).

The card's settings summarise the current column state — which are hidden, which
auto-complete, whether a custom order is set — and offer *Show all* and *Reset
column order, visibility & done columns*.

Completed tasks always appear in the Done column on a board, regardless of the
*Show completed* setting.

#### The Eisenhower matrix

The matrix draws the card as a cross: *Urgent* and *Not urgent* across the top,
*Important* and *Not important* down the side, and a quadrant in each corner —
**Do**, **Schedule**, **Delegate** and **Eliminate**. A task sits in the
quadrant of its **priority**; the matrix keeps nothing of its own, so the list,
the board and other plugins see the same thing.

- Drag a task into another quadrant to give it that quadrant's priority. On a
  touch screen, use **Move to …** in the task's long-press menu.
- Tasks whose priority no quadrant holds — usually tasks with no priority —
  wait in the **Unsorted** strip under the cross. Dropping a task on the strip
  clears its priority.
- Ticking, opening and right-clicking a task work as in the list. The filter
  and sort apply too; *Max tasks shown* does not, since a quadrant would
  otherwise hide tasks without saying so.
- A task in the matrix doesn't show its priority: where it sits says it.
- Double-click a quadrant's name to rename it in place; clearing the name puts
  the built-in one back.

*Layout of the cross* in the card's settings sets where things go, with a
preview: *Urgency runs* across (columns, the classic matrix) or down (rows),
*Urgent side* left or right (top or bottom), and *Important side* top or bottom
(left or right). *Axis names* renames Urgent, Not urgent, Important, Not
important and the Unsorted strip.

Which priorities each quadrant holds is set under *Eisenhower matrix* in the
card's settings: each quadrant has a row of priority chips to toggle, and a
name of its own if you'd rather not use the built-in one. A priority belongs to
one quadrant at most — turning it on in one takes it off another. A task
dropped into a quadrant gets its **first** (highest) priority; the row says
which. *No priority* is a chip like the others, so tasks without one can live
in a quadrant instead of the strip. *Show unsorted tasks* hides the strip.

The defaults, for checkbox and Kanban tasks, are Highest → Do, High →
Schedule, Medium → Delegate, and Low and Lowest → Eliminate. For TaskNotes,
TaskNotes' own priorities are dealt out the same way, most important first;
with only three of them, Eliminate takes the tasks without a priority.

#### Urgency from deadlines

*Urgency comes from* switches the cross from priorities to deadlines. In that
mode a task's urgency is read from its **due date** (or its **scheduled** date
when it has no due date): it is urgent when that date is today, already past,
or at most *Urgent within (days)* away — three days by default. A task with
neither date is never urgent.

Importance still comes from the task's priority, but priorities are split into
two groups instead of four quadrants: *Important* and *Not important*, each with
its own row of chips. The defaults follow the priorities already assigned to the
cross's top and bottom rows, so a card set up in priority mode keeps that
arrangement. A priority in neither group — or a task without one, when *No
priority* is in no group — waits in the Unsorted strip.

Dragging is off in this mode: a quadrant is a fact about the task's date and
priority, and a drop cannot express a date without inventing one. Click a task
to change its deadline or priority. Quadrant names, colours, axis names and the
layout of the cross work as before.

New Tasks cards start in this mode. Cards created before it keep the
priority-driven matrix until their own *Urgency comes from* is changed, so an
existing board does not rearrange itself.

The matrix needs a priority to read: for the checkbox and Kanban sources,
*Dates & priorities* has to be on.

In terminal mode the matrix is drawn as text: the axis names over two columns,
each row of the cross under its own axis name, and the Unsorted tasks below.
The arrows move between tasks and columns, Shift+arrows move a task into the
neighbouring quadrant (Shift+down from the bottom row: to Unsorted), and `m`
switches between the matrix and the list.

### Dates, priorities and recurrence

With *Dates & priorities* on, Hearth understands the full obsidian-tasks mark
set: the priority marks 🔺 ⏫ 🔼 🔽 ⏬, the recurrence mark 🔁, and the date
marks 🛫 (start), ⏳ (scheduled), 📅 (due) and ✅ (done).

It renders relative labels ("Today", "Next Friday") rather than raw dates,
accepts natural-language input when you edit a date (`📅 in 3 days`), and
handles per-occurrence completion for recurring tasks — completing one
occurrence of a repeating task leaves the series intact.

### Tags

With *Dates & priorities* on, the task editor — the quick view, the right-click
**Edit details**, and the Kanban **+ Add card** form — carries a **Tags** field.
Type them space- or comma-separated, with or without the `#`: `#work
home/errands`.

Tags are written as plain `#tag` text in the task's own line, so they stay
readable in the note and to every other plugin. A tag the line already carries
keeps its place in the sentence; only the ones you removed are cut and only the
new ones are appended. For a Kanban card that is a link to a note, the tags are
that note's frontmatter `tags` instead, since that is where the card's other
metadata lives too.

Like the date and priority marks, a tag is *scraped* out of the title: the task
reads as "Buy milk", not "Buy milk #shopping", and its tags show as their own
small chips beside the date chips. With *Dates & priorities* off nothing is
scraped, so tags stay part of the text exactly as you typed them — and are still
offered in the filter.

TaskNotes tasks are created and edited in TaskNotes itself, so Hearth reads
their tags but doesn't write them.

### Sorting and filtering

Sorting is either a **smart chain** — due date, then scheduled date, then
priority, then created date — or a custom multi-rule sort you define. Sorting is
set per list and per Kanban column.

The single-key sorts and the custom rules can order by each date field on its
own — **due**, **scheduled** and **start** — and only the ones your tasks
actually carry are offered. A date sort compares only that date: a task with a
deadline comes before one that has only a scheduled date, and a scheduled date
no longer stands in for a missing due date. With the **Obsidian Tasks** source,
a task with no priority signifier counts as **Normal** and sorts between Medium
and Low, the way the plugin orders it; the other sources keep unprioritised
tasks last. Nothing is drawn in the priority column for a missing signifier — it
stays an absence, not a badge.

**The Filter button** appears at the card's top-right on hover — in the list
layout and on the Kanban board alike — and stays visible while a filter is set.
It opens a dialog with quick presets (Overdue, Today, This week, High priority,
No date) and these criteria, all combined with AND:

| Criterion | Meaning |
| --- | --- |
| *Date* | Matches a task's due date or its scheduled date |
| *Priority* | High / Medium / Low / None — pick any number |
| *Status* | The task's status (TaskNotes) or board column (Kanban) |
| *Contexts*, *Projects* | TaskNotes only, read from the task's frontmatter |
| *Tags* | Any tag Hearth found on the card's tasks |
| *Text contains* | A substring of the task's text |

Picking several values in one row matches a task carrying **any** of them.
Tags, contexts, projects and statuses are auto-detected from the tasks the card
loaded, so you only ever see chips your own tasks actually use — TaskNotes tasks
contribute the task note's own tags, and checkbox and Kanban tasks the hashtags
written in the task line. On a Kanban board the filter thins the columns out
rather than removing them, so an emptied column is still there to drag a card
into.

Other filters on the card:

| Setting | Meaning |
| --- | --- |
| *Show completed* | Include finished tasks |
| *Max tasks shown* | A ceiling. Tasks are sorted by due date (overdue and soonest first), then by file |
| *Scope* | *Whole vault*, *Only these folders*, or *Everywhere except these folders* |
| *Folders* | One folder path per line, used by the two scoped modes |

### Tab rows

Optional rows of tabs above the tasks, in the list layout and on the board —
the fastest way to slice a long list without opening the filter dialog. Add them
under **Tab rows** in the card's settings. Each row
is built from one thing the card's tasks already carry: **tags**, **projects**,
**contexts**, **priority** or **status**. (Projects and contexts only exist on
TaskNotes cards, so those two rows are offered there and nowhere else.)

A row shows either one tab per value the tasks carry — *Every value found* — or
exactly the values you list, *Only the values I list*, comma-separated and in
your order. It can add a last **Other** tab holding the tasks none of its tabs
match, and its **All** tab (the one that undoes the row's choice) can be turned
off. A tag may be written with or without the `#`.

Rows **cascade**: a row's tabs are made of what the rows above it left, so a
project row followed by a priority row offers the priorities *inside* the chosen
project. A value the rows above already fixed is not offered again, and a row
with nothing left to choose between is not drawn at all.

Counts on a tab are what the card would show if you picked it, given the rows
above — picking a tab lower down never changes the numbers above it. A **Done**
status tab counts and shows the completed tasks the card otherwise hides; every
other tab keeps following *Show completed*.

Picking a tab is view state: the card re-filters the tasks it already loaded, so
nothing is read from the vault again and nothing is written to `data.json`. The
choice lasts until Obsidian reloads.

Each row can carry a caption of its own (the facet's icon always shows, the
caption collapses to the icon on a narrow card), and a card holds up to four
rows. Rows apply to the list and the board; the **matrix** keeps its own
priorities and ignores them. In terminal mode the rows are drawn as text above
the list or board — click a tab, or press `t` to pick a row's tab from a menu.

### Custom task fields

This is opt-in and off by default. Until you turn it on, tasks keep their usual
fixed look.

*Customize task fields* replaces the fixed metadata a task shows with fields you
define yourself. Turning it on starts from a blank slate: tasks then show only
the fields you add. For TaskNotes cards the fields are defined vault-wide at
**Settings → Hearth → Integrations → Tasks / TaskNotes → Fields shown on a
task**, and a single card can define its own instead from that card's settings.
Cards on the other sources always define their own fields on the card —
starting from what the card has always shown — and never follow the
vault-wide TaskNotes list. On a Tasks-plugin card that default starts with the
plugin's status, which the checkbox alone could never say.

A field has:

- a **name** — what it is called; optionally shown on the task as a prefix
  ("Priority: Urgent"),
- a **display style** — how its values are drawn,
- one or more **keys** — where it reads from,
- optional **value mappings** — a nicer label and a colour per value.

The six display styles are:

| Style | Effect |
| --- | --- |
| *Chip* | A small pill on the task |
| *Colored dot* | A coloured dot |
| *Colored dot with label* | The form the built-in priority uses; offered to fields that read a priority |
| *Plain text* | The value, as text |
| *Tint the whole task* | Shows nothing on the task; colours the task's background |
| *Glow around the task* | Shows nothing on the task; puts a coloured ring around it |

The last two are **ambient**: a task has one background and one ring, so only
one field can use each. If a second field asks for one, Hearth says which field
already holds it and that this one will colour nothing. Both ambient styles have
a *Strength* control for how strongly the colour is laid on; only a value that
has a colour mapped affects the task at all.

**Keys.** A field can read several keys at once, so one field can gather several
pieces of metadata under one name. The pickers offer two groups: *Values Hearth
parses itself* — status (TaskNotes cards only), board column (Kanban cards
only), priority, start date, scheduled date, due date, done date,
description, the note the task lives in, its tags and its recurrence, plus —
on checkbox and Tasks-plugin cards — the task id, what it depends on, what
happens on completion, and the created and cancelled dates — and *Properties
found in your notes*, which is anything in your frontmatter. On Tasks-plugin
cards these values are display-only: Hearth never rewrites the plugin's lines,
so no chip opens a value picker there.

**Value mappings.** For a key with discrete values you can map each value to a
nicer label and a colour, chosen from the theme's eight named colours (red,
orange, yellow, green, cyan, blue, purple, pink) or a custom colour. Hearth
offers the values that key actually takes elsewhere in your vault, so you are
picking from real data. Values you do not map still show, as themselves.

**Dates.** A property can be marked *Treat as a date*, which shows it as a
relative date ("Tomorrow"), colours it by whether it falls before today, today,
or after today, and edits it with a calendar. A date has no fixed values to map,
so it is coloured by where it falls rather than by a value table.

A description key is always drawn as its own block of sub-bullets.

**When empty.** Every key has a *When empty* row: a label (and colour) shown
when the task has no value for that key. It only ever draws when the whole
field drew nothing — a mapped value always wins. Hidden, tint and glow fields
never draw it.

Two recipes that use the new pieces:

- *Which note is this task in?* Add a field with a single key reading the
  *Note* value. Each task gets a chip naming the file it lives in (for a
  task note, the task file itself; for a checkbox or Tasks-plugin line, the
  note holding the line). Clicking the chip opens that note.
- *A Normal chip for unmarked priorities.* Add a *Priority* field reading the
  priority value, and set its key's *When empty* label to `Normal`. Tasks with
  a priority show it as usual; tasks without one get a Normal chip instead of
  nothing. (On Tasks-plugin cards the plugin already treats an unmarked task
  as Normal; this makes the card say so.)

### Quick view

*Quick view on click* (on by default) makes clicking a task open a compact
popover — its metadata and description, editable in place, with buttons to open
the full note or delete the task — instead of jumping into the note. Turning it
off opens the note on click. Kanban cards and Markdown checkboxes both edit
their description there; a TaskNotes task keeps its in its own note, so it is
shown as it stands.

### Converting a card into a note

Right-clicking a task and choosing **Convert to note** turns an inline checkbox
into its own note, leaving a link on the board. Two settings shape this:

- *Convert-to-note template* — seed the new note from a template. Supports
  `{{title}}`, `{{date}}` and `{{time}}`. Leave empty for a blank note.
- *Scrape metadata to frontmatter* — move the card's dates, priority and repeat
  marks into the new note's YAML frontmatter instead of leaving the emoji
  markers on the board link.

*New tasks as notes* applies the same treatment up front: each new card is
created as its own note straight away rather than as an inline checkbox.

### Empty states

- *Enable the TaskNotes plugin, or switch source to checkboxes*
- *No open tasks*
- *No tasks match the filter or tabs*
- *No Kanban board found — pick a board note in card settings, or create one
  with the Kanban plugin*

---

## The Calendar card

**What it shows:** month, week, day and list views over the same set of event
sources, with a scrolling time grid, overlapping-event columns and an all-day
band.

**Requires:** nothing, but it is only useful with at least one source — the core
Daily notes plugin, or a subscribed calendar feed, or TaskNotes.

### Views and toolbar

| Setting | Meaning |
| --- | --- |
| *Opens in* | The view the card shows when the board is opened. You can switch views on the card itself at any time |
| *Views offered* | Which of the four views the card's switcher lists. Leaving all four on keeps every one a click away; offering a single view hides the switcher entirely |
| *Toolbar* | Show the navigation row — back, today, forward, the period being shown, and the view switcher. Turning it off pins the card to the current period |

### Daily notes

*Daily notes* marks days that already have a daily note, and opens (or offers to
create) that note when a day is clicked. Turning it off makes the card purely an
event calendar.

### The week

| Setting | Meaning |
| --- | --- |
| *Week starts on* | Which day the month and week grids start from. Defaults to following Obsidian's language, and tells you which day that currently is |
| *Hide weekends* | Leave Saturday and Sunday out of the month and week grids |
| *Week numbers* | Show a week-number column down the left edge |
| *Clock* | How event times are written: follow Obsidian's language, 12-hour (9:00 AM), or 24-hour (09:00) |

### Month view

- *Events shown as* — **Named chips**, which read at a glance on a card with
  room, or **Dots**, which suit a small card the way the Mini calendar draws
  them.
- *Events per day* — how many events a day cell lists before the rest collapse
  into a "+N more" link. 0 lists every one and lets the cell scroll.

### Week and day views

The time grid draws the whole day by default and opens scrolled to the first
event, so nothing can sit outside the visible hours.

| Setting | Meaning |
| --- | --- |
| *Hours drawn* | The first and last hour of the grid. Anything outside them moves to the all-day band above rather than disappearing |
| *Hour height* | How tall one hour is, in pixels. Taller shows more detail; shorter fits more of the day |
| *Current time line* | Draw a line across today's column at the current time |

### List view

*Days listed* sets how far ahead the list reaches, starting from the day it is
showing.

---

## The Mini calendar card

**What it shows:** a compact month grid or an agenda, with dots for days that
have notes, ISO week numbers, and an optional edit heatmap.

**Requires:** Obsidian's core **Daily notes** plugin for the daily-note
features. Calendar subscriptions and TaskNotes are optional extras.

Mini calendar and Calendar overlap, but they are different cards with different
option sets. Mini calendar is the one that carries external calendar
subscriptions and the event-note builder.

### Layout

| Setting | Meaning |
| --- | --- |
| *Layout* | **Month grid** or **Agenda** |
| *Days ahead* | Agenda only: how many days the agenda lists, starting from today |
| *Week numbers* | Show an ISO week-number column down the left edge |
| *Heatmap* | Tint each day by note activity that day |

### External calendar subscriptions

*External calendars* subscribes the card to ICS/iCal feeds — Google, iCloud,
Fastmail, Nextcloud and anything else that publishes one. Events appear as
coloured dots on the grid and are listed in the agenda view.

Each subscription has a name, a URL (`https://` or `webcal://`), and a
show/hide toggle. *Refresh every* sets how often feeds are re-fetched, in
minutes; 0 fetches only when the card opens.

Feeds are network requests, so they are silenced by *Disable external calls*;
see [chapter 17](17-privacy-and-network.md).

### TaskNotes as a source

If the TaskNotes community plugin is enabled, the Mini calendar can draw
TaskNotes items. The card mirrors what TaskNotes' own calendar shows, using
TaskNotes' own field names, statuses and colours.

| Setting | Meaning |
| --- | --- |
| *Use TaskNotes* | Draw TaskNotes items on this calendar |
| *Scheduled tasks* | Tasks on their scheduled date, sized by their time estimate |
| *Due dates* | Tasks on their due date |
| *Recurring tasks* | Unroll a recurring task into one entry per occurrence. Off shows only its next date |
| *Timeblocks* | Timeblocks written into your daily notes |
| *Show completed* | Keep finished tasks on the calendar, struck through |
| *Show archived* | Include tasks carrying TaskNotes' archive tag |
| *Complete from the calendar* | Offer a completion box on each task, writing back exactly what TaskNotes writes, per-occurrence for recurring tasks |
| *TaskNotes calendars* | Also show the calendars subscribed inside TaskNotes itself |

Each of these toggles reports what TaskNotes currently has set, and offers a
*Follow TaskNotes* reset.

Task colours come from *Colour by*: **TaskNotes status**, **TaskNotes
priority**, or **One fixed colour**. There are separate optional colours for
due-date entries and for timeblocks that carry no colour of their own.

### Operon tasks

If the Operon integration is connected, *Show Operon tasks* marks days that have
an Operon task due and lists those tasks in the agenda, in a colour you choose.
It reads through Operon's developer API, so Operon must have approved Hearth;
see [chapter 14](14-integrations.md). Tasks that are only scheduled, with no due
date, are not included.

### Entry details

*Entry details* chooses what each agenda entry shows beside its title. On a
narrow card the markers compete with the title itself, so these are worth
pruning.

| Chip | Shows |
| --- | --- |
| *Time* | The start time, or "All day" |
| *Calendar name* | Which calendar an entry came from. Only ever shown when there is more than one source |
| *Status* | A task's TaskNotes status, for example "In progress". Off by default |
| *Priority* | A task's TaskNotes priority, for example "High" |
| *Due marker* | The "Due" badge on a due-date entry |
| *Recurring marker* | The "Recurring" badge on a repeating task |
| *Timeblock marker* | The "Timeblock" badge on a timeblock |

### Creating a note from an event

The event popup can offer a **Create note** button, which turns a calendar event
into a note in your vault — or opens the note an event already has. What the
note looks like is a **note template**, configured under *Event notes*. It works
like an [Obsidian Web Clipper](https://obsidian.md/clipper) template: you write
the note as you want it to read, with `{{variables}}` where the event's values
go, and a preview under the settings shows the note it makes right now.

| Setting | Meaning |
| --- | --- |
| *Show "Create note"* | Offer the button in the event details popup |
| *Note name* | The new note's name, e.g. `{{date}} {{title}}` |
| *Folder* | Where new notes go. Variables work here too: `Meetings/{{calendar}}`. Empty means the vault root |
| *Properties* | One row per property: its name, a value template, and a type — Text, List, Number, Checkbox, Date or Date & time, as in Obsidian's property editor. A property that comes out empty is left out |
| *Note content* | The body of the note |
| *Template note* | Optional. Its text opens the body, with the same variables filled in |
| *Link property* | Remembers which event the note was made from (by its ID), so the same event opens its note instead of making another. Empty: always make a new note |

Out of the box a note gets the event's date (as a date property), time,
location and calendar, with the description as its body.

#### Variables and filters

Click a variable in the list under the settings to put it where the cursor is.
An event offers `{{title}}`, `{{date}}`, `{{start}}`, `{{end}}`,
`{{location}}`, `{{description}}`, `{{url}}`, `{{calendar}}` and `{{uid}}`;
every template also has `{{today}}` and `{{now}}`.

Filters shape a value; chain them after the variable with `|`:

| Filter | Does |
| --- | --- |
| `date:"D MMMM YYYY"` | Formats a date with [moment.js](https://momentjs.com/docs/#/displaying/format/) tokens |
| `lower`, `upper`, `title`, `capitalize`, `trim` | Change case, trim spaces |
| `truncate:80` | Cuts to a length, adding … |
| `replace:"a","b"` | Replaces every *a* with *b* |
| `default:"text"` | Used when the value is empty |
| `split:","`, `join:", "`, `first`, `last` | Turn text into a list and back, pick an item |
| `list`, `wikilink`, `link:"label"`, `blockquote` | Markdown: bullets, `[[links]]`, a link, a quote |
| `safe_name` | Drops characters a file name can't hold |

For example `{{start|date:"HH:mm"}}`, `{{title|lower|truncate:40}}`.
The older `{{start:HH:mm}}` form still works.

Cards set up before templates — with *Filename* and *Field routing* — are
converted to the template they amount to the first time their settings open,
and make the same notes as before.

---

## The Clock & greeting card

**What it shows:** the time, the date, and an optional greeting.

**Requires:** nothing.

### Options

| Setting | Meaning |
| --- | --- |
| *Style* | **Digital**, **Analog**, **Stacked** (hours over minutes), **Flip** (split tiles that turn over) or **Rings** (minutes, hours and seconds as progress rings). In the Expressive card design also **Shapes** (each digit on a shape of its own) and **Orbit** (the hour on a scalloped face, the minute a dot circling it); a Classic card draws Stacked or Analog in their place |
| *Time format* | Automatic (from your locale), 12-hour, or 24-hour |
| *Show seconds* | Include seconds, and on the analogue face a sweeping second hand |
| *Show greeting* | Show a greeting line |
| *Playful greetings* | Cheeky, randomised greetings instead of the plain ones |
| *Greeting override* | Fixed text of your own. Leave empty for the automatic greeting |
| *Date* | Weekday-day-month; Weekday-day-month-year; Short (locale); ISO (2026-06-29); Weekday only; a custom format; or Hidden |
| *Custom date format* | A moment.js format string, for example `ddd D MMM` or `YYYY/MM/DD` |

Every face has a Classic and an Expressive look, following the card's *Design*
(see [chapter 11](11-appearance.md#card-design-classic-or-expressive)).

On the **Reduced** and **Minimal** performance tiers, clock cards drop seconds,
the sweeping second hand and the flip tiles' turn; see
[chapter 12](12-performance.md).

---

## The Countdown card

**What it shows:** a live countdown to a date and time you pick — "14 days",
"9 months, 12 days", or down to the second for the last day.

**Requires:** nothing.

### Options

| Setting | Meaning |
| --- | --- |
| *Label* | The title shown above the countdown, centred. Leave it empty for none — the card's own header title is separate |
| *Target date and time* | The moment counted down to, in your device's local time. *Clear* removes it and the card asks for a date again |
| *Style* | **Big number** (the first unit huge), **Blocks** (one cell per unit), **Calendar page** (the target's month and day) or **One line** |
| *Shows* | How much is spelled out: the biggest unit (9 months, 14 days, 10 hours); months and days; days and hours; days, hours and minutes; or all of them with seconds |
| *Show the target date* | The date under the countdown. Off leaves only the countdown |
| *Click to switch the format* | A click steps through the five formats without changing the setting, until the board is rebuilt |

A single unit is the biggest one that still says something: months from two
months up, days under that, then hours, minutes and seconds. Leading zero units
are dropped — six hours left reads "6 hours", not "0 days, 6 hours" — and a
span under the format's smallest unit steps one rung finer, so half an hour
reads "30 minutes" rather than "0 hours". Months are calendar months, not
thirty-day blocks. Once the target passes, every style counts up in words:
"3 days ago"; on the moment itself the card reads "Now".

Seconds are motion: from the **Reduced** performance tier down the card drops
them (a "days, hours, minutes, seconds" format reads days, hours and minutes),
and on **Minimal** it stops ticking altogether, like the web and RSS cards — the
countdown is then correct whenever the board is drawn. The Blocks style pads
hours, minutes and seconds to two digits, so its cells keep their width as the
countdown runs.

Every style has a Classic and an Expressive look, following the card's *Design*
(see [chapter 11](11-appearance.md#card-design-classic-or-expressive)), and its
own text form in terminal mode.
