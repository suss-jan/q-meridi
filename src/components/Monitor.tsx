import { useEffect, useRef, useState } from 'react';
import { pillars, type Snapshot, type Pillar, type EvidenceStatus } from '../domain/intelligence';
import Panel from './Panel';

const views = ['Integrated', 'Three pillars', 'Intelligence'] as const;
const dimensions = ['Physical gate performance','Below threshold','Beyond break-even','Logical operations','Universal fault-tolerant gates','Logical qubit scaling'];
const symbols: Record<EvidenceStatus,string> = {'unknown':'·','preprint':'◌','peer-reviewed':'●','target':'◇'};
const metrics: Record<Pillar, readonly string[]> = {
  Investor: ['Disclosed private funding', 'Listed market coverage', 'Tracked investors'],
  Technology: ['Verified hardware systems', 'Research publications', 'Commercial deployments'],
  Jurisdiction: ['National programmes', 'Public funding', 'PQC migration targets'],
};
const watchlist = ['IONQ','RGTI','QBTS','QUBT'];
const jurisdictions = ['United States','United Kingdom','European Union','China','Japan','Hong Kong SAR'];
const unavailable = <span className="unavailable" aria-label="Not available">—</span>;

export default function Monitor({snapshot}: {snapshot: Snapshot}) {
  const [view, setView] = useState<typeof views[number]>('Integrated');
  const [filter, setFilter] = useState<Pillar | 'All'>('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [railOpen, setRailOpen] = useState(true);
  const [sort, setSort] = useState<'name' | 'approach'>('name');
  const [ascending, setAscending] = useState(true);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeButton = useRef<HTMLButtonElement | null>(null);
  const search = useRef<HTMLInputElement | null>(null);
  const vendor = snapshot.vendors.find(v => v.id === selected);
  const event = snapshot.changes.find(e => e.id === selected);
  const matches = (text: string) => text.toLowerCase().includes(query.toLowerCase().trim());
  const changes = snapshot.changes.filter(e => (filter === 'All' || e.pillar === filter) && matches(e.title+' '+e.pillar));
  const vendors = snapshot.vendors.filter(v => matches(v.name+' '+v.approach)).sort((a,b)=>(ascending?1:-1)*a[sort].localeCompare(b[sort]));
  function close() { setSelected(null); opener.current?.focus(); }
  useEffect(() => {
    if (selected) closeButton.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && selected) close();
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !(e.target instanceof HTMLElement && (['INPUT','TEXTAREA','SELECT','BUTTON'].includes(e.target.tagName)||e.target.isContentEditable))) {
        e.preventDefault(); search.current?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);
  function select(id: string, button: HTMLButtonElement) { opener.current = button; setRailOpen(true); setSelected(id); }
  function changeView(next: typeof views[number]) { setSelected(null); setView(next); }
  function changeSort(next: typeof sort) { if (sort===next) setAscending(!ascending); else {setSort(next);setAscending(true);} }
  const hardware = <Panel title="02 / Hardware evidence" className="technology">
    <div className="module-meta"><span>INDEPENDENT DIMENSIONS · SYNTHETIC</span><span>{vendors.length} example records</span></div>
    <div className="table-scroll" role="region" aria-label="Hardware comparison" tabIndex={0}>
      <table className="hardware-table"><thead><tr>
        <th scope="col" aria-sort={sort==='name'?(ascending?'ascending':'descending'):'none'}><button className="sort" onClick={()=>changeSort('name')}>Company {sort==='name'?(ascending?'↑':'↓'):''}</button></th>
        <th scope="col" aria-sort={sort==='approach'?(ascending?'ascending':'descending'):'none'}><button className="sort" onClick={()=>changeSort('approach')}>Approach {sort==='approach'?(ascending?'↑':'↓'):''}</button></th>
        {dimensions.map((d,i)=><th className="milestone" scope="col" key={d}><abbr title={d}>M{i+1}</abbr></th>)}
        <th scope="col">Next target</th>
      </tr></thead><tbody>{vendors.map(v => <tr key={v.id} className={selected===v.id?'selected':''}>
        <td><button type="button" className="entity" aria-pressed={selected===v.id} onClick={e=>select(v.id,e.currentTarget)}>{v.name}</button></td><td>{v.approach}</td>
        {v.evidence.map((status,i)=><td className="milestone" key={i}><span className={'status '+status} title={dimensions[i]+': '+status} aria-label={dimensions[i]+': '+status}>{symbols[status]}</span></td>)}
        <td>{v.nextTarget}</td>
      </tr>)}</tbody></table>
    </div>
    {!vendors.length && <p>No matching vendors.</p>}
    <div className="module-meta legend"><span>● Peer-reviewed</span><span>◌ Preprint</span><span>◇ Target</span><span>· Unknown</span><span>Not a ranking</span></div>
  </Panel>;
  const feed = <Panel title="Intelligence / What changed?">
    <div className="feed-filter"><label htmlFor="pillar-filter">Filter</label><select id="pillar-filter" value={filter} onChange={e=>setFilter(e.target.value as Pillar|'All')}>{['All',...pillars].map(p=><option key={p}>{p}</option>)}</select><span className="muted">{changes.length} examples</span></div>
    {changes.map(e=><div className={'event '+(selected===e.id?'selected':'')} key={e.id}><span className={'pillar '+e.pillar.toLowerCase()}>{e.pillar}</span><button className="entity" type="button" aria-pressed={selected===e.id} onClick={ev=>select(e.id,ev.currentTarget)}>{e.title}</button><span className="muted">{e.before} → {e.after}</span></div>)}
    {!changes.length && <p>No matching events.</p>}
  </Panel>;
  const capital = <Panel title="01 / Market monitor" className="investor">
    <div className="module-meta"><span>EXAMPLE WATCHLIST · NO QUOTES</span><a href="/investor/">Investor ↗</a></div>
    <div className="table-scroll" role="region" aria-label="Market watchlist" tabIndex={0}><table className="market-table"><thead><tr><th scope="col">Ticker</th><th scope="col">Last</th><th scope="col">Day %</th><th scope="col">Market cap</th><th scope="col">Volume</th><th scope="col">As of</th></tr></thead><tbody>{watchlist.map(t=><tr key={t}><th scope="row" className="ticker">{t}</th>{Array.from({length:5},(_,i)=><td key={i}>{unavailable}</td>)}</tr>)}</tbody></table></div>
    <div className="module-meta">Market data feed not connected. No implied prices or trends.</div>
  </Panel>;
  const jurisdiction = <Panel title="03 / Global policy monitor" className="jurisdiction">
    <div className="module-meta"><span>JURISDICTION COMPARISON</span><a href="/jurisdiction/">Jurisdiction ↗</a></div>
    <div className="table-scroll" role="region" aria-label="Jurisdiction comparison" tabIndex={0}><table><thead><tr><th scope="col">Jurisdiction</th><th scope="col">National strategy</th><th scope="col">Public funding</th><th scope="col">PQC target</th><th scope="col">Source date</th></tr></thead><tbody>{jurisdictions.map(j=><tr key={j}><th scope="row">{j}</th>{Array.from({length:4},(_,i)=><td key={i}>{unavailable}</td>)}</tr>)}</tbody></table></div>
    <div className="module-meta">Policy timelines pending verified dates and obligations.</div>
  </Panel>;
  const investors = <Panel title="Capital / Investors & ETFs" className="investor"><div className="data-lines">{['Closed financing','Announced commitments','Active investors','Fund holdings','ETF coverage'].map(s=><div key={s}><span>{s}</span>{unavailable}</div>)}</div><a className="module-link" href="/investor/">Capital & funds ↗</a></Panel>;
  const runtime = <Panel title="Technology / Runtime studies" className="technology"><div className="data-lines">{['Published estimates','Comparable assumptions','Verified sources'].map(s=><div key={s}><span>{s}</span>{unavailable}</div>)}</div><p className="module-meta">No Q-Day prediction or extrapolated trend.</p></Panel>;
  const catalysts = <Panel title="Catalyst calendar"><div className="data-lines">{['Corporate events','Research conferences','Policy deadlines'].map(s=><div key={s}><span>{s}</span>{unavailable}</div>)}</div><p className="module-meta">No confirmed upcoming records.</p></Panel>;
  const inspector = (vendor || event) ? <Panel title="Record / Evidence inspector" className="inspector">
    <button ref={closeButton} type="button" onClick={close}>Close (Esc)</button>
    <h3>{vendor?.name ?? event?.title}</h3><p className="sample">SYNTHETIC EXAMPLE</p>
    {vendor ? <><p>{vendor.approach}</p><dl>{dimensions.map((d,i)=><div key={d}><dt>{d}</dt><dd>{vendor.evidence[i]}</dd></div>)}</dl><p>Example target: {vendor.nextTarget}</p></> : event && <dl><dt>Before</dt><dd>{event.before}</dd><dt>After</dt><dd>{event.after}</dd></dl>}
    <p className="muted">No source attached. Not independently verified.</p>
  </Panel> : null;
  return <div className="monitor">
    <div className="terminal-status"><span><span className="status-dot" /> PREVIEW / FIXTURE MODE</span><span>MARKET FEED: OFFLINE</span><span>VERIFIED DATA: NOT LOADED</span></div>
    <div className="page-heading"><div><p className="eyebrow">Q·MERIDI / SECTOR INTELLIGENCE</p><h1>Global quantum monitor</h1></div>
      <div className="field search-field"><label htmlFor="entity-search">Search evidence & events <kbd>/</kbd></label><input ref={search} id="entity-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Vendor, event or approach" /></div>
    </div>
    <div className="toolbar" aria-label="Dashboard layout"><span className="toolbar-label">WORKSPACE</span>{views.map(v=><button type="button" key={v} aria-pressed={view===v} onClick={()=>changeView(v)}>{v}</button>)}{view!=='Three pillars'&&<button className="rail-toggle" type="button" aria-expanded={railOpen} onClick={()=>{if(railOpen) setSelected(null);setRailOpen(!railOpen);}}> {railOpen?'Hide':'Show'} inspector</button>}</div>
    <div className="summary-grid">{pillars.map(p=><Panel key={p} title={p} className={'summary '+p.toLowerCase()}><div className="data-lines">{metrics[p].map(m=><div key={m}><span>{m}</span>{unavailable}</div>)}</div><a className="module-link" href={'/'+p.toLowerCase()+'/'}>Explore {p} ↗</a></Panel>)}</div>
    {view==='Three pillars' ? <div className="terminal-grid"><div className="stack">{capital}{investors}</div><div className="stack">{hardware}{runtime}</div><div className="stack">{jurisdiction}{feed}{catalysts}</div>{inspector && <div className="terminal-detail">{inspector}</div>}</div> :
      <div className={'workspace '+(!railOpen?'rail-hidden':'')}><div className="stack">{view==='Intelligence'?<>{feed}{hardware}{capital}{jurisdiction}</>:<>{capital}{hardware}{jurisdiction}{!railOpen&&feed}</>}</div>{railOpen&&<aside className="stack" aria-label="Intelligence inspector">{inspector}{view==='Integrated'&&feed}{catalysts}{investors}{runtime}</aside>}</div>}
  </div>;
}
