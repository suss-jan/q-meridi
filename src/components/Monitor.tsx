import { useEffect, useRef, useState } from 'react';
import { pillars, type Snapshot, type Pillar, type EvidenceStatus } from '../domain/intelligence';
import Panel from './Panel';

const views = ['Integrated', 'Three pillars', 'Intelligence'] as const;
const dimensions = ['Physical gate performance','Below threshold','Beyond break-even','Logical operations','Universal fault-tolerant gates','Logical qubit scaling'];
const symbols: Record<EvidenceStatus,string> = {'unknown':'·','preprint':'◌','peer-reviewed':'●','target':'◇'};

export default function Monitor({snapshot}: {snapshot: Snapshot}) {
  const [view, setView] = useState<typeof views[number]>('Integrated');
  const [filter, setFilter] = useState<Pillar | 'All'>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const vendor = snapshot.vendors.find(v => v.id === selected);
  const event = snapshot.changes.find(e => e.id === selected);
  const matches = (text: string) => text.toLowerCase().includes(query.toLowerCase().trim());
  const changes = snapshot.changes.filter(e => (filter === 'All' || e.pillar === filter) && matches(e.title+' '+e.pillar));
  const vendors = snapshot.vendors.filter(v => matches(v.name+' '+v.approach));
  function close() { setSelected(null); opener.current?.focus(); }
  useEffect(() => {
    if (selected) closeButton.current?.focus();
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape' && selected) close(); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);
  function select(id: string, button: HTMLButtonElement) { opener.current = button; setSelected(id); }
  function changeView(next: typeof views[number]) { setSelected(null); setView(next); }
  const hardware = <Panel title="Hardware evidence">
    <p className="muted">Independent dimensions · fictional vendors · not a ranking</p>
    <div className="table-scroll" role="region" aria-label="Hardware comparison" tabIndex={0}>
      <table><thead><tr><th scope="col">Company</th><th scope="col">Approach</th><th scope="col">Evidence M1–M6</th><th scope="col">Next target</th></tr></thead>
      <tbody>{vendors.map(v => <tr key={v.id} className={selected===v.id?'selected':''}>
        <td><button type="button" className="entity" aria-pressed={selected===v.id} onClick={e=>select(v.id,e.currentTarget)}>{v.name}</button></td><td>{v.approach}</td>
        <td><span className="evidence">{v.evidence.map((status,i)=><span key={i} className={'status '+status} title={dimensions[i]+': '+status} aria-label={dimensions[i]+': '+status}>{symbols[status]}</span>)}</span></td><td>{v.nextTarget}</td>
      </tr>)}</tbody></table>
    </div>
    {!vendors.length && <p>No matching vendors.</p>}
    <p className="muted">● Peer-reviewed · ◌ Preprint · ◇ Target · · Unknown</p>
  </Panel>;
  const feed = <Panel title="What changed?">
    <div className="field"><label htmlFor="pillar-filter">Pillar</label><select id="pillar-filter" value={filter} onChange={e=>setFilter(e.target.value as Pillar|'All')}>{['All',...pillars].map(p=><option key={p}>{p}</option>)}</select></div>
    {changes.map(e=><div className="event" key={e.id}><span className={'pillar '+e.pillar.toLowerCase()}>{e.pillar}</span><button className="entity" type="button" aria-pressed={selected===e.id} onClick={ev=>select(e.id,ev.currentTarget)}>{e.title}</button><span className="muted">{e.before} → {e.after}</span></div>)}
    {!changes.length && <p>No matching events.</p>}
  </Panel>;
  const capital = <Panel title="Capital allocation & public markets"><p className="muted">No verified funding, valuations or quotes. Missing values are not zero.</p><a href="/investor/">Explore Investor</a></Panel>;
  const jurisdiction = <Panel title="Government timelines"><p className="muted">No verified deadlines. Country coverage and binding versus indicative targets will be reviewed.</p><a href="/jurisdiction/">Explore Jurisdiction</a></Panel>;
  const investors = <Panel title="Investors & funds"><p className="muted">No verified investors, holdings or ETFs yet.</p></Panel>;
  const runtime = <Panel title="Published runtime studies"><p className="muted">No estimates until assumptions and sources are reviewed. No Q-Day extrapolation.</p></Panel>;
  const inspector = (vendor || event) ? <Panel title="Selected record">
    <button ref={closeButton} type="button" onClick={close}>Close (Esc)</button>
    <h3>{vendor?.name ?? event?.title}</h3><p className="sample">Synthetic example</p>
    {vendor ? <><p>{vendor.approach}</p><dl>{dimensions.map((d,i)=><div key={d}><dt>{d}</dt><dd>{vendor.evidence[i]}</dd></div>)}</dl><p>Example target: {vendor.nextTarget}</p></> : event && <dl><dt>Before</dt><dd>{event.before}</dd><dt>After</dt><dd>{event.after}</dd></dl>}
    <p className="muted">No source attached. Not independently verified.</p>
  </Panel> : null;
  return <>
    <div className="page-heading"><div><p className="eyebrow">SECTOR MONITOR / FOUNDATION</p><h1>Where quantum stands today</h1><p className="muted">Capital, technology and public policy in one workspace.</p></div>
      <div className="field"><label htmlFor="entity-search">Search examples</label><input id="entity-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Vendor, event or approach" /></div>
    </div>
    <div className="toolbar" aria-label="Dashboard layout">{views.map(v=><button type="button" key={v} aria-pressed={view===v} onClick={()=>changeView(v)}>{v}</button>)}</div>
    <div className="summary-grid">{pillars.map(p=><Panel key={p} title={p} className={'summary '+p.toLowerCase()}><strong className="metric">—</strong><p className="muted">{p==='Investor'?'Capital & listed markets':p==='Technology'?'Evidence & commercialisation':'Strategy & regulation'}</p><a href={'/'+p.toLowerCase()+'/'}>Explore {p}</a></Panel>)}</div>
    {view==='Three pillars' ? <div className="terminal-grid"><div className="stack">{capital}{investors}</div><div className="stack">{hardware}{runtime}</div><div className="stack">{jurisdiction}{feed}</div>{inspector && <div className="terminal-detail">{inspector}</div>}</div> :
      <div className="workspace"><div className="stack">{view==='Intelligence'?<>{feed}{hardware}{capital}{jurisdiction}</>:<>{capital}{hardware}{jurisdiction}</>}</div><aside className="stack" aria-label="Intelligence inspector">{inspector ?? (view==='Integrated'?feed:investors)}{runtime}{view==='Integrated'&&investors}</aside></div>}
  </>;
}
