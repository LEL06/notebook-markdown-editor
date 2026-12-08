import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { marked } from 'marked';
import hljs from 'highlight.js/lib/common';
import 'highlight.js/styles/github-dark.css';
import './styles.css';
import './table.css';
import './theme.css';

const STORAGE_KEY = 'notebook_files';
const THEME_KEY = 'notebook_theme';
const ACTIVE_KEY = 'notebook_active_file';
const welcome = `# Welcome to The Notebook! 📓

This is your personal Markdown editor with **live preview** and local auto-save.

## Features

- ✨ Live Markdown preview
- 🎨 Syntax highlighting for code blocks
- 💾 Auto-save to browser storage
- 🔍 Search through your notes
- 📱 Responsive design

## Markdown Examples

**Bold text** and *italic text* help emphasize important ideas. You can also use ~~strikethrough text~~.

How to write them:

- Bold: \`**bold text**\`
- Italic: \`*italic text*\`
- Strikethrough: \`~~strikethrough~~\`

Inline code looks like this: \`const answer = 42;\`

How to write it: \`\`const answer = 42;\`\`

### Links and Images

[Visit Google](https://www.google.com)

### Unordered list

- First item
- Second item
  - Nested item

### Ordered list

1. Plan your idea
2. Write your Markdown
3. Review the preview

### Blockquote

> The best notes are the ones you can find and understand later.

### Code Blocks with Syntax Highlighting

\`\`\`python
def hello_world():
    print("Hello, World!")
    return True

if __name__ == "__main__":
    hello_world()
\`\`\`

\`\`\`javascript
const greet = (name) => {
    console.log(\`Hello, \${name}!\`);
    return true;
};

greet("World");
\`\`\`

\`\`\`json
{
    "name": "The Notebook",
    "version": "1.0.0",
    "features": ["markdown", "syntax-highlighting", "auto-save"]
}
\`\`\`

### Tables

| Feature | Status |
|---------|--------|
| Markdown | ✅ |
| Syntax Highlighting | ✅ |
| Auto-save | ✅ |

Happy writing! ✨
`;

const exampleNote = `# How to Create a Note

Use this example note as a quick guide.

## Create a new note

1. Click the **+ New** button in the Files panel.
2. Enter a title in the title field.
3. Write your Markdown in the editor.
4. Check the Preview panel to see the formatted result.

## Manage your notes

- Use the search box to find a note by title or content.
- Click a file in the list to open it.
- Click the **×** button beside a file to delete it.
- Your changes are saved automatically in this browser.

Try changing this example to practice!`;

