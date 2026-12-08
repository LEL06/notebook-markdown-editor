# The Notebook — React Multi-File Markdown Editor

The Notebook is a lightweight browser-based note-taking application. It provides a three-panel workspace with a file list, Markdown editor, and live preview. Notes are saved locally in the browser so users can write and organise Markdown without creating an account or using a server.

## 🌐 Live Demo

**Live editor:** [https://lel06.github.io/notebook-markdown-editor/](https://lel06.github.io/notebook-markdown-editor/)

## 1. Instructions

### Requirements

- Node.js and npm installed.
- A modern web browser.

### Option 1: Use the Live Demo (Easiest)

Open the deployed editor directly:

[https://lel06.github.io/notebook-markdown-editor/](https://lel06.github.io/notebook-markdown-editor/)

### Option 2: Run the project locally

#### Step 1: Clone the repository

```bash
git clone https://github.com/LEL06/notebook-markdown-editor.git
cd notebook-markdown-editor
```

#### Step 2: Install the dependencies

```bash
npm install
```

#### Step 3: Start the development server

```bash
npm run dev
```

#### Step 4: Open the application

Open the local URL shown by Vite, normally `http://localhost:5173`.

#### Step 5: Create a production build

```bash
npm run build
```

### Using the Application

#### 1. Create a new note

- Click the **+ New** button in the Files panel.
- Enter a title in the title field.
- Start typing Markdown in the editor panel.

#### 2. Write Markdown

For example:

```markdown
# My Note Title

**Bold text** and *italic text*

- List item 1
- List item 2

| Feature | Status |
|---------|--------|
| Markdown | ✅ |
| Preview | ✅ |
```

You can also use links, blockquotes, tables, inline code, and fenced code blocks:

```python
def hello():
    print("Hello, World!")
```

#### 3. View the live preview

- The Preview panel updates automatically while you type.
- Tables are displayed as formatted tables.
- Fenced code blocks display with syntax highlighting.

#### 4. Manage files

- Click any file in the Files panel to switch notes.
- Use the search box to find notes by title or content.
- Click the **×** button beside a file to delete it.
- New notes appear above the starter notes.
- **Example Note** provides a basic walkthrough, while **Welcome to The Notebook** demonstrates Markdown features.

#### 5. Use keyboard shortcuts

- **Ctrl + Alt + N** on Windows or **Cmd + Option + N** on macOS — Create a new note.
- **Ctrl + S** on Windows or **Cmd + S** on macOS — Save the current notes and show the save status.

## 2. Project Choice

**Selected Project:** Option 1 — The “Notebook” — Multi-File Markdown Editor

### Why This Project?

I chose this project because:

1. **Practical Utility** — A Markdown editor is useful for writing notes, documentation, study material, and technical content.
2. **Technical Depth** — The project combines React state management, Markdown parsing, syntax highlighting, browser storage, and responsive design.
3. **UI/UX Challenge** — The three-panel layout requires careful organisation so users can manage files, write content, and preview the result comfortably.
4. **No Backend Required** — Notes can be saved with browser `localStorage`, allowing the project to work as a simple static website without a database or server.
5. **Extensibility** — The React structure makes it possible to add future features such as folders, tags, export options, or cloud synchronisation.

The application is designed for writers, developers, and students who need a simple tool for creating, organising, and previewing Markdown notes in a browser.

## 3. Justification of Tools

### Development Stack

| Tool | Reason for use |
|---|---|
| React | Manages the interface as reusable components and automatically updates the file list, editor, and preview when state changes. |
| Vite | Provides a fast development server and production build process for the React application. |
| JavaScript | Implements file management, keyboard shortcuts, local persistence, searching, and application logic. |
| CSS | Creates the three-panel layout, responsive behaviour, themes, table styling, and Markdown preview design. |
| Marked | Converts Markdown text into HTML for the live preview. It supports GitHub-Flavoured Markdown features such as tables and fenced code blocks. |
| Highlight.js | Adds syntax highlighting to fenced Python, JavaScript, JSON, and other supported code blocks. |
| Browser `localStorage` | Saves notes and theme preferences directly in the user’s browser without requiring a backend database. |
| GitHub Pages | Free, reliable static hosting with automatic HTTPS. Simple deployment directly from the repository. |

### AI tool

I used **ChatGPT/Codex** as an iterative development assistant. It helped translate the assessment requirements into React components, troubleshoot Markdown rendering and syntax highlighting, improve the interface, and prepare the documentation.

## 4. High-Level Approach

### Development Strategy

I used an **iterative prompt-engineering approach** with multiple phases:  
**Phase 1:** Initial Architecture  
⬇️  
**Phase 2:** Note Management and Markdown Preview  
⬇️  
**Phase 3:** Testing and Rendering Fixes  
⬇️  
**Phase 4:** UI and Production Readiness  
⬇️  
**Phase 5:** Documentation & Deployment

### Phase Breakdown

**Phase 1: Initial Architecture**

- Designed the three-panel React and Vite layout.
- Planned React state for notes, the active file, search, theme, and save status.
- Defined browser `localStorage` for persistent notes.

**Phase 2: Note Management and Markdown Preview**

- Added file creation, editing, searching, selecting, and deleting.
- Added Marked for live Markdown preview.
- Added Highlight.js for fenced code block syntax highlighting.

**Phase 3: Testing and Rendering Fixes**

- Tested Markdown formatting, tables, links, lists, and code blocks.
- Fixed table rendering and syntax highlighting.
- Fixed file ordering, dark-mode text contrast, and keyboard shortcuts.

**Phase 4: UI and Production Readiness**

- Added responsive design, themes, delete confirmation, and save status.
- Added Example Note and Welcome to The Notebook starter files.
- Verified the production build with `npm run build`.

**Phase 5: Documentation & Deployment**

- Created comprehensive README documentation.
- Set up GitHub Pages deployment using GitHub Actions.
- Tested the live React application.

## 5. Final Prompts

The following prompts represent the final prompt patterns used to develop and refine the project.

### Prompt 1: Initial Project Setup

```text
I need to create a multi-file Markdown editor with live preview for a technical assessment using React and Vite.

Requirements:
- Three-panel layout: file list, Markdown editor, live preview
- File management: create, edit, delete multiple Markdown files
- Search functionality across all files
- Auto-save using browser localStorage
- Clean, modern UI design
- Light and dark mode
- Responsive layout

Please provide the complete React project code and setup instructions to fulfil the requirements above.
```

### Prompt 2: React Implementation

```text
Create a browser-based multi-file Markdown editor using React and Vite.

Include a three-panel layout with a file list, Markdown editor, and live preview. Add file creation, file selection, editing, searching, deleting, delete confirmation, localStorage persistence, a responsive layout, and a light/dark theme toggle.

Use React state for the files, active file, search query, theme, delete dialog, and save status. Keep the implementation suitable for static frontend deployment.
```

### Prompt 3: Comprehensive Testing Document

```text
Can you give me a Markdown script to test all the functions of my React Markdown editor?

I want to verify:
- All heading levels (H1-H6)
- Text formatting (bold, italic, and strikethrough)
- Inline code
- Lists (ordered, unordered, and nested)
- Code blocks with syntax highlighting
- Tables
- Direct links
- Blockquotes
- Live preview updates
- File creation, editing, searching, and deleting
- localStorage persistence
```

### Prompt 4: Bug Fixes and Improvements

```text
After testing my React Markdown editor, please review the current code and fix the following issues:

- Markdown tables should render as visible tables in the preview.
- Fenced code blocks should display syntax highlighting.
- Dark mode text should be readable in white.
- The main theme should use blue colours.
- Ctrl/Cmd + Alt/Option + N should create a new note without opening a browser tab.
- Ctrl/Cmd + S should show Saving… and then Saved just now.

Please provide the complete updated code needed to fix these issues.
```

## 6. Challenges & Iterations

### Challenge 1: Syntax Highlighting Not Working

**Problem:**  
Fenced code blocks appeared as plain text in the preview.

**Expected Output:**  
Code keywords, strings, and functions should have different colours.

---

#### Debugging Process

**Iteration 1:** Added Highlight.js to the React project  
- Result: The library was available, but code blocks were still plain text.

**Iteration 2:** Added a custom Marked renderer for fenced code blocks  
- Result: Code blocks received language classes and could be highlighted.

**Final Fix:**  
Used `hljs.highlight()` for named languages, `highlightAuto()` as a fallback, and imported the Highlight.js theme stylesheet.

---

### Challenge 2: Markdown Tables Were Not Visually Clear

**Problem:**  
The Markdown parser created the table structure, but the preview did not look like a clear table.

**Solution:**  
Added table borders, cell spacing, header styling, and alternating row backgrounds in `table.css`.

---

### Challenge 3: Browser Shortcut Conflict

**Problem:**  
`Ctrl + N` opened a new browser tab instead of creating a note.

**Solution:**  
Changed the shortcut to `Ctrl + Alt + N` on Windows or `Cmd + Option + N` on macOS.

---

### Challenge 4: Responsive Three-Panel Layout

**Problem:**  
The three panels needed to remain usable on smaller screens.

**Solution:**  
Added responsive CSS to stack the panels vertically on smaller devices.

## Project Structure

```text
notebook-markdown-editor/
├── index.html          # Vite HTML entry point
├── vite.config.js      # GitHub Pages base path configuration
├── .github/
│   └── workflows/
│       └── deploy.yml  # Automatic GitHub Pages deployment workflow
├── src/
│   ├── main.jsx        # React application and state management
│   ├── styles.css      # Main layout and component styling
│   ├── table.css       # Markdown table styling
│   └── theme.css       # Blue theme and dark-mode contrast overrides
├── package.json        # Scripts and dependencies
├── package-lock.json   # Locked dependency versions
├── .gitignore          # Files excluded from Git
└── README.md           # Project documentation
```
