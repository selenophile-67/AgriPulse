import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { ArrowLeftRight, Copy, Languages, LoaderCircle, Trash2, Download } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { FarmShell } from './farm-shell';
import { translationLanguage, translationLanguages } from '@/lib/translation';
import { translateText } from '@/lib/translation.functions';

export function Translator() {
  const translate = useServerFn(translateText);
  const [source, setSource] = useState('auto');
  const [target, setTarget] = useState('or');
  const [text, setText] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const clearResult = () => { setOutput(''); setError(''); };
  const submit = async () => {
    if (busy || !text.trim()) return;
    setBusy(true); clearResult();
    try { const result = await translate({ data: { text, source, target } }); setOutput(result.translation); setError(result.error); }
    catch { setError('Translation is temporarily unavailable. Your text has been kept.'); }
    finally { setBusy(false); }
  };
  const swap = () => {
    if (source === 'auto' || busy) return;
    setSource(target); setTarget(source); setText(output || text); clearResult();
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([output], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = `agripulse-${target}-translation.txt`; link.click(); URL.revokeObjectURL(url);
  };
  return <FarmShell>
    <div className="eyebrow text-primary mb-2">AGRIPULSE / LANGUAGES</div>
    <div className="flex flex-wrap gap-3 items-center justify-between mb-7"><h1 className="page-title">Translator</h1><span className="status-pill info"><Languages size={14} />English + 22 Indian languages</span></div>
    <form onSubmit={e => { e.preventDefault(); void submit(); }}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-3 items-end mb-5">
        <label className="field">From<select aria-label="Source language" value={source} disabled={busy} onChange={e => { setSource(e.target.value); clearResult(); }}><option value="auto">Detect language</option>{translationLanguages.map(l => <option key={l.code} value={l.code}>{l.name} · {l.native}</option>)}</select></label>
        <Button type="button" size="icon" variant="outline" title="Swap languages" aria-label="Swap languages" disabled={busy || source === 'auto'} onClick={swap}><ArrowLeftRight /></Button>
        <label className="field">To<select aria-label="Target language" value={target} disabled={busy} onChange={e => { setTarget(e.target.value); clearResult(); }}>{translationLanguages.map(l => <option key={l.code} value={l.code}>{l.name} · {l.native}</option>)}</select></label>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <section className="panel p-5"><div className="flex items-center justify-between gap-2 mb-4"><h2 className="text-lg">Original text</h2><Button type="button" size="icon" variant="ghost" title="Clear text" aria-label="Clear text" disabled={busy || !text} onClick={() => { setText(''); clearResult(); }}><Trash2 /></Button></div><textarea aria-label="Text to translate" placeholder="Enter your text…" dir="auto" required maxLength={3000} disabled={busy} value={text} onChange={e => { setText(e.target.value); clearResult(); }} className="w-full min-h-72 resize-y bg-transparent outline-none text-base leading-relaxed" /><div className="flex justify-between items-center border-t border-border pt-4 gap-3"><span className="text-xs text-muted-foreground">{text.length.toLocaleString()} / 3,000</span><Button type="submit" disabled={busy || !text.trim()}>{busy ? <LoaderCircle className="animate-spin" /> : <Languages />}{busy ? 'Translating…' : 'Translate'}</Button></div></section>
        <section className="panel p-5" aria-busy={busy}><div className="flex justify-between gap-2 items-center mb-4"><h2 className="text-lg">{translationLanguage(target)?.name}</h2><div className="flex gap-1"><Button type="button" size="icon" variant="ghost" title="Copy translation" aria-label="Copy translation" disabled={!output || busy} onClick={async () => { try { await navigator.clipboard.writeText(output); toast.success('Translation copied'); } catch { toast.error('Could not copy translation'); } }}><Copy /></Button><Button type="button" size="icon" variant="ghost" title="Download translation" aria-label="Download translation" disabled={!output || busy} onClick={download}><Download /></Button></div></div><div role="status" aria-live="polite" dir={output ? 'auto' : 'ltr'} lang={target} className="min-h-72 whitespace-pre-wrap break-words text-base leading-relaxed">{output || <span className="text-muted-foreground">{busy ? 'Translating…' : 'Translation'}</span>}</div><div className="border-t border-border pt-4 mt-1"><span className="text-xs text-muted-foreground">AI translation</span></div></section>
      </div>
      {error && <p role="alert" className="simulation-notice">{error}</p>}
    </form>
    <p className="text-xs text-muted-foreground mt-5">AI translations may contain errors, especially in less widely used languages. Verify important farming and safety advice.</p>
  </FarmShell>;
}