function Editor({ content, onChange }) {
    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-white/7 text-[10px] text-slate-600 font-mono uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-indigo-500/70"></span>
                Editor
            </div>
            <textarea
                className="flex-1 resize-none bg-transparent text-slate-200 font-mono text-sm
                   leading-7 p-4 focus:outline-none placeholder-slate-700
                   caret-indigo-400 selection:bg-indigo-500/30"
                value={content}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Start typing Markdown here…

# Hello World

Write **bold**, _italic_, `code`, and more."
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
            />
        </div>
    );
}

export default Editor;
