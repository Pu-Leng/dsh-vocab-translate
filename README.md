# dsh-vocab-translate

A DeepSeek Harness plugin: select text anywhere in a conversation, translate it,
look the word up in Youdao, and file it into a vocabulary notebook that syncs to
Shanbay (扇贝单词).

## What it does

**Selection cluster.** Any non-empty selection on ordinary page text shows a
compact *划词* pill beside the shipped selection pill. The shipped *引用文本*
action owns the seat itself, so this plugin does not compete for it: the
cluster is rendered in the frame overlay and simply anchors next to whatever
the seat put there, which is also why 划词 works outside reasoning bodies. Its
submenu holds *Translate and open dictionary*, *Add to notebook*, and *Open
notebook*.

When the shipped pill is on screen the cluster sits 6 px to its right, top
aligned, and copies the same `5px 10px` / `--dsw-font-xs-13` recipe so the two
read as one row. When the right edge is out of room it moves to the left of the
pill instead of being clamped against the viewport. With no pill to sit beside —
plain page text, or a selection that ended before the pill appeared — it falls
back to a labelled pill just off the selection box.

The submenu flips above the trigger when the space below is too short for it,
and slides sideways when it would overflow the viewport, so a selection near the
bottom of the window never opens a menu off-screen.

The menu opens on the pointer press itself rather than on the click that follows
it. Chat hides its pill on that same press, which re-anchors the cluster; a click
delivered afterwards would land on whichever spot the button had moved away
from, and the first click of a pair did nothing. For the same reason the anchor
is frozen while the button is held down and released when the pointer comes back
up. Keyboard activation still toggles, because it arrives as a click with no
press in front of it.

**The card.** A submenu item opens a three-tab panel anchored to the frame:

- *Translation* — the whole selection, translated into the configured target
  language by an anonymous provider (Bing by default, Google optional). No
  Session is involved, so a word lookup never writes to a conversation.
- *Dictionary* — the Youdao entry for the selection: British and American
  phonetics with playable audio, definitions, exam tags, Collins senses, word
  forms, phrases, and bilingual examples. Chinese selections resolve through
  Youdao's reverse direction.
- *Notebook* — the words you filed, newest first, each carrying its phonetics,
  first definition, the sentence it came from, the AI note, its Shanbay state,
  and a learned marker once Shanbay reports one. A search box filters the list
  as you type: the query matches the word, its Chinese translation, and the
  note body, case-insensitively, and the header always shows how many rows
  survived out of the total. Long notes are clamped to two lines and open on
  click so a list entry stays one row tall.
- *Shanbay* — today's new and review counts for the book you picked, plus every
  collection and desk book on the account with its totals.

Adding a word is a separate, explicit step: nothing enters the notebook until
you press *Add to notebook*, and nothing leaves this machine until the daily
push runs or you press *Push now*.

## The notebook

The notebook is also a page of its own: a *生词本* entry in the left sidebar,
beside *插件* and *插件市场*. It opens the same list as the card's notebook tab,
full width, with the search box, the two tabs (*生词本* / *扇贝进度*), the Shanbay
counters, and the per-word actions. Pin or unpin it from the sidebar's More menu
like any other panel; the harness remembers the choice.

