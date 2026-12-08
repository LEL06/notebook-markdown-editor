# The Notebook — React Multi-File Markdown Editor

The Notebook is a lightweight browser-based note-taking application. It provides a three-panel workspace with a file list, Markdown editor, and live preview. Notes are saved locally in the browser so users can write and organise Markdown without creating an account or using a server.

## Live Links

- **Public GitHub repository:** [https://github.com/LEL06/notebook-markdown-editor](https://github.com/LEL06/notebook-markdown-editor)
- **Live deployment:** Not deployed yet.

## 1. Instructions

### Requirements

- Node.js and npm installed.
- A modern web browser.

### Option 1: View the public GitHub repository

Visit the project repository:

[https://github.com/LEL06/notebook-markdown-editor](https://github.com/LEL06/notebook-markdown-editor)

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

### Development tools

| Tool | Reason for use |
|---|---|
| React | Manages the interface as reusable components and automatically updates the file list, editor, and preview when state changes. |
| Vite | Provides a fast development server and production build process for the React application. |
| JavaScript | Implements file management, keyboard shortcuts, local persistence, searching, and application logic. |
| CSS | Creates the three-panel layout, responsive behaviour, themes, table styling, and Markdown preview design. |
| Marked | Converts Markdown text into HTML for the live preview. It supports GitHub-Flavoured Markdown features such as tables and fenced code blocks. |
| Highlight.js | Adds syntax highlighting to fenced Python, JavaScript, JSON, and other supported code blocks. |
| Browser `localStorage` | Saves notes and theme preferences directly in the user’s browser without requiring a backend database. |
| Git and GitHub | Git tracks the source code locally, while GitHub hosts the public repository for submission. |

### AI tool

I used ChatGPT/Codex as an iterative development assistant. It helped translate the assessment requirements into React components, troubleshoot Markdown rendering and syntax highlighting, improve the interface, and prepare the documentation.

## 4. High-Level Approach

### Development Strategy

I used an **iterative prompt-engineering approach** with a chain of focused prompts and implementation checks. 
**Phase 1:** Requirements and initial architecture  
⬇️  
**Phase 2:** React implementation and core features  
⬇️  
**Phase 3:** Markdown examples and preview improvements  
⬇️  
**Phase 4:** Testing, debugging, and user-experience refinement  
⬇️  
**Phase 5:** Documentation and Git preparation

### Phase Breakdown

**Phase 1: Requirements and Initial Architecture**

- Reviewed the assessment requirements and defined the project scope.
- Identified the required three-panel layout: Files, Editor, and Preview.
- Planned the main data model for a note: `id`, `title`, `content`, and `updatedAt`.
- Chose React and Vite so the interface could be built from state-driven components.

**Phase 2: React Implementation and Core Features**

- Created the React application entry point in `src/main.jsx`.
- Added state for the notes, active note, search query, theme, delete dialog, and save status.
- Implemented creating, selecting, editing, searching, and deleting notes.
- Added automatic persistence with browser `localStorage`.
- Added responsive CSS for desktop and smaller screens.

**Phase 3: Markdown Examples and Preview Improvements**

- Added Marked to convert Markdown into live preview HTML.
- Added Highlight.js for syntax highlighting in fenced code blocks.
- Created a Welcome Note containing headings, formatting, lists, links, blockquotes, tables, and code examples.
- Created an Example Note explaining how to create and manage files.
- Added dedicated styling so Markdown tables appear as real tables in the preview.

**Phase 4: Testing, Debugging, and Refinement**

- Built the project repeatedly with `npm run build` to catch syntax and integration errors.
- Checked that tables, code blocks, themes, local saving, and file ordering behaved as expected.
- Improved dark-mode contrast by changing the main text to white and using brighter secondary text.
- Changed the new-note shortcut from `Ctrl + N` to `Ctrl + Alt + N` because browsers reserve `Ctrl + N` for opening a new tab.
- Added a visible save status that changes from `Saving…` to `Saved just now` when `Ctrl + S` is pressed.

**Phase 5: Documentation and Git Preparation**

- Documented the tools, approach, prompts, instructions, and challenges in this README.
- Added `.gitignore` rules for `node_modules`, `dist`, and `.env`.
- Prepared the repository for a public GitHub submission.

### Logic Structure

The application uses a single React `App` component with state-driven rendering:

```text
App
├── Files panel
│   ├── Search notes
│   ├── Create and select notes
│   └── Delete notes
├── Editor panel
│   ├── Edit note title
│   ├── Edit Markdown content
│   └── Save to localStorage
└── Preview panel
    ├── Parse Markdown with Marked
    ├── Highlight code with Highlight.js
    └── Display formatted HTML
```

When the user edits a title or Markdown body, React updates the active note in state. The updated state is saved to `localStorage`, and the preview is re-rendered from the current Markdown content.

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

### Establishing the React architecture

The application was structured around a React component and React state so the three-panel layout, file management, editor, and live preview could update dynamically while the user works.

### Markdown tables were not visually clear

The Markdown parser could create a table, but the preview did not have enough table styling. I added dedicated table CSS with borders, padding, header styling, and alternating row backgrounds.

### Syntax highlighting initially did not work

The code blocks first appeared as plain text. I added Highlight.js, configured the Marked renderer to highlight fenced code blocks, and included a Highlight.js theme stylesheet.

### Keyboard shortcut conflict

`Ctrl + N` is reserved by browsers for opening a new tab. I changed the new-note shortcut to `Ctrl + Alt + N` on Windows or `Cmd + Option + N` on macOS so it can safely create a note inside the application.

### Git repository cleanup

The installed dependencies and build output were initially staged before `.gitignore` was added. I created `.gitignore` and removed `node_modules` and `dist` from Git tracking while keeping them available locally.

## Project Structure

```text
notebook-markdown-editor/
├── index.html          # Vite HTML entry point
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