const id = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const dateLabel = time => new Date(time).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function App() {
  const [files, setFiles] = useState(() => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved) return [
      { id: id(), title: 'Example Note', content: exampleNote, updatedAt: Date.now() },
      { id: id(), title: 'Welcome to The Notebook', content: welcome, updatedAt: Date.now() }
    ];
    const welcomeFile = saved.find(file => file.title === 'Welcome to The Notebook');
    if (welcomeFile && (!welcomeFile.content.includes('Visit Google') || welcomeFile.content.includes('| **Feature**') || welcomeFile.content.includes('Horizontal Rule'))) {
      return saved.map(file => file.id === welcomeFile.id ? { ...file, content: welcome, updatedAt: Date.now() } : file);
    }
    if (!saved.some(file => file.title === 'Example Note')) {
      return [...saved, { id: id(), title: 'Example Note', content: exampleNote, updatedAt: Date.now() }];
    }
    return [...saved].sort((a, b) => {
      if (a.title === 'Example Note') return -1;
      if (b.title === 'Example Note') return 1;
      return 0;
    });
  });
  const [activeId, setActiveId] = useState(() => localStorage.getItem(ACTIVE_KEY));
  const [query, setQuery] = useState('');
  const [dark, setDark] = useState(() => localStorage.getItem(THEME_KEY) === 'dark');
  const [deleteId, setDeleteId] = useState(null);
  const [saveMessage, setSaveMessage] = useState('Saved');
  const active = files.find(file => file.id === activeId) || files[0];

  useEffect(() => { if (!activeId && active) setActiveId(active.id); }, [activeId, active]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(files)); setSaveMessage('Saved'); }, [files]);
  useEffect(() => { if (active) localStorage.setItem(ACTIVE_KEY, active.id); }, [active]);
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); }, [dark]);
  useEffect(() => {
    const onKey = event => {
      const shortcut = event.ctrlKey || event.metaKey;
      if (shortcut && event.altKey && event.key.toLowerCase() === 'n') {
        event.preventDefault();
        createFile();
      }
      if (shortcut && event.key.toLowerCase() === 's') {
        event.preventDefault();
        saveNotes();
      }
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  });

  function createFile() { const file = { id: id(), title: 'Untitled', content: '', updatedAt: Date.now() }; setFiles(prev => [file, ...prev]); setActiveId(file.id); }
  function saveNotes() {
    setSaveMessage('Saving…');
    localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
    window.setTimeout(() => setSaveMessage('Saved just now'), 700);
  }
  function updateActive(patch) { if (!active) return; setSaveMessage('Saving…'); setFiles(prev => prev.map(file => file.id === active.id ? { ...file, ...patch, updatedAt: Date.now() } : file)); }
  function confirmDelete() { setFiles(prev => prev.filter(file => file.id !== deleteId)); if (deleteId === active?.id) setActiveId(files.find(file => file.id !== deleteId)?.id || null); setDeleteId(null); }
  const visibleFiles = useMemo(() => {
    const matches = files.filter(file => `${file.title} ${file.content}`.toLowerCase().includes(query.toLowerCase()));
    const starterRank = { 'Example Note': 1, 'Welcome to The Notebook': 2 };
    return [...matches].sort((a, b) => {
      const aRank = starterRank[a.title] || 0;
      const bRank = starterRank[b.title] || 0;
      if (aRank !== bRank) return aRank - bRank;
      return 0;
    });
  }, [files, query]);
  const renderer = new marked.Renderer();
  renderer.code = ({ text, lang }) => {
    const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext';
    const highlighted = language === 'plaintext' ? hljs.highlightAuto(text).value : hljs.highlight(text, { language }).value;
    return `<pre><code class="hljs language-${language}">${highlighted}</code></pre>`;
  };
  const html = active?.content ? marked.parse(active.content, { breaks: true, gfm: true, renderer }) : '';

  return <div className="app-shell">
    <header className="topbar"><div className="brand"><span className="brand-mark">✎</span><div><h1>The Notebook</h1><p>Markdown workspace</p></div></div><button className="button ghost" onClick={() => setDark(v => !v)}>{dark ? '☀️ Light mode' : '🌙 Dark mode'}</button></header>
    <main className="workspace">
      <aside className="panel files-panel"><div className="panel-heading"><div><span className="eyebrow">Library</span><h2>📁 Files</h2></div><button className="button primary" onClick={createFile}>+ New</button></div><label className="search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search files..." /></label><div className="file-list">{visibleFiles.length ? visibleFiles.map(file => <button className={`file-row ${file.id === active?.id ? 'selected' : ''}`} key={file.id} onClick={() => setActiveId(file.id)}><span className="file-icon">{file.id === active?.id ? '●' : '○'}</span><span className="file-meta"><strong>{file.title || 'Untitled'}</strong><small>{dateLabel(file.updatedAt)}</small></span><span className="delete" title="Delete file" onClick={e => { e.stopPropagation(); setDeleteId(file.id); }}>×</span></button>) : <p className="empty-files">No matching files.</p>}</div><div className="storage-note">⌘ <span>Saved locally in your browser</span></div></aside>
      <section className="panel editor-panel"><div className="panel-heading"><div><span className="eyebrow">Workspace</span><h2>✏️ Editor</h2></div><span className="save-status">● {saveMessage}</span></div><div className="editor-body">{active ? <><input className="title-input" value={active.title} onChange={e => updateActive({ title: e.target.value })} placeholder="Enter file name..."/><textarea className="markdown-editor" value={active.content} onChange={e => updateActive({ content: e.target.value })} placeholder="Start writing your Markdown here..." spellCheck="false"/></> : <div className="blank-state">Create a file to start writing.</div>}</div></section>
      <section className="panel preview-panel"><div className="panel-heading"><div><span className="eyebrow">Rendered output</span><h2>👁️ Preview</h2></div><span className="live-pill">LIVE</span></div><article className="preview-content">{html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <div className="empty-preview"><span>✦</span><p>Start typing to see the preview...</p><small>Your Markdown will appear here</small></div>}</article></section>
    </main>
    <section className="help"><div className="help-intro"><span className="eyebrow">Quick guide</span><h2>Help & Markdown guide</h2><p>Everything you need for a focused writing session.</p></div><div className="help-grid"><Guide title="Getting started"><li>Click <b>+ New</b> to create a note.</li><li>Give it a title and start writing.</li><li>See the formatted result live.</li></Guide><Guide title="Markdown examples"><li><code># Heading</code> creates a heading.</li><li><code>**bold**</code> creates bold text.</li><li><code>- Item</code> creates a list.</li></Guide><Guide title="Keyboard shortcuts"><li><b>Ctrl + Alt + N</b> — Create a new note</li><li><b>Ctrl + S</b> — Save current note</li></Guide><Guide title="Privacy first"><p>Your notes are saved in this browser using local storage. Nothing is uploaded to a server.</p></Guide></div></section>
    <footer>✦ All changes are automatically saved to your browser</footer>
    {deleteId && <div className="modal-backdrop" onClick={() => setDeleteId(null)}><div className="modal" onClick={e => e.stopPropagation()}><div className="modal-icon">!</div><h3>Delete this note?</h3><p>“{files.find(file => file.id === deleteId)?.title || 'Untitled'}” will be removed from this browser.</p><div className="modal-actions"><button className="button ghost" onClick={() => setDeleteId(null)}>Cancel</button><button className="button danger" onClick={confirmDelete}>Delete note</button></div></div></div>}
  </div>;
}
function Guide({ title, children }) { return <div className="guide-card"><h3>{title}</h3><ul>{children}</ul></div>; }
createRoot(document.getElementById('root')).render(<App />);
