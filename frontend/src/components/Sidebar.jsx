import { FilePlus, FileText, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

function Sidebar({ documents, activeId, onSelect, onNew, onDelete, collapsed, onToggle, loading, error }) {
    return (
        <aside
            className={`flex flex-col bg-[#161b27] border-r border-white/7 transition-all duration-300 ${collapsed ? 'w-12' : 'w-64'
                } flex-shrink-0 h-full overflow-hidden`}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-3 border-b border-white/7 min-h-[52px]">
                {!collapsed && (
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest truncate">
                        Documents
                    </span>
                )}
                <button
                    onClick={onToggle}
                    className="btn-ghost !px-1.5 ml-auto text-slate-500 hover:text-white"
                    title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                </button>
            </div>

            {/* New Doc button */}
            {!collapsed && (
                <div className="px-2 py-2">
                    <button onClick={onNew} className="btn-primary w-full justify-center">
                        <FilePlus size={14} />
                        New document
                    </button>
                </div>
            )}
            {collapsed && (
                <button
                    onClick={onNew}
                    className="flex items-center justify-center w-full py-3 text-indigo-400 hover:text-indigo-300 hover:bg-white/5 transition-colors"
                    title="New document"
                >
                    <FilePlus size={16} />
                </button>
            )}

            {/* Document list */}
            <div className="flex-1 overflow-y-auto py-1">
                {error && !collapsed && (
                    <p className="text-xs text-red-400 px-3 py-2">Failed to load documents</p>
                )}
                {loading && !collapsed && (
                    <p className="text-xs text-slate-500 px-3 py-2">Loading…</p>
                )}
                {!loading && documents.map((doc) => (
                    <div
                        key={doc.id}
                        className={`group flex items-center gap-2 px-2 py-1.5 mx-1 my-0.5 rounded-md cursor-pointer transition-all duration-100 ${doc.id === activeId
                                ? 'bg-indigo-500/15 text-white'
                                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`}
                        onClick={() => onSelect(doc)}
                    >
                        <FileText size={13} className="flex-shrink-0 text-indigo-400" />
                        {!collapsed && (
                            <>
                                <span className="flex-1 text-xs truncate">{doc.title || 'Untitled'}</span>
                                <button
                                    onClick={(e) => { e.stopPropagation(); onDelete(doc.id); }}
                                    className="opacity-0 group-hover:opacity-100 btn-danger !px-1 !py-0.5"
                                    title="Delete"
                                >
                                    <Trash2 size={11} />
                                </button>
                            </>
                        )}
                    </div>
                ))}
                {!loading && !error && documents.length === 0 && !collapsed && (
                    <p className="text-xs text-slate-600 px-3 py-3 text-center">No documents yet</p>
                )}
            </div>

            {/* Footer count */}
            {!collapsed && (
                <div className="px-3 py-2 border-t border-white/7 text-[10px] text-slate-600">
                    {documents.length} document{documents.length !== 1 ? 's' : ''}
                </div>
            )}
        </aside>
    );
}

export default Sidebar;
