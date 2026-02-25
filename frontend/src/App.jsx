import { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import Editor from './components/Editor';
import Preview from './components/Preview';
import {
  getDocuments,
  createDocument,
  updateDocument,
  deleteDocument,
} from './api/client';

const DEFAULT_CONTENT = `# Welcome to Markdown Live Workspace

Start writing your **Markdown** here. The preview updates in real time!

## Features
- ✅ Real-time preview
- 💾 Save to database
- 📁 Manage multiple documents
- 📤 Export as \`.md\` file

## Example

> "The best way to get started is to quit talking and begin doing."

\`\`\`js
const greet = (name) => \`Hello, \${name}!\`;
console.log(greet('World'));
\`\`\`
`;

function App() {
  const [documents, setDocuments] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null); // 'saved' | null
  const [saveError, setSaveError] = useState(null);
  const [docsLoading, setDocsLoading] = useState(true);
  const [docsError, setDocsError] = useState(null);

  // Fetch documents on mount
  useEffect(() => {
    fetchDocuments();
  }, []);

  // Keyboard shortcut: Ctrl+S / Cmd+S to save
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [title, content, activeId]);

  const fetchDocuments = async () => {
    setDocsLoading(true);
    setDocsError(null);
    try {
      const res = await getDocuments();
      setDocuments(res.data);
    } catch {
      setDocsError('Could not load documents.');
    } finally {
      setDocsLoading(false);
    }
  };

  const handleNew = () => {
    setActiveId(null);
    setTitle('');
    setContent('');
    setSaveStatus(null);
    setSaveError(null);
  };

  const handleSelect = (doc) => {
    setActiveId(doc.id);
    setTitle(doc.title);
    setContent(doc.content);
    setSaveStatus(null);
    setSaveError(null);
  };

  const handleSave = useCallback(async () => {
    if (saving) return;
    setSaving(true);
    setSaveError(null);
    setSaveStatus(null);
    try {
      if (activeId) {
        const res = await updateDocument(activeId, { title: title || 'Untitled', content });
        setDocuments((prev) =>
          prev.map((d) => (d.id === activeId ? res.data : d))
        );
      } else {
        const res = await createDocument({ title: title || 'Untitled', content });
        setDocuments((prev) => [res.data, ...prev]);
        setActiveId(res.data.id);
      }
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      const msg = err?.response?.data?.detail || 'Failed to save. Is the backend running?';
      setSaveError(msg);
    } finally {
      setSaving(false);
    }
  }, [activeId, title, content, saving]);

  const handleDelete = async (id) => {
    try {
      await deleteDocument(id);
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      if (activeId === id) handleNew();
    } catch {
      // Silently handle — document list will be stale until next fetch
    }
  };

  const handleExport = () => {
    const filename = (title || 'untitled').replace(/[^a-z0-9_\-\s]/gi, '').trim() || 'untitled';
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0f1117]">
      {/* Toolbar */}
      <Toolbar
        title={title}
        onTitleChange={setTitle}
        onSave={handleSave}
        onExport={handleExport}
        onNew={handleNew}
        saving={saving}
        saveStatus={saveStatus}
        error={saveError}
      />

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          documents={documents}
          activeId={activeId}
          onSelect={handleSelect}
          onNew={handleNew}
          onDelete={handleDelete}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
          loading={docsLoading}
          error={docsError}
        />

        {/* Split pane */}
        <div className="flex flex-1 overflow-hidden divide-x divide-white/7">
          {/* Editor */}
          <div className="flex-1 overflow-hidden">
            <Editor content={content} onChange={setContent} />
          </div>
          {/* Preview */}
          <div className="flex-1 overflow-hidden bg-[#161b27]">
            <Preview content={content} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
