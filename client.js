window.__ModuleLoader__.load({
  id: 'dsh-vocab-translate',
  meta: () => ({
    stylesheets: {
      'src/styles/vocab.css': {
        text: () => `
.vt-float{position:fixed;z-index:1;display:flex;align-items:flex-start;gap:6px;pointer-events:auto}
.vt-cluster{position:relative;display:flex;flex-direction:column;gap:6px;align-items:flex-start}
.vt-main{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border:none;border-radius:999px;corner-shape:round;background:var(--dsw-alias-button-floating-fill);--dsw-elevation-stroke-color:var(--dsw-alias-border-l3);box-shadow:var(--dsw-elevation-panel);color:var(--dsw-alias-label-primary);font:var(--dsw-font-xs-13);cursor:pointer;white-space:nowrap}
.vt-main:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:2px}
@media (hover:hover){.vt-main:hover{background:var(--dsw-alias-button-floating-hover)}}
.vt-main[data-open="true"]{background:var(--dsw-alias-button-floating-hover)}
.vt-main[data-busy="true"]{opacity:.65;cursor:progress}
/* line-height must stay inherited: the caret must not grow the pill's box past
   the shipped pill's height, or the pair sits at different heights. */
.vt-caret{font-size:9px;line-height:inherit;color:var(--dsw-alias-label-tertiary)}
.vt-menu{position:absolute;z-index:2;top:calc(100% + 6px);left:0;display:flex;flex-direction:column;min-width:150px;max-width:min(240px,calc(100vw - 24px));max-height:min(60vh,320px);overflow-y:auto;padding:4px;border-radius:12px;corner-shape:round;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-panel),0 0 0 0.5px var(--dsw-alias-border-l3);font:var(--dsw-font-markdown-small)}
/* No room below the pill: the menu hangs above it instead of off the viewport. */
.vt-menu[data-side="top"]{top:auto;bottom:calc(100% + 6px)}
.vt-menu-item{display:flex;align-items:center;gap:8px;width:100%;padding:6px 9px;border:none;border-radius:8px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;white-space:nowrap}
.vt-menu-item:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:-2px}
@media (hover:hover){.vt-menu-item:hover{background:var(--dsw-alias-interactive-bg-hover)}}
.vt-menu-item:disabled{color:var(--dsw-alias-label-tertiary);cursor:default;background:transparent}
.vt-menu-item[data-tone="primary"]{color:var(--dsw-alias-brand-primary)}
.vt-menu-sep{height:0.5px;margin:3px 6px;background:var(--dsw-alias-border-l2)}

.vt-layer{position:fixed;inset:0;z-index:60;pointer-events:none}
.vt-scrim{position:absolute;inset:0;pointer-events:auto;background:var(--dsw-alias-bg-mask-2)}
.vt-panel{position:absolute;right:16px;bottom:16px;width:min(380px,calc(100vw - 32px));max-height:min(72vh,620px);display:flex;flex-direction:column;pointer-events:auto;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border-radius:14px;corner-shape:round;box-shadow:var(--dsw-elevation-panel),0 0 0 0.5px var(--dsw-alias-border-l3);font:var(--dsw-font-markdown-small);overflow:hidden}
.vt-panel:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:-2px}
.vt-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:0.5px solid var(--dsw-alias-border-l2)}
.vt-tabs{display:flex;gap:2px;flex:1;min-width:0}
.vt-tab{padding:4px 10px;border:none;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:var(--dsw-font-markdown-small-strong);cursor:pointer}
.vt-tab[data-active="true"]{background:var(--dsw-alias-button-ghost-active-fill);color:var(--dsw-alias-label-primary)}
.vt-tab:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px}
.vt-close{width:26px;height:26px;display:grid;place-items:center;border:none;border-radius:8px;background:transparent;color:var(--dsw-alias-label-tertiary);cursor:pointer;font-size:15px;line-height:1}
@media (hover:hover){.vt-close:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}}
.vt-close:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px}
.vt-body{flex:1;min-height:0;overflow-y:auto;padding:12px}
.vt-body::-webkit-scrollbar{width:8px}
.vt-body::-webkit-scrollbar-thumb{background:var(--dsw-alias-scrollbar-bg-l1);border-radius:4px}

.vt-word{display:flex;align-items:baseline;flex-wrap:wrap;gap:8px;margin-bottom:2px}
.vt-word-text{font:var(--dsw-font-l-20);word-break:break-word}
.vt-phonetic{display:flex;align-items:center;gap:6px;color:var(--dsw-alias-label-tertiary);font-size:12px}
.vt-sound{border:none;background:transparent;color:var(--dsw-alias-link);cursor:pointer;padding:0 2px;font-size:12px}
.vt-sound:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px}
.vt-src{margin:8px 0 12px;padding:8px 10px;border-radius:10px;background:var(--dsw-alias-markdown-code-block);color:var(--dsw-alias-label-secondary);word-break:break-word;max-height:96px;overflow:auto}
.vt-sect{margin-top:14px}
.vt-sect-t{font:var(--dsw-font-markdown-small-strong);color:var(--dsw-alias-label-tertiary);letter-spacing:.04em;margin-bottom:6px}
.vt-line{display:flex;gap:8px;margin-bottom:5px;color:var(--dsw-alias-label-primary);word-break:break-word}
.vt-pos{flex:0 0 auto;color:var(--dsw-alias-label-tertiary);font-style:italic}
.vt-ex{margin-bottom:8px;color:var(--dsw-alias-label-secondary)}
.vt-ex-zh{color:var(--dsw-alias-label-tertiary);margin-top:2px}
.vt-tags{display:flex;flex-wrap:wrap;gap:5px}
.vt-tag{padding:1px 7px;border-radius:999px;corner-shape:round;background:var(--dsw-alias-markdown-tag);color:var(--dsw-alias-label-secondary);font-size:11px}
.vt-empty{color:var(--dsw-alias-label-tertiary)}
.vt-err{color:var(--dsw-alias-state-error-primary)}

.vt-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:12px;padding-top:12px;border-top:0.5px solid var(--dsw-alias-border-l2)}
.vt-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:999px;corner-shape:round;border:none;background:var(--dsw-alias-button-elevated-fill);box-shadow:0 0 0 0.5px var(--dsw-alias-border-l3);color:var(--dsw-alias-label-primary);font:var(--dsw-font-markdown-small-strong);cursor:pointer}
.vt-btn[data-tone="primary"]{background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground);box-shadow:none}
@media (hover:hover){.vt-btn:hover{background:var(--dsw-alias-button-floating-hover)}.vt-btn[data-tone="primary"]:hover{background:var(--dsw-alias-button-primary-hover)}}
.vt-btn:disabled{opacity:.5;cursor:default}
.vt-btn:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:2px}
.vt-note{flex:1 1 100%;min-height:56px;resize:vertical;padding:7px 9px;border-radius:10px;border:0.5px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:var(--dsw-font-markdown-small)}

.vt-list{display:flex;flex-direction:column;gap:6px}
.vt-item{padding:8px 10px;border-radius:10px;background:var(--dsw-alias-card-fill)}
.vt-item-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.vt-item-w{font:var(--dsw-font-markdown-small-strong)}
.vt-item-t{color:var(--dsw-alias-label-secondary);flex:1;min-width:0;word-break:break-word}
.vt-item-n{margin-top:4px;color:var(--dsw-alias-label-secondary);font-size:12px;white-space:pre-wrap;word-break:break-word;max-height:2.8em;overflow:hidden;cursor:pointer}
.vt-item-n[data-expanded="true"]{max-height:none}
.vt-item-m{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;margin-top:5px;font-size:11px;color:var(--dsw-alias-label-tertiary)}
.vt-search{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.vt-search input{flex:1;min-width:0;padding:6px 10px;border-radius:999px;corner-shape:round;border:0.5px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:var(--dsw-font-markdown-small)}
.vt-search-count{flex:0 0 auto;color:var(--dsw-alias-label-tertiary);font-size:11px}
.vt-badge{padding:0 6px;border-radius:999px;corner-shape:round;background:var(--dsw-alias-markdown-tag);font-size:11px}
.vt-badge[data-state="synced"]{color:var(--dsw-alias-state-success-primary)}
.vt-badge[data-state="failed"]{color:var(--dsw-alias-state-error-primary)}
.vt-badge[data-state="unmatched"]{color:var(--dsw-alias-label-tertiary)}
.vt-link{border:none;background:transparent;color:var(--dsw-alias-link);cursor:pointer;padding:0;font-size:11px}
.vt-link:disabled{color:var(--dsw-alias-label-tertiary);cursor:default}
.vt-link:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:1px}

.vt-page{height:100%;min-height:0;overflow-y:auto;padding:20px 24px;color:var(--dsw-alias-label-primary);font:var(--dsw-font-markdown-base)}
.vt-page-in{max-width:760px;margin:0 auto}
.vt-page-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:14px}
.vt-page-t{font:var(--dsw-font-l-20)}
.vt-page-s{color:var(--dsw-alias-label-tertiary);font-size:12px}
.vt-page-list .vt-item{background:var(--dsw-alias-bg-layer-1)}

.vt-form{display:flex;flex-direction:column;gap:14px;max-width:560px}
.vt-group{display:flex;flex-direction:column;gap:14px;padding-top:6px;border-top:0.5px solid var(--dsw-alias-border-l2)}
.vt-group:first-of-type{border-top:none;padding-top:0}
.vt-group-t{font:var(--dsw-font-markdown-base-strong);color:var(--dsw-alias-label-primary)}
.vt-group-d{color:var(--dsw-alias-label-tertiary);font-size:12px;margin-top:-8px}
.vt-field{display:flex;flex-direction:column;gap:5px}
.vt-field-l{font:var(--dsw-font-markdown-small-strong)}
.vt-field-d{color:var(--dsw-alias-label-tertiary);font-size:12px}
.vt-input{padding:6px 9px;border-radius:9px;border:0.5px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:var(--dsw-font-markdown-base)}
.vt-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;background:transparent;border:none;padding:0;color:var(--dsw-alias-label-primary);font:var(--dsw-font-markdown-base)}
.vt-track{position:relative;width:36px;height:20px;border-radius:999px;background:var(--dsw-alias-border-l4);transition:background .15s}
.vt-switch[aria-checked="true"] .vt-track{background:var(--dsw-alias-label-primary)}
.vt-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-label-primary);transition:transform .15s,background .15s}
.vt-switch[aria-checked="true"] .vt-thumb{transform:translateX(16px);background:var(--dsw-alias-bg-base)}
.vt-switch:focus-visible{outline:2px solid var(--dsw-alias-border-selected);outline-offset:2px}
.vt-hint{color:var(--dsw-alias-label-tertiary);font-size:12px}
.vt-ok{color:var(--dsw-alias-state-success-primary);font-size:12px}
`,
      },
    },
  }),
  factory(require) {
    const React = require('react')
    const h = React.createElement

    /** Locale namespace owned by this plugin. */
    const NS = 'vocabTranslate'

    /** The id shared by the sidebar entry and the main panel it opens. */
    const PANEL_ID = 'vocab-notebook'

    /** Relative host routes; the browser resolves them against the page mount. */
    const ROUTE_STATUS = 'vocab-translate/status'
    const ROUTE_CONFIG = 'vocab-translate/config'
    const ROUTE_TRANSLATE = 'vocab-translate/translate'
    const ROUTE_WORDS = 'vocab-translate/words'
    const ROUTE_PROGRESS = 'vocab-translate/progress'

    const zh = {
      'pill.translate': '翻译',
      'pill.busy': '查询中',
      'float.main': '划词',
      'float.expand': '更多操作',
      'float.lookup': '翻译并查看词典',
      'float.add': '加入生词本',
      'float.notebook': '打开生词本',
      'float.close': '收起菜单',
      'panel.search': '搜索单词或释义',
      'panel.searchCount': '{shown}/{total}',
      'panel.searchNone': '没有匹配的单词。',
      'panel.expandNote': '展开笔记',
      'panel.collapseNote': '收起笔记',
      'panel.translate': '翻译',
      'panel.dictionary': '词典',
      'panel.notebook': '生词本',
      'panel.close': '关闭',
      'panel.add': '加入生词本',
      'panel.added': '已在生词本',
      'panel.syncing': '同步扇贝中',
      'panel.synced': '已推送扇贝',
      'panel.syncFailed': '扇贝推送失败',
      'panel.syncNow': '立即推送',
      'panel.waiting': '待推送',
      'panel.unmatched': '无对应词',
      'page.title': '生词本',
      'page.count': '个词',
      'page.pending': '待推送',
      'panel.retry': '重试',
      'panel.definitions': '释义',
      'panel.forms': '词形变化',
      'panel.examples': '例句',
      'panel.phrases': '短语',
      'panel.collins': '柯林斯',
      'panel.exams': '考试',
      'panel.source': '原文',
      'panel.noDictionary': '未收录该词条',
      'panel.failed': '查询失败',
      'panel.note': '笔记',
      'panel.saveNote': '保存笔记',
      'panel.empty': '生词本还是空的。选中一段英文并点“翻译”，再点“加入生词本”。',
      'panel.delete': '删除',
      'panel.pronounceUk': '英式发音',
      'panel.pronounceUs': '美式发音',
      'panel.aiNote': 'AI 生成笔记',
      'panel.aiNoteBusy': '生成中',
      'panel.pushNote': '写入扇贝笔记',
      'panel.noteWritten': '笔记已写入扇贝',
      'panel.noteFailed': '笔记写入失败',
      'panel.learned': '已掌握',
      'panel.progress': '扇贝进度',
      'panel.progressRefresh': '刷新进度',
      'panel.progressSync': '同步学习状态',
      'panel.progressEmpty': '还没有读到扇贝数据。',
      'panel.progressFailed': '读不到扇贝数据：',
      'panel.collection': '生词本',
      'panel.deskBooks': '书桌上的单词书',
      'panel.todayNew': '今日新词',
      'panel.todayReview': '今日复习',
      'panel.notOnDesk': '该单词书不在书桌上，扇贝接口读不到它的学习状态。',
      'settings.title': '划词翻译与生词本',
      'settings.description': '在对话中选中文字即可翻译并加入生词本，可选择同步到扇贝单词。',
      'settings.groupSelection': '划词',
      'settings.groupSelectionHint': '控制什么时候出现划词按钮，以及翻译成什么语言。',
      'settings.groupDictionary': '词典',
      'settings.groupDictionaryHint': '词条释义来自有道词典，与翻译结果一起展示。',
      'settings.groupShanbay': '扇贝',
      'settings.groupShanbayHint': '决定单词保存到哪里，以及是否与扇贝同步。',
      'settings.groupNote': '笔记',
      'settings.groupNoteHint': '用 AI 为每个生词生成纯文本笔记，并写入扇贝单词笔记。',
      'settings.enabled': '启用划词翻译',
      'settings.enabledHint': '关闭后对话中不再出现翻译按钮。',
      'settings.dictionary': '查询有道词典',
      'settings.dictionaryHint': '开启后展示音标、释义、词形、例句与柯林斯释义。',
      'settings.targetLanguage': '目标语言',
      'settings.provider': '翻译引擎',
      'settings.maxChars': '最长选词字符数',
      'settings.shanbayAuto': '加入生词本时同步扇贝',
      'settings.shanbayBook': '扇贝词书类型（0 为默认生词本）',
      'settings.sink': '扇贝保存位置',
      'settings.sinkCollection': '生词本（默认生词本或自建生词本）',
      'settings.sinkBook': '自定义单词书（推荐）',
      'settings.sinkBookHint': '新词先攒在本机，到点一次性推上去。建书不收费，但往书里追加要扇贝单词会员；不是会员时自动改推到生词本，词不会丢。',
      'settings.bookId': '自定义单词书 ID',
      'settings.bookIdHint': '留空会自动建一本；也可以在扇贝单词书的地址栏里找到，形如 bqivrg。',
      'settings.dailyPush': '每天定时推送',
      'settings.dailyPushHint': '扇贝一天只接受一次编辑，所以新词先攒着。关掉就每次加词都立刻推，适合每天只加一两个词的时候。',
      'settings.pushHours': '每天检查的时间',
      'settings.pushHoursHint': '逗号分隔的整点，本机时间，例如 9,14,21。每个时间只试一次：先到时的那次把词推上去，同一天后面几次只在前面失败或又有新词时才动。',
      'settings.pushSlot': '上次检查',
      'settings.bookName': '新建单词书的名字',
      'settings.bookNameHint': '最多 20 个字，要过扇贝的内容审核，新书还需要在扇贝里手动放进书桌。',
      'settings.pushNow': '立即推送',
      'settings.pushDayUsed': '今天的推送已经用掉了，扇贝当天不会接受第二次编辑。',
      'settings.pushPending': '还有 {count} 个词没推。',
      'settings.pushNothing': '没有待推送的词。',
      'settings.pushDone': '已推送 {count} 个词。',
      'settings.pushFallback': '扇贝单词书追加需要单词会员，这次已改推到生词本，{count} 个词都在。',
      'settings.pushForked': '扇贝另建了一本新书（{name}），原书没变。',
      'settings.pushReset': '重置今天的推送记录',
      'settings.autoNote': '加入生词本时用 AI 生成笔记',
      'settings.autoNoteHint': '仅在笔记为空时生成，生成内容会同时写入扇贝单词笔记。',
      'settings.noteTemplate': '笔记模板',
      'settings.noteTemplateHint': '可用占位符：{word} {translation} {context}。生成的笔记是纯文本，会去掉 Markdown 符号。',
      'settings.noteModel': '生成笔记的模型',
      'settings.shanbayKey': '扇贝 API Key',
      'settings.shanbayKeyHint': '在扇贝「获取 API Key」页面生成，形如 osb_pat_…。仅保存在本机凭据库。',
      'settings.save': '保存',
      'settings.saved': '已保存',
      'settings.test': '测试连接',
      'settings.clear': '清除 Key',
      'settings.notConfigured': '未配置扇贝 API Key',
      'settings.configured': '已配置扇贝 API Key',
      'settings.keyInvalid': 'Key 格式不正确：应为 osb_pat_ 加 43 个字符。',
      'settings.failed': '操作失败',
    }

    const en = {
      'pill.translate': 'Translate',
      'pill.busy': 'Looking up',
      'float.main': 'Selection',
      'float.expand': 'More actions',
      'float.lookup': 'Translate and open dictionary',
      'float.add': 'Add to notebook',
      'float.notebook': 'Open notebook',
      'float.close': 'Collapse menu',
      'panel.search': 'Search a word or a meaning',
      'panel.searchCount': '{shown}/{total}',
      'panel.searchNone': 'No word matches.',
      'panel.expandNote': 'Expand note',
      'panel.collapseNote': 'Collapse note',
      'panel.translate': 'Translation',
      'panel.dictionary': 'Dictionary',
      'panel.notebook': 'Notebook',
      'panel.close': 'Close',
      'panel.add': 'Add to notebook',
      'panel.added': 'In notebook',
      'panel.syncing': 'Syncing',
      'panel.synced': 'Pushed to Shanbay',
      'panel.syncFailed': 'Shanbay push failed',
      'panel.syncNow': 'Push now',
      'panel.waiting': 'Waiting',
      'panel.unmatched': 'Not in Shanbay',
      'page.title': 'Notebook',
      'page.count': 'words',
      'page.pending': 'waiting',
      'panel.retry': 'Retry',
      'panel.definitions': 'Definitions',
      'panel.forms': 'Forms',
      'panel.examples': 'Examples',
      'panel.phrases': 'Phrases',
      'panel.collins': 'Collins',
      'panel.exams': 'Exams',
      'panel.source': 'Selection',
      'panel.noDictionary': 'No dictionary entry',
      'panel.failed': 'Lookup failed',
      'panel.note': 'Note',
      'panel.saveNote': 'Save note',
      'panel.empty': 'The notebook is empty. Select English text, press Translate, then Add to notebook.',
      'panel.delete': 'Delete',
      'panel.pronounceUk': 'British pronunciation',
      'panel.pronounceUs': 'American pronunciation',
      'panel.aiNote': 'Generate note with AI',
      'panel.aiNoteBusy': 'Generating',
      'panel.pushNote': 'Write note to Shanbay',
      'panel.noteWritten': 'Note written to Shanbay',
      'panel.noteFailed': 'Writing the note failed',
      'panel.learned': 'Learned',
      'panel.progress': 'Shanbay progress',
      'panel.progressRefresh': 'Refresh progress',
      'panel.progressSync': 'Sync learning state',
      'panel.progressEmpty': 'No Shanbay data yet.',
      'panel.progressFailed': 'Shanbay could not be read: ',
      'panel.collection': 'Notebook',
      'panel.deskBooks': 'Books on the desk',
      'panel.todayNew': 'New today',
      'panel.todayReview': 'Review today',
      'panel.notOnDesk': 'That book is not on the desk, so Shanbay cannot report its learning state.',
      'settings.title': 'Selection translation and notebook',
      'settings.description': 'Select text in a conversation to translate it and file it in the notebook, optionally syncing to Shanbay.',
      'settings.groupSelection': 'Selection',
      'settings.groupSelectionHint': 'When the selection button appears, and what language it translates into.',
      'settings.groupDictionary': 'Dictionary',
      'settings.groupDictionaryHint': 'Definitions come from the Youdao dictionary and appear with the translation.',
      'settings.groupShanbay': 'Shanbay',
      'settings.groupShanbayHint': 'Where a word is stored, and whether it syncs to Shanbay.',
      'settings.groupNote': 'Notes',
      'settings.groupNoteHint': 'Use AI to write a plain-text note per word and push it to the Shanbay word note.',
      'settings.enabled': 'Enable selection translation',
      'settings.enabledHint': 'When off, no translate button appears in the conversation.',
      'settings.dictionary': 'Look up the Youdao dictionary',
      'settings.dictionaryHint': 'Shows phonetics, definitions, word forms, examples, and Collins senses.',
      'settings.targetLanguage': 'Target language',
      'settings.provider': 'Translation provider',
      'settings.maxChars': 'Longest selection',
      'settings.shanbayAuto': 'Sync to Shanbay when added',
      'settings.shanbayBook': 'Shanbay book type (0 is the default notebook)',
      'settings.sink': 'Where Shanbay stores the word',
      'settings.sinkCollection': 'A notebook (default or a collection you created)',
      'settings.sinkBook': 'A custom word book (recommended)',
      'settings.sinkBookHint': 'Shanbay accepts one edit per book per day, so new words wait here and leave in a single push; a second push the same day would create another book.',
      'settings.bookId': 'Custom book ID',
      'settings.bookIdHint': 'Leave empty to create one automatically; a real id looks like bqivrg.',
      'settings.dailyPush': 'Push on a schedule',
      'settings.dailyPushHint': 'Shanbay accepts one edit per book per day, so new words wait here. Turn it off to push on every add, which suits one or two words a day.',
      'settings.pushHours': 'Check times',
      'settings.pushHoursHint': 'Comma separated hours, local time, for example 9,14,21. Each time is tried once: the first one that finds waiting words spends the day\'s single edit, and later ones only act if that failed or new words arrived.',
      'settings.pushSlot': 'Last check',
      'settings.bookName': 'Name for a new book',
      'settings.bookNameHint': 'At most 20 characters, subject to Shanbay review; a new book also has to be added to the desk inside Shanbay.',
      'settings.pushNow': 'Push now',
      'settings.pushDayUsed': 'Today\'s push is already spent; Shanbay will not accept a second edit before tomorrow.',
      'settings.pushPending': '{count} words are still waiting.',
      'settings.pushNothing': 'Nothing is waiting to be pushed.',
      'settings.pushDone': 'Pushed {count} words.',
      'settings.pushFallback': 'Adding to a custom book needs a paid 单词会员 plan, so these {count} words went to your collection instead.',
      'settings.pushForked': 'Shanbay created a new book ({name}) instead of editing the old one.',
      'settings.pushReset': 'Reset today\'s push record',
      'settings.autoNote': 'Generate a note with AI when added',
      'settings.autoNoteHint': 'Only generated when the note is empty; the result is also written to the Shanbay word note.',
      'settings.noteTemplate': 'Note template',
      'settings.noteTemplateHint': 'Placeholders: {word} {translation} {context}. Generated notes are plain text: Markdown characters are stripped.',
      'settings.noteModel': 'Model used for the note',
      'settings.shanbayKey': 'Shanbay API key',
      'settings.shanbayKeyHint': 'Create one on the Shanbay API key page; it looks like osb_pat_…. Stored only in the local credential store.',
      'settings.save': 'Save',
      'settings.saved': 'Saved',
      'settings.test': 'Test connection',
      'settings.clear': 'Remove key',
      'settings.notConfigured': 'No Shanbay API key configured',
      'settings.configured': 'Shanbay API key configured',
      'settings.keyInvalid': 'Invalid key: expected osb_pat_ followed by 43 characters.',
      'settings.failed': 'Request failed',
    }

    /** Minimal external store so the pill and the overlay share one state. */
    function createStore(initial) {
      let state = initial
      const listeners = new Set()
      return {
        get: () => state,
        set(next) {
          if (next === state) return
          state = next
          for (const listener of [...listeners]) listener()
        },
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
      }
    }

    /**
     * Read a store in a component.
     * @param store - the external store.
     * @returns the current snapshot.
     */
    function useStore(store) {
      return React.useSyncExternalStore(store.subscribe, store.get, store.get)
    }

    /** POST one JSON body and return the parsed reply, or throw a readable error. */
    async function postJson(route, body) {
      const response = await fetch(route, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body ?? {}),
      })
      const text = await response.text()
      const payload = text.length === 0 ? {} : JSON.parse(text)
      if (!response.ok) throw new Error(typeof payload.message === 'string' ? payload.message : `HTTP ${String(response.status)}`)
      return payload
    }

    /** GET one JSON route. */
    async function getJson(route) {
      const response = await fetch(route, { headers: { accept: 'application/json' } })
      const text = await response.text()
      const payload = text.length === 0 ? {} : JSON.parse(text)
      if (!response.ok) throw new Error(typeof payload.message === 'string' ? payload.message : `HTTP ${String(response.status)}`)
      return payload
    }

    /** Play one dictionary audio URL without blocking the caller. */
    function playAudio(url) {
      try {
        void new Audio(url).play()
      } catch {
        /* an unplayable clip is not worth a message */
      }
    }

    /** A labelled switch implementing the harness toggle pattern. */
    function Switch(props) {      return h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': props.checked ? 'true' : 'false',
        className: 'vt-switch',
        onClick: () => { props.onChange(!props.checked) },
      }, h('span', { className: 'vt-track' }, h('span', { className: 'vt-thumb' })), h('span', null, props.label))
    }

    /**
     * The floating cluster pinned beside a selection.
     *
     * This cluster is mounted in the frame-wide overlay layer instead of inside
     * the chat surface, because that surface admits exactly one keyed occupant
     * per gesture and `dsh-message-quotes` registers first. It anchors to the
     * shipped pill whenever that pill is on screen, and to the selection box
     * otherwise.
     */
    function makeFloat(store, statusStore, t) {
      return function VocabFloat() {
        const status = useStore(statusStore)
        const phase = useStore(store).phase
        globalThis.__vocabFloatRender = (globalThis.__vocabFloatRender || 0) + 1
        const [anchor, setAnchor] = React.useState(null)
        const [text, setText] = React.useState('')
        const [open, setOpen] = React.useState(false)
        const [busy, setBusy] = React.useState(false)
        const [above, setAbove] = React.useState(false)
        const [shift, setShift] = React.useState(0)

        // Refs mirror the state that `measure` reads, so the listener effect can
        // stay installed for the lifetime of the component.
        const anchorRef = React.useRef(null)
        const textRef = React.useRef('')
        const openRef = React.useRef(false)
        const clusterRef = React.useRef(null)
        const mainRef = React.useRef(null)
        const menuRef = React.useRef(null)
        const surfaceRef = React.useRef(null)
        const observerRef = React.useRef(null)
        // Timestamp of the last press on our own cluster, or 0 when nothing is held.
        // Chat hides its pill on that very press, so a re-measure would move the
        // button out from under the cursor and the browser would never deliver the
        // click — the "needs two clicks to open" bug. Freezing the anchor for the
        // duration fixes it, and a deadline keeps a lost pointerup from freezing it
        // for good.
        const holdRef = React.useRef(0)

        const showAnchor = next => { anchorRef.current = next; setAnchor(next) }
        const showOpen = next => { openRef.current = next; setOpen(next) }

        React.useEffect(() => {
          let frame = 0
          let timer = 0
          let guard = 0
          let pending = false
          globalThis.__vocabFloatEffect = (globalThis.__vocabFloatEffect || 0) + 1

          const clear = () => {
            showAnchor(null)
            textRef.current = ''
            setText('')
            showOpen(false)
          }

          const measure = () => {
            frame = 0
            const trace = globalThis.__vocabFloatTrace
            if (trace !== undefined) { trace.push({ at: 'measure', enabled: status.enabled }) }
            globalThis.__vocabMeasureCalls = (globalThis.__vocabMeasureCalls || 0) + 1
            const selection = window.getSelection()
            if (selection === null || selection.isCollapsed || selection.rangeCount === 0) {
              if (trace !== undefined) trace.push({ at: 'collapsed' })
              clear()
              return
            }
            const range = selection.getRangeAt(0)
            const startEl = range.startContainer.nodeType === 1
              ? range.startContainer
              : range.startContainer.parentElement
            if (startEl === null || startEl === undefined) {
              clear()
              return
            }
            // Everywhere except text the user is editing and our own panel: the
            // shipped quote pill only appears inside an expanded reasoning body, so
            // requiring the same marker here would hide us on most selections.
            if (startEl.closest('input, textarea, [contenteditable=""], [contenteditable="true"], .vt-overlay') !== null) {
              clear()
              return
            }
            const value = selection.toString().trim()
            if (value.length === 0 || value.length > status.maxSelectionChars) {
              clear()
              return
            }
            const pill = document.querySelector('[data-text-interaction-surface]')
            const shown = pill !== null && pill !== undefined
              && pill.getBoundingClientRect().width > 0
              && window.getComputedStyle(pill).visibility !== 'hidden'
            // A press on our own button makes Chat drop its pill. Re-anchoring then
            // would relocate the cluster before the click lands, so hold still while
            // the pointer is down. The deadline is a safety net: a pointerup that is
            // never delivered (window lost focus mid-drag) would otherwise freeze the
            // cluster for the rest of the session.
            if (holdRef.current) {
              if (Date.now() - holdRef.current < 2000) {
                if (trace !== undefined) trace.push({ at: 'held' })
                return
              }
              holdRef.current = 0
            }
            // Chat dismisses its pill when the pointer goes down outside it, which
            // includes our own cluster. Keeping the previous anchor while a menu is
            // open prevents the cluster from jumping to the fallback position.
            if (!shown && openRef.current && anchorRef.current !== null && value === textRef.current) {
              return
            }
            // Watch the surface so a relayout by Chat re-anchors us at once; the
            // element identity changes across conversations, hence the reassign.
            if (shown && surfaceRef.current !== pill) {
              surfaceRef.current = pill
              if (observerRef.current !== null) observerRef.current.disconnect()
              if (typeof ResizeObserver === 'function') {
                observerRef.current = new ResizeObserver(() => { schedule() })
                observerRef.current.observe(pill)
              }
            }
            const rect = shown ? pill.getBoundingClientRect() : null
            const box = range.getBoundingClientRect()
            const width = clusterRef.current === null
              ? 96
              : Math.max(24, clusterRef.current.getBoundingClientRect().width)
            // Chat centres the pill over the selection, so its right edge sits close
            // to the viewport edge on long selections. Pick the side with room
            // instead of clamping, which is what made the cluster appear to drift.
            let left
            let top
            if (rect !== null) {
              const roomRight = window.innerWidth - 8 - (rect.right + 6)
              left = roomRight >= width ? rect.right + 6 : rect.left - 6 - width
              top = rect.top
            } else {
              const roomRight = window.innerWidth - 8 - (box.right + 6)
              left = roomRight >= width ? box.right + 6 : box.left
              top = box.bottom + 8
            }
            showAnchor({
              left: Math.max(8, Math.min(left, window.innerWidth - width - 8)),
              top: Math.max(8, Math.min(top, window.innerHeight - 72)),
            })
            textRef.current = value
            setText(value)
          }

          const runMeasure = () => {
            if (!pending) return
            pending = false
            if (frame !== 0) {
              window.cancelAnimationFrame(frame)
              frame = 0
            }
            if (guard !== 0) {
              window.clearTimeout(guard)
              guard = 0
            }
            measure()
          }

          const schedule = () => {
            if (pending) return
            pending = true
            // An occluded or backgrounded window throttles both frames and timers,
            // so neither would ever wake this up. Nothing is going to be painted in
            // that state, which makes measuring right away both safe and enough.
            if (document.visibilityState !== 'visible') {
              runMeasure()
              return
            }
            // Two frames: Chat re-places its pill in a layout effect, so measuring
            // one frame later reads the geometry the user actually sees. The timer
            // is a safety net: a throttled frame (background tab, occluded window)
            // would otherwise leave `pending` stuck true and we would never measure.
            frame = window.requestAnimationFrame(() => {
              frame = window.requestAnimationFrame(runMeasure)
            })
            guard = window.setTimeout(runMeasure, 120)
          }

          // Chat places its pill in a layout effect that can land after our frame,
          // so re-measure once the interface has settled.
          const scheduleSettled = () => {
            schedule()
            if (timer !== 0) window.clearTimeout(timer)
            timer = window.setTimeout(() => { timer = 0; schedule() }, 80)
          }

          // Web fonts change the pill width after first paint.
          if (document.fonts !== undefined && typeof document.fonts.ready?.then === 'function') {
            void document.fonts.ready.then(() => { schedule() })
          }

          // A press anywhere clears the hold, even when the pointer is released off
          // the button, so the cluster can never stay frozen.
          const release = () => {
            if (!holdRef.current) return
            holdRef.current = 0
            schedule()
          }

          measure()
          document.addEventListener('selectionchange', scheduleSettled)
          document.addEventListener('pointerup', scheduleSettled, true)
          document.addEventListener('pointercancel', scheduleSettled, true)
          document.addEventListener('pointerup', release)
          document.addEventListener('pointercancel', release)
          document.addEventListener('scroll', schedule, true)
          window.addEventListener('resize', scheduleSettled)
          return () => {
            if (frame !== 0) window.cancelAnimationFrame(frame)
            if (timer !== 0) window.clearTimeout(timer)
            if (guard !== 0) window.clearTimeout(guard)
            pending = false
            if (observerRef.current !== null) {
              observerRef.current.disconnect()
              observerRef.current = null
              surfaceRef.current = null
            }
            document.removeEventListener('selectionchange', scheduleSettled)
            document.removeEventListener('pointerup', scheduleSettled, true)
            document.removeEventListener('pointercancel', scheduleSettled, true)
            document.removeEventListener('pointerup', release)
            document.removeEventListener('pointercancel', release)
            document.removeEventListener('scroll', schedule, true)
            window.removeEventListener('resize', scheduleSettled)
          }
        }, [status.maxSelectionChars])

        React.useEffect(() => {
          if (!open) return undefined
          const onKey = event => {
            if (event.key === 'Escape') {
              event.stopPropagation()
              showOpen(false)
            }
          }
          window.addEventListener('keydown', onKey, true)
          return () => { window.removeEventListener('keydown', onKey, true) }
        }, [open])

        // Flip the submenu above the button when the space below cannot hold it,
        // and nudge it sideways when it would run past a viewport edge. Both need
        // the menu measured in the DOM, so this settles in one extra pass.
        React.useEffect(() => {
          if (!open) {
            setAbove(false)
            setShift(0)
            return
          }
          const menu = menuRef.current
          if (menu === null || anchor === null) return
          const rect = menu.getBoundingClientRect()
          const main = mainRef.current
          const buttonRect = main === null ? null : main.getBoundingClientRect()
          const below = window.innerHeight - ((buttonRect?.bottom ?? (anchor.top + 30)) + 6) - 8
          const aboveRoom = (buttonRect?.top ?? anchor.top) - 6 - 8
          const shouldRise = rect.height > below && aboveRoom > below
          if (shouldRise !== above) setAbove(shouldRise)
          // The measured rect already includes the shift applied last pass, so it
          // is subtracted first; otherwise the two would chase each other forever.
          const baseLeft = rect.left - shift
          const baseRight = rect.right - shift
          let next = 0
          if (baseLeft < 8) next = 8 - baseLeft
          else if (baseRight > window.innerWidth - 8) next = window.innerWidth - 8 - baseRight
          if (next !== shift) setShift(next)
        }, [open, above, anchor, shift])

        if (!status.enabled || anchor === null || text.length === 0) return null

        const lookup = async (tab) => {
          if (busy) return
          setBusy(true)
          showOpen(false)
          store.set({ ...store.get(), phase: 'loading', text, result: null, error: null, tab })
          try {
            const result = await postJson(ROUTE_TRANSLATE, { text })
            store.set({ ...store.get(), phase: 'ready', text, result, error: null, tab })
          } catch (error) {
            store.set({
              ...store.get(),
              phase: 'error',
              text,
              result: null,
              error: error instanceof Error ? error.message : 'request failed',
              tab,
            })
          } finally {
            setBusy(false)
          }
        }

        return h('div', {
          className: 'vt-float',
          ref: clusterRef,
          style: { left: `${String(anchor.left)}px`, top: `${String(anchor.top)}px` },
        },
          h('div', { className: 'vt-cluster' },
            h('button', {
              type: 'button',
              className: 'vt-main',
              ref: mainRef,
              'data-open': open ? 'true' : 'false',
              'data-busy': busy || phase === 'loading' ? 'true' : 'false',
              'aria-expanded': open ? 'true' : 'false',
              'aria-label': t('float.expand'),
              // The toggle happens on press, not on click: Chat dismisses its pill
              // on this same pointerdown and no click follows if anything moves.
              onPointerDown: event => {
                event.preventDefault()
                event.stopPropagation()
                holdRef.current = Date.now()
                showOpen(!openRef.current)
              },
              // Keyboard activation sends a click with detail 0 and no preceding
              // press, so it needs this path; a mouse click that follows the press
              // above carries detail 1 and must not toggle back.
              onClick: event => {
                if (event.detail === 0) showOpen(!openRef.current)
              },
              onPointerUp: () => { holdRef.current = 0 },
              onPointerCancel: () => { holdRef.current = 0 },
            }, busy || phase === 'loading'
              ? t('pill.busy')
              : [t('float.main'), h('span', { key: 'c', className: 'vt-caret' }, open ? '▴' : '▾')]),
            open
              ? h('div', {
                  className: 'vt-menu',
                  role: 'menu',
                  ref: menuRef,
                  'data-side': above ? 'top' : 'bottom',
                  style: shift === 0 ? undefined : { transform: `translateX(${String(shift)}px)` },
                },
                  h('button', {
                    type: 'button',
                    role: 'menuitem',
                    className: 'vt-menu-item',
                    'data-tone': 'primary',
                    disabled: busy,
                    onPointerDown: event => {
                      event.preventDefault()
                      holdRef.current = Date.now()
                    },
                    onClick: () => { void lookup('dict') },
                  }, t('float.lookup')),
                  h('button', {
                    type: 'button',
                    role: 'menuitem',
                    className: 'vt-menu-item',
                    disabled: busy,
                    onPointerDown: event => {
                      event.preventDefault()
                      holdRef.current = Date.now()
                    },
                    onClick: () => { void lookup('book') },
                  }, t('float.add')),
                  h('div', { className: 'vt-menu-sep' }),
                  h('button', {
                    type: 'button',
                    role: 'menuitem',
                    className: 'vt-menu-item',
                    onPointerDown: event => {
                      event.preventDefault()
                      holdRef.current = Date.now()
                    },
                    onClick: () => {
                      showOpen(false)
                      store.set({ ...store.get(), phase: 'ready', text: '', result: null, error: null, tab: 'book' })
                    },
                  }, t('float.notebook')))
              : null))
      }
    }

    /** Render the dictionary block of the overlay. */
    function DictionaryBody(props) {
      const { t } = props
      const card = props.dictionary
      const sections = []
      if (card === null || card === undefined) {
        sections.push(h('div', { key: 'none', className: 'vt-empty' }, t('panel.noDictionary')))
        return sections
      }
      const phonetic = []
      if (card.phonetic?.uk !== undefined) {
        phonetic.push(h('span', { key: 'uk' }, h('span', null, `英 /${card.phonetic.uk}/`),
          card.audio?.uk !== undefined
            ? h('button', {
                key: 'uk-a',
                type: 'button',
                className: 'vt-sound',
                'aria-label': t('panel.pronounceUk'),
                onClick: () => { playAudio(card.audio.uk) },
              }, '🔊')
            : null))
      }
      if (card.phonetic?.us !== undefined) {
        phonetic.push(h('span', { key: 'us' }, h('span', null, `美 /${card.phonetic.us}/`),
          card.audio?.us !== undefined
            ? h('button', {
                key: 'us-a',
                type: 'button',
                className: 'vt-sound',
                'aria-label': t('panel.pronounceUs'),
                onClick: () => { playAudio(card.audio.us) },
              }, '🔊')
            : null))
      }
      sections.push(h('div', { key: 'head', className: 'vt-word' },
        h('span', { className: 'vt-word-text' }, card.word ?? props.text),
        phonetic.length > 0 ? h('span', { className: 'vt-phonetic' }, phonetic) : null))
      if (card.exams !== undefined && card.exams.length > 0) {
        sections.push(h('div', { key: 'exams', className: 'vt-tags' },
          card.exams.map((exam, index) => h('span', { key: `${exam}-${String(index)}`, className: 'vt-tag' }, exam))))
      }
      if (card.translations !== undefined && card.translations.length > 0) {
        sections.push(h('div', { key: 'defs', className: 'vt-sect' },
          h('div', { className: 'vt-sect-t' }, t('panel.definitions')),
          card.translations.map((line, index) => h('div', { key: String(index), className: 'vt-line' }, line))))
      }
      if (card.collins !== null && card.collins !== undefined) {
        sections.push(h('div', { key: 'collins', className: 'vt-sect' },
          h('div', { className: 'vt-sect-t' }, `${t('panel.collins')}${card.collins.star.length > 0 ? ` ★${card.collins.star}` : ''}`),
          card.collins.entries.map((entry, index) => h('div', { key: String(index), className: 'vt-line' },
            entry.pos.length > 0 ? h('span', { className: 'vt-pos' }, entry.pos) : null,
            h('span', null, entry.text)))))
      }
      if (card.forms !== undefined && card.forms.length > 0) {
        sections.push(h('div', { key: 'forms', className: 'vt-sect' },
          h('div', { className: 'vt-sect-t' }, t('panel.forms')),
          h('div', { className: 'vt-line' }, card.forms.map(form => `${form.name}: ${form.value}`).join('　'))))
      }
      if (card.phrases !== undefined && card.phrases.length > 0) {
        sections.push(h('div', { key: 'phrs', className: 'vt-sect' },
          h('div', { className: 'vt-sect-t' }, t('panel.phrases')),
          card.phrases.map((phrase, index) => h('div', { key: String(index), className: 'vt-line' },
            h('span', { className: 'vt-pos' }, phrase.head),
            h('span', null, phrase.body)))))
      }
      if (card.examples !== undefined && card.examples.length > 0) {
        sections.push(h('div', { key: 'ex', className: 'vt-sect' },
          h('div', { className: 'vt-sect-t' }, t('panel.examples')),
          card.examples.map((example, index) => h('div', { key: String(index), className: 'vt-ex' },
            h('div', null, example.en),
            h('div', { className: 'vt-ex-zh' }, example.zh)))))
      }
      return sections
    }

    /** Render the notebook list. */
    function NotebookBody(props) {
      const { t } = props
      const all = props.words
      if (all.length === 0) return h('div', { className: 'vt-empty' }, t('panel.empty'))
      const query = (props.query ?? '').trim().toLowerCase()
      // Search covers the spelling, the translation, and the note, because that
      // is everything a user can remember about a word they filed earlier.
      const words = query.length === 0
        ? all
        : all.filter(word => `${word.word ?? ''} ${word.translation ?? ''} ${word.note ?? ''}`
            .toLowerCase().includes(query))
      const header = h('div', { className: 'vt-search', key: 'search' },
        h('input', {
          type: 'search',
          value: props.query ?? '',
          placeholder: t('panel.search'),
          'aria-label': t('panel.search'),
          onChange: event => { props.onQuery(event.target.value) },
        }),
        query.length === 0
          ? null
          : h('span', { className: 'vt-search-count' },
              t('panel.searchCount').replace('{shown}', String(words.length)).replace('{total}', String(all.length))))
      if (words.length === 0) {
        return h('div', null, header, h('div', { className: 'vt-empty' }, t('panel.searchNone')))
      }
      return h('div', null, header, h('div', { className: 'vt-list' }, words.map(word => {
        const badge = word.shanbay === 'synced'
          ? { state: 'synced', label: t('panel.synced') }
          : word.shanbay === 'unmatched'
            ? { state: 'unmatched', label: t('panel.unmatched') }
            : word.shanbay === 'failed'
              ? { state: 'failed', label: t('panel.syncFailed') }
              : { state: 'pending', label: t('panel.waiting') }
        const learning = word.shanbayLearned === true
          ? h('span', { className: 'vt-badge', 'data-state': 'synced' }, t('panel.learned'))
          : null
        const noteState = word.shanbayNote === 'written'
          ? h('span', { className: 'vt-badge', 'data-state': 'synced' }, t('panel.noteWritten'))
          : word.shanbayNote === 'failed'
            ? h('span', { className: 'vt-badge', 'data-state': 'failed' }, t('panel.noteFailed'))
            : null
        const expanded = props.expanded === word.key
        const hasNote = word.note !== undefined && word.note.length > 0
        return h('div', { key: word.key, className: 'vt-item' },
          h('div', { className: 'vt-item-h' },
            h('span', { className: 'vt-item-w' }, word.word),
            h('span', { className: 'vt-item-t' }, word.translation ?? '')),
          // One note line by default: a full note per row buried the list.
          hasNote
            ? h('div', {
                className: 'vt-item-n',
                'data-expanded': expanded ? 'true' : 'false',
                title: expanded ? t('panel.collapseNote') : t('panel.expandNote'),
                onClick: () => { props.onExpand(expanded ? null : word.key) },
              }, word.note)
            : null,
          h('div', { className: 'vt-item-m' },
            h('span', { className: 'vt-badge', 'data-state': badge.state }, badge.label),
            learning,
            noteState,
            h('button', {
              type: 'button',
              className: 'vt-link',
              disabled: props.busy === true,
              onClick: () => { void props.onNote(word.key) },
            }, t('panel.aiNote')),
            h('button', {
              type: 'button',
              className: 'vt-link',
              disabled: props.busy === true || !hasNote,
              onClick: () => { void props.onPushNote(word.key) },
            }, t('panel.pushNote')),
            h('button', {
              type: 'button',
              className: 'vt-link',
              onClick: () => { void props.onDelete(word.key) },
            }, t('panel.delete'))))
      })))
    }

    /** Render the Shanbay progress read-back. */
    function ProgressBody(props) {
      const { t, progress } = props
      if (progress === null) return h('div', { className: 'vt-empty' }, t('panel.progressEmpty'))
      if (typeof progress.failed === 'string' && progress.failed.length > 0) {
        return h('div', { className: 'vt-err' }, `${t('panel.progressFailed')}${progress.failed}`)
      }
      const sections = []
      const book = progress.customBook ?? null

      if (book !== null) {
        sections.push(h('div', { key: 'cur', className: 'vt-sect' },
          h('div', { className: 'vt-sect-t' }, t('panel.progress')),
          h('div', { className: 'vt-line' }, book.name ?? book.bookId ?? ''),
          book.onDesk === false
            ? h('div', { className: 'vt-line' }, t('panel.notOnDesk'))
            : h('div', null,
                h('div', { className: 'vt-line' },
                  `${t('panel.todayNew')}: ${String(book.newDone ?? 0)} / ${String(book.newTotal ?? 0)}`),
                h('div', { className: 'vt-line' },
                  `${t('panel.todayReview')}: ${String(book.reviewDone ?? 0)} / ${String(book.reviewTotal ?? 0)}`))))
      }

      if (Array.isArray(progress.collections) && progress.collections.length > 0) {
        sections.push(h('div', { key: 'col', className: 'vt-sect' },
          h('div', { className: 'vt-sect-t' }, t('panel.collection')),
          progress.collections.map((entry, index) => h('div', { key: String(index), className: 'vt-line' },
            h('span', { className: 'vt-pos' }, entry.name ?? ''),
            h('span', null, `${String(entry.learned ?? 0)} / ${String(entry.total ?? 0)}`)))))
      }

      if (Array.isArray(progress.books) && progress.books.length > 0) {
        sections.push(h('div', { key: 'desk', className: 'vt-sect' },
          h('div', { className: 'vt-sect-t' }, t('panel.deskBooks')),
          progress.books.map((entry, index) => h('div', { key: String(index), className: 'vt-line' },
            h('span', { className: 'vt-pos' }, entry.name ?? ''),
            h('span', null,
              `${String(entry.finishedCount ?? 0)} / ${String(entry.totalCount ?? 0)}`)))))
      }

      if (sections.length === 0) return h('div', { className: 'vt-empty' }, t('panel.progressEmpty'))
      return h('div', null, sections)
    }

    /** The frame-wide overlay hosting the dictionary card and the notebook. */
    function makeOverlay(store, notebook, t) {
      return function VocabOverlay() {
        const state = useStore(store)
        const list = useStore(notebook)
        const [tab, setTab] = React.useState('dict')
        const [note, setNote] = React.useState('')
        const [busy, setBusy] = React.useState(false)
        const [progress, setProgress] = React.useState(null)
        const [query, setQuery] = React.useState('')
        const [expanded, setExpanded] = React.useState(null)
        const panelRef = React.useRef(null)

        const open = state.phase !== 'idle'

        // The floating cluster decides which tab the card opens on.
        React.useEffect(() => {
          if (state.tab === 'dict' || state.tab === 'book' || state.tab === 'progress') setTab(state.tab)
        }, [state.tab, state.text, state.phase])

        React.useEffect(() => {
          if (!open) return undefined
          if (panelRef.current !== null) panelRef.current.focus()
          const onKey = event => {
            if (event.key === 'Escape') {
              event.stopPropagation()
              store.set({ ...store.get(), phase: 'idle' })
            }
          }
          window.addEventListener('keydown', onKey, true)
          return () => { window.removeEventListener('keydown', onKey, true) }
        }, [open])

        React.useEffect(() => { setNote('') }, [state.text, tab])

        // The progress tab reads Shanbay the moment it becomes visible. This must
        // stay above the early return: a hook below it would change the hook count
        // between the closed and the open render.
        React.useEffect(() => {
          if (!open || tab !== 'progress') return
          if (progress !== null) return
          void loadProgress()
        }, [open, tab, progress])

        if (!open) return null

        const card = state.result?.dictionary ?? null
        const translation = state.result?.translation ?? null

        const addToNotebook = async () => {
          if (busy) return
          setBusy(true)
          try {
            const reply = await postJson(ROUTE_WORDS, {
              action: 'add',
              word: card?.word ?? state.text,
              phonetic: card?.phonetic?.uk ?? card?.phonetic?.us ?? '',
              translation: translation ?? (card?.translations?.[0] ?? ''),
              definitions: card?.translations ?? [],
              context: state.text.slice(0, 600),
              note,
            })
            notebook.set(reply.words ?? [])
            setTab('book')
          } catch {
            /* the failure is visible through the unchanged notebook state */
          } finally {
            setBusy(false)
          }
        }

        const syncNow = async () => {
          if (busy) return
          setBusy(true)
          try {
            // `push` is the one-edit-a-day path; `sync` only makes sense for the
            // notebook sink, where a bulk upload has no daily fork.
            const reply = await postJson(ROUTE_WORDS, { action: 'push' })
            notebook.set(reply.words ?? [])
          } catch {
            /* stays as it was */
          } finally {
            setBusy(false)
          }
        }

        const remove = async key => {
          try {
            const reply = await postJson(ROUTE_WORDS, { action: 'delete', key })
            notebook.set(reply.words ?? [])
          } catch {
            /* stays as it was */
          }
        }

        const generateNote = async key => {
          if (busy) return
          setBusy(true)
          try {
            const reply = await postJson(ROUTE_WORDS, { action: 'generate-note', key })
            notebook.set(reply.words ?? [])
          } catch {
            /* stays as it was */
          } finally {
            setBusy(false)
          }
        }

        const pushNote = async key => {
          if (busy) return
          setBusy(true)
          try {
            const reply = await postJson(ROUTE_WORDS, { action: 'push-note', key })
            notebook.set(reply.words ?? [])
          } catch {
            /* stays as it was */
          } finally {
            setBusy(false)
          }
        }

        const loadProgress = async () => {
          if (busy) return
          setBusy(true)
          try {
            const reply = await getJson(ROUTE_PROGRESS)
            setProgress(reply)
            // Per-word learned flags only exist for a custom book (Shanbay R4);
            // a collection reports an aggregate count instead.
            if (reply.sink === 'custom-book' && typeof reply.bookId === 'string' && reply.bookId.length > 0) {
              const synced = await postJson(ROUTE_WORDS, { action: 'learned' })
              notebook.set(synced.words ?? [])
            }
          } catch (error) {
            // A failed read must not look like an empty account: `failed` keeps
            // the tab from claiming there is nothing there.
            setProgress({ failed: String(error?.message ?? error ?? ''), configured: false, collections: [], books: [], customBook: null })
          } finally {
            setBusy(false)
          }
        }

        // A malformed payload must never blank the whole panel: the slot renderer
        // turns a throw into an empty `data-slot-error` div with no message.
        const body = (() => { try { return tab === 'dict'
          ? h('div', null,
              h('div', { className: 'vt-src' }, state.text),
              state.phase === 'loading'
                ? h('div', { className: 'vt-empty' }, t('pill.busy'))
                : state.phase === 'error'
                  ? h('div', { className: 'vt-err' }, `${t('panel.failed')}: ${state.error ?? ''}`)
                  : h('div', null,
                      translation !== null && translation.length > 0
                        ? h('div', { className: 'vt-sect' },
                            h('div', { className: 'vt-sect-t' }, t('panel.translate')),
                            h('div', { className: 'vt-line' }, translation))
                        : null,
                      DictionaryBody({ dictionary: card, text: state.text, t }),                      state.phase === 'ready'
                        ? h('div', { className: 'vt-row' },
                            h('button', {
                              type: 'button',
                              className: 'vt-btn',
                              'data-tone': 'primary',
                              disabled: busy,
                              onClick: () => { void addToNotebook() },
                            }, t('panel.add')),
                            h('textarea', {
                              className: 'vt-note',
                              value: note,
                              placeholder: t('panel.note'),
                              onChange: event => { setNote(event.target.value) },
                            }))
                        : null))
          : tab === 'progress'
            ? h('div', null,
                ProgressBody({ t, progress }),
                h('div', { className: 'vt-row' },
                  h('button', {
                    type: 'button',
                    className: 'vt-btn',
                    disabled: busy,
                    onClick: () => { void loadProgress() },
                  }, t('panel.progressRefresh'))))
            : h('div', null,
                NotebookBody({
                  words: list,
                  t,
                  busy,
                  query,
                  expanded,
                  onQuery: setQuery,
                  onExpand: setExpanded,
                  onDelete: remove,
                  onNote: generateNote,
                  onPushNote: pushNote,
                }),
                list.length > 0
                  ? h('div', { className: 'vt-row' },
                      h('button', {
                        type: 'button',
                        className: 'vt-btn',
                        disabled: busy,
                        onClick: () => { void syncNow() },
                      }, t('panel.syncNow')))
                  : null)
        } catch (error) {
          return h('div', { className: 'vt-err' },
            `${t('panel.failed')}: ${error instanceof Error ? error.message : String(error)}`)
        } })()

        try {
        return h('div', { className: 'vt-layer' },
          h('div', { className: 'vt-scrim', onClick: () => { store.set({ ...store.get(), phase: 'idle' }) } }),
          h('div', {
            className: 'vt-panel',
            role: 'dialog',
            'aria-modal': 'false',
            'aria-label': t('settings.title'),
            tabIndex: -1,
            ref: panelRef,
          },
            h('div', { className: 'vt-head' },
              h('div', { className: 'vt-tabs' },
                h('button', {
                  type: 'button',
                  className: 'vt-tab',
                  'data-active': tab === 'dict' ? 'true' : 'false',
                  onClick: () => { setTab('dict') },
                }, t('panel.dictionary')),
                h('button', {
                  type: 'button',
                  className: 'vt-tab',
                  'data-active': tab === 'book' ? 'true' : 'false',
                  onClick: () => { setTab('book') },
                }, `${t('panel.notebook')}${list.length > 0 ? ` ${String(list.length)}` : ''}`),
                h('button', {
                  type: 'button',
                  className: 'vt-tab',
                  'data-active': tab === 'progress' ? 'true' : 'false',
                  onClick: () => { setTab('progress') },
                }, t('panel.progress'))),
              h('button', {
                type: 'button',
                className: 'vt-close',
                'aria-label': t('panel.close'),
                onClick: () => { store.set({ ...store.get(), phase: 'idle' }) },
              }, '✕')),
            h('div', { className: 'vt-body' }, body)))
        } catch (error) {
          return h('div', { className: 'vt-layer' },
            h('div', { className: 'vt-panel' },
              h('div', { className: 'vt-body' },
                h('div', { className: 'vt-err' },
                  `render: ${error instanceof Error ? error.message : String(error)}`))))
        }
      }
    }

    /**
     * The notebook page shown in the main column.
     *
     * It reuses the same bodies the overlay renders, so a word looks and behaves
     * the same whether it is reached from a selection or from the sidebar.
     */
    function makePage(notebook, statusStore, t) {
      return function VocabPage() {
        const list = useStore(notebook)
        const status = useStore(statusStore)
        const [tab, setTab] = React.useState('book')
        const [busy, setBusy] = React.useState(false)
        const [progress, setProgress] = React.useState(null)
        const [query, setQuery] = React.useState('')
        const [expanded, setExpanded] = React.useState(null)
        const [error, setError] = React.useState(null)

        const refresh = React.useCallback(async () => {
          try {
            const reply = await getJson(ROUTE_WORDS)
            notebook.set(Array.isArray(reply.words) ? reply.words : [])
            setError(null)
          } catch (failure) {
            setError(failure instanceof Error ? failure.message : String(failure))
          }
        }, [])

        // The page owns no session, so it reads the notebook on mount and after
        // every mutation; a word added from the conversation appears here too.
        React.useEffect(() => { void refresh() }, [refresh])

        const loadProgress = async () => {
          if (busy) return
          setBusy(true)
          try {
            setProgress(await getJson(ROUTE_PROGRESS))
          } catch (failure) {
            setProgress({
              failed: failure instanceof Error ? failure.message : String(failure),
              configured: false,
              collections: [],
              books: [],
              customBook: null,
            })
          } finally {
            setBusy(false)
          }
        }

        React.useEffect(() => {
          if (tab === 'progress' && progress === null) void loadProgress()
        }, [tab, progress])

        const run = async body => {
          if (busy) return
          setBusy(true)
          try {
            const reply = await postJson(ROUTE_WORDS, body)
            if (Array.isArray(reply.words)) notebook.set(reply.words)
            setError(null)
          } catch (failure) {
            setError(failure instanceof Error ? failure.message : String(failure))
          } finally {
            setBusy(false)
          }
        }

        return h('div', { className: 'vt-page' },
          h('div', { className: 'vt-page-in' },
            h('div', { className: 'vt-page-h' },
              h('div', null,
                h('div', { className: 'vt-page-t' }, t('page.title')),
                h('div', { className: 'vt-page-s' },
                  `${String(list.length)} ${t('page.count')}`
                  + (status.pendingWords > 0 ? ` · ${String(status.pendingWords)} ${t('page.pending')}` : '')
                  + (status.unmatchedWords > 0 ? ` · ${String(status.unmatchedWords)} ${t('panel.unmatched')}` : ''))),
              h('div', { className: 'vt-tabs' },
                h('button', {
                  type: 'button',
                  className: 'vt-tab',
                  'data-active': tab === 'book' ? 'true' : 'false',
                  onClick: () => { setTab('book') },
                }, t('panel.notebook')),
                h('button', {
                  type: 'button',
                  className: 'vt-tab',
                  'data-active': tab === 'progress' ? 'true' : 'false',
                  onClick: () => { setTab('progress') },
                }, t('panel.progress')))),
            error === null ? null : h('div', { className: 'vt-err' }, error),
            tab === 'progress'
              ? h('div', null,
                  ProgressBody({ t, progress }),
                  h('div', { className: 'vt-row' },
                    h('button', {
                      type: 'button',
                      className: 'vt-btn',
                      disabled: busy,
                      onClick: () => { void loadProgress() },
                    }, t('panel.progressRefresh'))))
              : h('div', { className: 'vt-page-list' },
                  NotebookBody({
                    words: list,
                    t,
                    busy,
                    query,
                    expanded,
                    onQuery: setQuery,
                    onExpand: setExpanded,
                    onDelete: key => { void run({ action: 'delete', key }) },
                    onNote: key => { void run({ action: 'generate-note', key }) },
                    onPushNote: key => { void run({ action: 'push-note', key }) },
                  }),
                  list.length > 0
                    ? h('div', { className: 'vt-row' },
                        h('button', {
                          type: 'button',
                          className: 'vt-btn',
                          disabled: busy,
                          onClick: () => { void run({ action: 'push' }) },
                        }, t('panel.syncNow')))
                    : null)))
      }
    }

    /**
     * The sidebar glyph for the notebook entry.
     *
     * The sidebar draws the button, the label, and the selected state; this only
     * supplies the mark, at the edge length it asks for.
     */
    function VocabPanelIcon(props) {
      const size = typeof props.size === 'number' ? props.size : 20
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 20 20',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
      },
        h('path', { d: 'M4 3.5h8.5A1.5 1.5 0 0 1 14 5v11.5H5.5A1.5 1.5 0 0 1 4 15z' }),
        h('path', { d: 'M4 13.5h10' }),
        h('path', { d: 'M16 5.5v9' }))
    }

    /** The bundle's settings page. */
    function makeSettings(t, refreshStatus) {
      return function VocabSettings() {
        const [status, setStatus] = React.useState(null)
        const [keyDraft, setKeyDraft] = React.useState('')
        const [message, setMessage] = React.useState(null)
        const [busy, setBusy] = React.useState(false)

        React.useEffect(() => {
          let alive = true
          void getJson(ROUTE_STATUS)
            .then(next => { if (alive) setStatus(next) })
            .catch(() => { if (alive) setStatus({ unavailable: true }) })
          return () => { alive = false }
        }, [])

        const save = async patch => {
          if (busy) return
          setBusy(true)
          setMessage(null)
          try {
            const next = await postJson(ROUTE_CONFIG, patch)
            setStatus(next)
            refreshStatus()
            setMessage({ kind: 'ok', text: t('settings.saved') })
          } catch (error) {
            setMessage({ kind: 'error', text: error instanceof Error ? error.message : t('settings.failed') })
          } finally {
            setBusy(false)
          }
        }

        const saveKey = async () => {
          if (busy) return
          setBusy(true)
          setMessage(null)
          try {
            await postJson(ROUTE_WORDS, { action: 'shanbay-key', key: keyDraft })
            const next = await getJson(ROUTE_STATUS)
            setStatus(next)
            setKeyDraft('')
            setMessage({ kind: 'ok', text: t('settings.saved') })
          } catch (error) {
            setMessage({ kind: 'error', text: error instanceof Error ? error.message : t('settings.failed') })
          } finally {
            setBusy(false)
          }
        }

        const testKey = async () => {
          if (busy) return
          setBusy(true)
          setMessage(null)
          try {
            const reply = await postJson(ROUTE_WORDS, { action: 'shanbay-test' })
            setMessage({
              kind: reply.ok ? 'ok' : 'error',
              text: reply.ok
                ? `${t('settings.configured')}${typeof reply.user === 'string' ? ` — ${reply.user}` : ''}`
                : (reply.message ?? t('settings.failed')),
            })
          } catch (error) {
            setMessage({ kind: 'error', text: error instanceof Error ? error.message : t('settings.failed') })
          } finally {
            setBusy(false)
          }
        }

        const pushNow = async () => {
          if (busy) return
          setBusy(true)
          setMessage(null)
          try {
            const reply = await postJson(ROUTE_WORDS, { action: 'push' })
            const report = reply.report ?? {}
            if (typeof report.forkedBookId === 'string') {
              setMessage({ kind: 'error', text: t('settings.pushForked').replace('{name}', report.forkedName ?? report.forkedBookId) })
            } else if (report.ok && report.fellBackTo === 'collection') {
              // The words are safe in the collection; say so instead of claiming
              // the custom book was edited.
              setMessage({
                kind: 'ok',
                text: t('settings.pushFallback').replace('{count}', String(report.count ?? 0)),
              })
            } else if (report.ok) {
              setMessage({ kind: 'ok', text: t('settings.pushDone').replace('{count}', String(report.count ?? 0)) })
            } else if (report.reason === 'already-pushed-today') {
              setMessage({ kind: 'error', text: t('settings.pushDayUsed') })
            } else if (report.reason === 'nothing-pending') {
              setMessage({ kind: 'ok', text: t('settings.pushNothing') })
            } else {
              setMessage({ kind: 'error', text: report.reason ?? t('settings.failed') })
            }
            setStatus(await getJson(ROUTE_STATUS))
          } catch (error) {
            setMessage({ kind: 'error', text: error instanceof Error ? error.message : t('settings.failed') })
          } finally {
            setBusy(false)
          }
        }

        const resetDay = async () => {
          if (busy) return
          setBusy(true)
          setMessage(null)
          try {
            await postJson(ROUTE_WORDS, { action: 'reset-push-day' })
            setStatus(await getJson(ROUTE_STATUS))
            setMessage({ kind: 'ok', text: t('settings.saved') })
          } catch (error) {
            setMessage({ kind: 'error', text: error instanceof Error ? error.message : t('settings.failed') })
          } finally {
            setBusy(false)
          }
        }

        if (status === null) return h('div', { className: 'vt-empty' }, '…')

        /** One titled section, so related settings read as a block. Rest args: callers pass many fields. */
        const group = (key, title, hint, ...children) => h('div', { className: 'vt-group', key },
          h('div', { className: 'vt-group-t' }, title),
          hint === null ? null : h('div', { className: 'vt-group-d' }, hint),
          children)

        // The custom-book sink keeps words here until one push a day, because
        // Shanbay counts an edit per book per day and a second one forks a book.
        const customSink = (status.shanbaySink ?? 'custom-book') === 'custom-book'
        const sinkFields = customSink
          ? [
              h('div', { className: 'vt-field', key: 'book' },
                h('div', { className: 'vt-field-l' }, t('settings.bookId')),
                h('input', {
                  className: 'vt-input',
                  placeholder: t('settings.bookIdHint'),
                  defaultValue: status.shanbayBookId ?? '',
                  onBlur: event => {
                    const next = event.target.value.trim()
                    if (next !== (status.shanbayBookId ?? '')) void save({ shanbayBookId: next })
                  },
                }),
                h('div', { className: 'vt-field-d' }, t('settings.bookIdHint')),
                h('div', { className: 'vt-field-d' }, t('settings.sinkBookHint'))),
              h('div', { className: 'vt-field', key: 'name' },
                h('div', { className: 'vt-field-l' }, t('settings.bookName')),
                h('input', {
                  className: 'vt-input',
                  maxLength: 20,
                  defaultValue: status.shanbayBookName ?? '',
                  onBlur: event => {
                    const next = event.target.value.trim()
                    if (next.length > 0 && next !== status.shanbayBookName) void save({ shanbayBookName: next })
                  },
                }),
                h('div', { className: 'vt-field-d' }, t('settings.bookNameHint'))),
              h('div', { className: 'vt-field', key: 'daily' },
                h(Switch, {
                  checked: status.shanbayDailyPush === true,
                  label: t('settings.dailyPush'),
                  onChange: next => { void save({ shanbayDailyPush: next }) },
                }),
                h('div', { className: 'vt-field-d' }, t('settings.dailyPushHint'))),
              status.shanbayDailyPush === true
                ? h('div', { className: 'vt-field', key: 'hour' },
                    h('div', { className: 'vt-field-l' }, t('settings.pushHours')),
                    h('input', {
                      className: 'vt-input',
                      type: 'text',
                      defaultValue: status.shanbayPushHours ?? '9,14,21',
                      onBlur: event => {
                        const next = event.target.value.trim()
                        if (next.length > 0 && next !== status.shanbayPushHours) void save({ shanbayPushHours: next })
                      },
                    }),
                    h('div', { className: 'vt-field-d' }, t('settings.pushHoursHint')),
                    status.pushSlot
                      ? h('div', { className: 'vt-field-d' },
                          t('settings.pushSlot') + '：' + String(status.pushSlot))
                      : null)
                : null,
              h('div', { className: 'vt-field', key: 'pushstate' },
                h('div', { className: 'vt-field-d' },
                  status.pushedToday === true
                    ? t('settings.pushDayUsed')
                    : (status.pendingWords > 0
                        ? t('settings.pushPending').replace('{count}', String(status.pendingWords))
                        : t('settings.pushNothing'))),
                h('div', { className: 'vt-row' },
                  h('button', {
                    type: 'button',
                    className: 'vt-btn',
                    'data-tone': 'primary',
                    disabled: busy || status.pushedToday === true || status.pendingWords === 0 || status.shanbayConfigured !== true,
                    onClick: () => { void pushNow() },
                  }, t('settings.pushNow')),
                  status.pushedToday === true
                    ? h('button', {
                        type: 'button',
                        className: 'vt-btn',
                        disabled: busy,
                        onClick: () => { void resetDay() },
                      }, t('settings.pushReset'))
                    : null)),
            ]
          : [
              h('div', { className: 'vt-field', key: 'type' },
                h('div', { className: 'vt-field-l' }, t('settings.shanbayBook')),
                h('input', {
                  className: 'vt-input',
                  type: 'number',
                  min: 0,
                  defaultValue: status.shanbayBookType ?? 0,
                  onBlur: event => {
                    const next = Number(event.target.value)
                    if (Number.isFinite(next) && next !== status.shanbayBookType) void save({ shanbayBookType: Math.round(next) })
                  },
                })),
            ]

        return h('div', { className: 'vt-form' },
          h('div', { className: 'vt-field' },
            h('div', { className: 'vt-field-l' }, t('settings.title')),
            h('div', { className: 'vt-field-d' }, t('settings.description'))),

          group('selection', t('settings.groupSelection'), t('settings.groupSelectionHint'),
            h('div', { className: 'vt-field' },
              h(Switch, {
                checked: status.enabled === true,
                label: t('settings.enabled'),
                onChange: next => { void save({ enabled: next }) },
              }),
              h('div', { className: 'vt-field-d' }, t('settings.enabledHint'))),
            h('div', { className: 'vt-field' },
              h('div', { className: 'vt-field-l' }, t('settings.maxChars')),
              h('input', {
                className: 'vt-input',
                type: 'number',
                min: 2,
                max: 2000,
                defaultValue: status.maxSelectionChars ?? 400,
                onBlur: event => {
                  const next = Number(event.target.value)
                  if (Number.isFinite(next) && next !== status.maxSelectionChars) void save({ maxSelectionChars: Math.round(next) })
                },
              })),
            h('div', { className: 'vt-field' },
              h('div', { className: 'vt-field-l' }, t('settings.targetLanguage')),
              h('input', {
                className: 'vt-input',
                defaultValue: status.targetLanguage ?? 'zh-CN',
                onBlur: event => {
                  const next = event.target.value.trim()
                  if (next.length > 0 && next !== status.targetLanguage) void save({ targetLanguage: next })
                },
              })),
            h('div', { className: 'vt-field' },
              h('div', { className: 'vt-field-l' }, t('settings.provider')),
              h('select', {
                className: 'vt-input',
                value: status.provider ?? 'bing',
                onChange: event => { void save({ provider: event.target.value }) },
              }, h('option', { value: 'bing' }, 'Bing'), h('option', { value: 'google' }, 'Google')))),

          group('dictionary', t('settings.groupDictionary'), t('settings.groupDictionaryHint'),
            h('div', { className: 'vt-field' },
              h(Switch, {
                checked: status.dictionary === true,
                label: t('settings.dictionary'),
                onChange: next => { void save({ dictionary: next }) },
              }),
              h('div', { className: 'vt-field-d' }, t('settings.dictionaryHint')))),

          group('shanbay', t('settings.groupShanbay'), t('settings.groupShanbayHint'),
            h('div', { className: 'vt-field' },
              h(Switch, {
                checked: status.shanbayAutoSync === true,
                label: t('settings.shanbayAuto'),
                onChange: next => { void save({ shanbayAutoSync: next }) },
              })),
            h('div', { className: 'vt-field' },
              h('div', { className: 'vt-field-l' }, t('settings.sink')),
              h('select', {
                className: 'vt-input',
                value: status.shanbaySink ?? 'custom-book',
                onChange: event => { void save({ shanbaySink: event.target.value }) },
              },
              h('option', { value: 'custom-book' }, t('settings.sinkBook')),
              h('option', { value: 'collection' }, t('settings.sinkCollection')))),
            ...sinkFields,
            h('div', { className: 'vt-field' },
              h('div', { className: 'vt-field-l' }, t('settings.shanbayKey')),
              h('div', { className: 'vt-field-d' }, status.shanbayConfigured ? t('settings.configured') : t('settings.notConfigured')),
              h('input', {
                className: 'vt-input',
                type: 'password',
                placeholder: 'osb_pat_…',
                value: keyDraft,
                onChange: event => { setKeyDraft(event.target.value) },
              }),
              h('div', { className: 'vt-field-d' }, t('settings.shanbayKeyHint')),
              h('div', { className: 'vt-row' },
                h('button', {
                  type: 'button',
                  className: 'vt-btn',
                  'data-tone': 'primary',
                  disabled: busy || keyDraft.trim().length === 0,
                  onClick: () => { void saveKey() },
                }, t('settings.save')),
                h('button', {
                  type: 'button',
                  className: 'vt-btn',
                  disabled: busy || !status.shanbayConfigured,
                  onClick: () => { void testKey() },
                }, t('settings.test')),
                h('button', {
                  type: 'button',
                  className: 'vt-btn',
                  disabled: busy || !status.shanbayConfigured,
                  onClick: async () => {
                    setBusy(true)
                    setMessage(null)
                    try {
                      await postJson(ROUTE_WORDS, { action: 'shanbay-key', key: '' })
                      setStatus(await getJson(ROUTE_STATUS))
                    } catch (error) {
                      setMessage({ kind: 'error', text: error instanceof Error ? error.message : t('settings.failed') })
                    } finally {
                      setBusy(false)
                    }
                  },
                }, t('settings.clear'))))),

          group('note', t('settings.groupNote'), t('settings.groupNoteHint'),
            h('div', { className: 'vt-field' },
              h(Switch, {
                checked: status.autoNote === true,
                label: t('settings.autoNote'),
                onChange: next => { void save({ autoNote: next }) },
              }),
              h('div', { className: 'vt-field-d' }, t('settings.autoNoteHint'))),
            h('div', { className: 'vt-field' },
              h('div', { className: 'vt-field-l' }, t('settings.noteModel')),
              h('input', {
                className: 'vt-input',
                placeholder: 'deepseek-account / deepseek-flash',
                defaultValue: `${status.noteProvider ?? 'deepseek-account'} / ${status.noteModel ?? 'deepseek-flash'}`,
                onBlur: event => {
                  const parts = event.target.value.split('/').map(part => part.trim())
                  const provider = parts[0] ?? ''
                  const model = parts[1] ?? ''
                  if (provider.length === 0 || model.length === 0) return
                  if (provider === (status.noteProvider ?? 'deepseek-account') && model === (status.noteModel ?? 'deepseek-flash')) return
                  void save({ noteProvider: provider, noteModel: model })
                },
              }),
              status.noteReady === false
                ? h('div', { className: 'vt-err' }, t('panel.noteFailed'))
                : null),
            h('div', { className: 'vt-field' },
              h('div', { className: 'vt-field-l' }, t('settings.noteTemplate')),
              h('textarea', {
                className: 'vt-note',
                rows: 10,
                defaultValue: status.noteTemplate ?? '',
                onBlur: event => {
                  const next = event.target.value
                  if (next.trim().length > 0 && next !== status.noteTemplate) void save({ noteTemplate: next })
                },
              }),
              h('div', { className: 'vt-field-d' }, t('settings.noteTemplateHint')))),

          message === null
            ? null
            : h('div', { className: message.kind === 'ok' ? 'vt-ok' : 'vt-err' }, message.text))
      }
    }

    return {
      inject: ['slots', 'locale', 'uiConversation'],
      apply(ctx) {
        // Diagnostic breadcrumbs: if a registration throws, the slot never fills
        // and the failure is otherwise invisible from the page.
        const trace = []
        globalThis.__vocabTrace = trace
        const step = name => { trace.push(name) }
        step('enter')
        const store = createStore({ phase: 'idle', text: '', result: null, error: null, tab: 'dict' })
        const notebook = createStore([])
        const statusStore = createStore({
          enabled: true,
          maxSelectionChars: 400,
          dictionary: true,
          targetLanguage: 'zh-CN',
          provider: 'bing',
          shanbayConfigured: false,
          notebookSize: 0,
        })

        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'vocab-translate: dictionaries')
        step('locale')

        // `t` resolves through the locale namespace the slot registration declares.
        const t = ctx.locale.bind(NS)
        step('bind')

        const refreshStatus = () => {
          void getJson(ROUTE_STATUS)
            .then(reply => { statusStore.set({ ...statusStore.get(), ...reply }) })
            .catch(() => {})
        }

        // Load the notebook and the settings once so the first open has data.
        refreshStatus()
        void getJson(ROUTE_WORDS).then(reply => { notebook.set(reply.words ?? []) }).catch(() => {})

        // Fallback for selections outside a text-interaction source, where the
        // shipped surface never appears at all.
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'vocab-translate-float',
          order: 30,
        }, makeFloat(store, statusStore, t)))
        step('float')

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'vocab-translate',
          order: 40,
        }, makeOverlay(store, notebook, t)))
        step('overlay')

        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: 'dsh-vocab-translate',
          locale: NS,
        }, makeSettings(t, refreshStatus)))
        step('settings')

        // The notebook as a first-class page: a sidebar entry beside 插件, and
        // the keyed `main` panel it opens. The sidebar draws the row itself from
        // the panellist entry, so only the glyph and the label come from here.
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
        }, makePage(notebook, statusStore, t)))
        step('main')

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 10,
          label: () => t('page.title'),
          locale: NS,
        }, VocabPanelIcon))
        step('panellist')
      },
    }
  },
})
