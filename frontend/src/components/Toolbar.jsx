import { Save, Download, FilePlus, CheckCircle, AlertCircle, Loader } from 'lucide-react';

function Toolbar({ title, onTitleChange, onSave, onExport, onNew, saving, saveStatus, error }) {
    return (
        <header className="flex items-center gap-3 px-4 py-2.5 bg-[#161b27] border-b border-white/7 flex-shrink-0 min-h-[52px]">
            {/* Logo / Brand */}
            <div className="flex items-center gap-2 mr-2">
                <div className="w-6 h-6 rounded-md bg-indigo-600 flex items-center justify-center text-white text-xs font-bold select-none">
                    M
                </div>
                <span className="text-xs font-semibold text-slate-500 hidden sm:block">
                    Markdown Live
                </span>
            </div>

            {/* Title input */}
            <input
                type="text"
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder="Untitled document…"
                className="flex-1 bg-white/5 border border-white/10 text-slate-200 text-sm font-medium
                   px-3 py-1.5 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500/60
                   placeholder-slate-600 transition-all max-w-sm"
            />

            {/* Actions */}
            <div className="flex items-center gap-1.5 ml-auto">
                {/* Status indicator */}
                {saving && (
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Loader size={12} className="animate-spin" /> Saving…
                    </span>
                )}
                {!saving && saveStatus === 'saved' && (
                    <span className="flex items-center gap-1 text-xs text-emerald-500">
                        <CheckCircle size={12} /> Saved
                    </span>
                )}
                {!saving && error && (
                    <span className="flex items-center gap-1 text-xs text-red-400" title={error}>
                        <AlertCircle size={12} /> Error
                    </span>
                )}

                <button onClick={onNew} className="btn-ghost" title="New document">
                    <FilePlus size={14} />
                    <span className="hidden sm:inline">New</span>
                </button>
                <button onClick={onSave} disabled={saving} className="btn-primary" title="Save (Ctrl+S)">
                    <Save size={14} />
                    <span className="hidden sm:inline">Save</span>
                </button>
                <button onClick={onExport} className="btn-ghost" title="Export as .md">
                    <Download size={14} />
                    <span className="hidden sm:inline">Export</span>
                </button>
            </div>
        </header>
    );
}

export default Toolbar;
