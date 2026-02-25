import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function Preview({ content }) {
    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-white/7 text-[10px] text-slate-600 font-mono uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-emerald-500/70"></span>
                Preview
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
                {content.trim() === '' ? (
                    <p className="text-slate-700 text-sm text-center mt-16 select-none">
                        Preview will appear here as you type…
                    </p>
                ) : (
                    <div className="prose-preview max-w-none">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {content}
                        </ReactMarkdown>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Preview;