Stored through the harness storage hub under the unit `dsh_vocab_translate`
(backend `json`, so the file lives beside the other plugin storages in the
profile's `storages` directory). Records are plain JSON: the word, phonetics,
definitions, the context sentence, your note, timestamps, and the Shanbay
outcome. Deleting a word deletes it locally only — Shanbay's API has no delete
route.

## Shanbay

The API key is read from the Shanbay skill's own config file
(`~/.config/shanbay/api_key`) when present, otherwise from the plugin's setting.
Saving a key from the settings page writes the plugin's own copy; the *Test*
button calls `/bayuser/user` and reports the account nickname.

### Where a word lands

Two sinks exist, and the settings page picks one:

- *Custom word book* (default) — words go into a custom book, which is what
  makes per-word `learned` state and daily finished counts readable.
- *Collection* — words go into one of the built-in collections (生词本,
  AI学习, and the rest). A collection has no per-word learned flag.

### AI notes

When *Generate a note with AI when adding* is on, adding a word asks the
configured model for a study note. The note is plain text, never Markdown, and
covers four points in this order: 词根词缀构词法 (with 「无明显词根词缀」 when
there is none), 词义释义, 派生联想与近义词, 关联短语. Each point is its own
paragraph separated by a blank line. The template is editable and accepts
`{word}`, `{translation}`, `{definitions}`, and `{context}`; the earlier Markdown
template is migrated to the plain-text one on first read.

## Where a word goes

Adding a word never pushes it straight away. The word waits in the notebook —
badged 待推送 — and a scheduled push edits Shanbay once a day, or immediately
when you press 立即推送. Shanbay accepts only one edit per book per day, so
pushing word by word would spend that edit on the first word and then fork a
second book containing the first.

The schedule is a list of hours, `9,14,21` by default, in local time. Because
the day's one edit can be spent only once, three times a day is not three
edits: the first time that comes round and finds waiting words performs the
push, and the later times only act if that push failed or if new words arrived
after it. Each time is therefore tried exactly once — the settings page shows
the last one that ran, so you can tell the schedule is alive without waiting
for a push to happen.

The push targets a custom word book. A book id is optional: leave it empty and
the first push creates 「DSH 划词生词」 (and remembers its id), because creating
a book is free. Editing the book afterwards is not — Shanbay answers 400
「仅VIP用户可以使用该功能」 without a paid 单词会员 plan, so the push falls back
to the ordinary collection and the words still land. Either way the day's push
is marked spent and the badge turns 已推送扇贝.

A newly created book is not on your 书桌 yet. Open its settings link in Shanbay
and add it there; until then Shanbay cannot report per-word progress, so the
已掌握 marker stays off. The 扇贝进度 tab reads collections, desk books, and
today's counts straight from Shanbay.

### Words Shanbay does not know

A word Shanbay's dictionary does not recognise cannot be filed at all — its
parse step reports it back as invalid, and the book upload reports it as failed.
Those words used to sit at 待推送 forever: the push counted them as unsent, the
day's one edit was already spent, and every later push answered
`already-pushed-today`, so the queue never drained.

Now such a word is skipped and badged 无对应词. The rest of the batch goes
through, the day's push still counts as spent, and the word is no longer part of
the pending queue — so it can never block a later push. It stays in the
notebook, keeps its note, and keeps its Shanbay note if one was written. Delete
it, or fix the spelling by re-adding the word.

The 无对应词 badge is distinct from 扇贝推送失败: a failure means the request
did not go through and the word will be retried; 无对应词 means Shanbay looked
and had nothing, so retrying would fail the same way.

## Settings

The bundle's own page in the plugin manager exposes every tunable, grouped into
four sections that follow the order you meet them: *划词* (master switch,
longest selection, target language, provider), *词典* (dictionary lookups),
*扇贝* (automatic sync, where a word lands, the book id and name, the daily
push hours and its state, the API key), and *笔记* (AI notes, the model, the
template). Every change is saved on blur and takes effect immediately.

## Privacy

- A selection is sent only when you act on it: the cluster itself performs no
  request, and the panel is what calls the translation and dictionary routes.
- Translation goes to the anonymous provider you picked; the dictionary goes to
  Youdao's public `dict.youdao.com` endpoint.
- Shanbay receives only the words you filed, when the push runs.
- AI notes are generated with your own configured model provider, under the
  same account the harness already uses.
- The notebook lives on this machine, in the profile's storage directory.

## Limits

- One Shanbay book edit per calendar day; a second edit the same day forks a new
  book containing the old and new words.
- Appending to a custom book needs a paid 单词会员 plan. Creating one does not.
- Shanbay allows 20 requests per 10 seconds and 2000 per 5 hours per account.
- 生词本 bulk upload is capped at 6000 words per day.
- Youdao's public endpoint is undocumented and may change without notice.

## Install

The plugin is a bundle: add it to the profile's `package.json` as a `link:` or
file dependency and enable it from the plugin manager.

```jsonc
// ~/.dsh/profiles/<profile>/package.json
{
  "dependencies": {
    "dsh-vocab-translate": "link:D:/path/to/dsh-vocab-translate"
  }
}
```

Then toggle it on in the plugin manager. Editing the source takes effect after
toggling the plugin off and on again — no restart needed.

## Layout

```
dsh-vocab-translate/
  index.js           host half: routes, storage, Youdao, Shanbay, AI notes
  client.js          client half: selection cluster, card, notebook page, settings
  cordis.patch.yml   bundle patch that loads both halves
  locale/zh.json     UI strings, Chinese
  locale/en.json     UI strings, English
  icon.svg           plugin icon
```
