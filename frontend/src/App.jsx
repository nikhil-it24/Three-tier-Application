import Hero from './Hero';
import React,{useEffect,useState}from'react';import{Routes,Route,Navigate,NavLink,useNavigate}from'react-router-dom';import{Activity,AlertTriangle,Bell,Cable,ChevronDown,Cloud,FileText,GitBranch,Globe2,LayoutDashboard,LogOut,Menu,Network,Plus,RefreshCw,Router,Search,Server,Settings,ShieldAlert,ShieldCheck,Trash2,Wifi,X,Zap}from'lucide-react';import api,{errMsg}from'./api';
const readUser=()=>{try{return JSON.parse(localStorage.getItem('tx_user')||'null')}catch{return null}};
export default function App(){const[user,setUser]=useState(readUser()),[toast,setToast]=useState(null),nav=useNavigate();const note=(type,text)=>{setToast({type,text});setTimeout(()=>setToast(null),3500)};const login=d=>{localStorage.setItem('tx_token',d.token);localStorage.setItem('tx_user',JSON.stringify(d.user));setUser(d.user);nav('/')};const logout=()=>{localStorage.clear();setUser(null);nav('/login')};return <><Routes><Route path="/login" element={user?<Navigate to="/"/>:<Auth login={login} note={note}/>}/><Route path="/register" element={user?<Navigate to="/"/>:<Auth register note={note}/>}/><Route path="/*" element={user?<Layout user={user} logout={logout} note={note}/>:<Navigate to="/login"/>}/></Routes>{toast&&<div className={'toast '+toast.type}>{toast.text}</div>}</>}

function Auth({ register = false, login, note }) {
  const [f, setF] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [busy, setBusy] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);

    try {
      if (register) {
        await api.post('/auth/register', f);
        note('ok', 'Account created. Sign in now.');
        nav('/login');
      } else {
        login((await api.post('/auth/login', f)).data);
      }
    } catch (e) {
      note('bad', errMsg(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="premium-auth">
      <div className="auth-glow auth-glow-one" />
      <div className="auth-glow auth-glow-two" />

      <div className="auth-layout">

        {/* LEFT: BRANDING AND HERO */}
        <section className="auth-hero">
          <div className="auth-brand">
            <span className="auth-brand-icon"><Network size={25} /></span>
            <span>TOPOLOGY<span className="auth-brand-accent">X</span></span>
          </div>

          <div className="auth-hero-content">
            <span className="auth-eyebrow">
              <span className="auth-live-dot" />
              NETWORK INTELLIGENCE PLATFORM
            </span>

            <h1>
              See your network.
              <br />
              <span>Secure your world.</span>
            </h1>

            <p className="auth-description">
              Discover infrastructure, visualize connections and
              turn network visibility into confident security decisions.
            </p>

            <div className="auth-feature-list">
              <div className="auth-feature">
                <span><Network size={19} /></span>
                <div>
                  <b>Discover</b>
                  <small>Identify network devices</small>
                </div>
              </div>

              <div className="auth-feature">
                <span><GitBranch size={19} /></span>
                <div>
                  <b>Visualize</b>
                  <small>Understand network connections</small>
                </div>
              </div>

              <div className="auth-feature">
                <span><ShieldCheck size={19} /></span>
                <div>
                  <b>Protect</b>
                  <small>Review network security findings</small>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-footer">
            <span>TOPOLOGYX</span>
            <span>NETWORK VISIBILITY · BUILT FOR CONTROL</span>
          </div>
        </section>

        {/* RIGHT: LOGIN / REGISTER CARD */}
        <section className="premium-auth-card">
          <div className="auth-card-top">
            <span className="auth-card-icon">
              <ShieldCheck size={24} />
            </span>
            <span className="auth-secure-label">SECURE ACCESS</span>
          </div>

          <div className="auth-card-heading">
            <h2>{register ? 'Create your account' : 'Welcome back.'}</h2>
            <p>
              {register
                ? 'Register your operator account to get started.'
                : 'Sign in to access your network workspace.'}
            </p>
          </div>

          <form className="premium-auth-form" onSubmit={submit}>
            {register && (
              <label>
                Full name
                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  minLength="2"
                  value={f.name}
                  onChange={e => setF({ ...f, name: e.target.value })}
                />
              </label>
            )}

            <label>
              Email address
              <input
                type="email"
                placeholder="Enter your email"
                required
                value={f.email}
                onChange={e => setF({ ...f, email: e.target.value })}
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Enter your password"
                required
                minLength="8"
                value={f.password}
                onChange={e => setF({ ...f, password: e.target.value })}
              />
            </label>

            <button
              type="submit"
              className="auth-submit"
              disabled={busy}
            >
              {busy
                ? 'Please wait...'
                : register
                  ? 'Create account'
                  : 'Sign in to workspace'}
              <span>↗</span>
            </button>
          </form>

          <div className="auth-divider">
            <span />
            <small>SECURE WORKSPACE</small>
            <span />
          </div>

          <div className="auth-switch">
            <span>
              {register ? 'Already have an account?' : 'New to TopologyX?'}
            </span>

            <button
              type="button"
              onClick={() => nav(register ? '/login' : '/register')}
            >
              {register ? 'Sign in' : 'Create account'}
            </button>
          </div>

          {!register && (
            <p className="auth-hint">
              Initial administrator credentials are available in your
              local setup guide.
            </p>
          )}

          <div className="auth-card-bottom">
            <ShieldCheck size={14} />
            Your workspace. Your infrastructure. Your control.
          </div>
        </section>

      </div>
    </main>
  );
}
function Layout({user,logout,note}){const[mobile,setMobile]=useState(false);const groups=[['OVERVIEW',[['Dashboard',LayoutDashboard,'/'],['Topology studio',GitBranch,'/topology'],['Device inventory',Router,'/devices']]],['OPERATIONS',[['Discovery scans',Wifi,'/discovery'],['Security findings',ShieldAlert,'/security'],['Reports',FileText,'/reports']]],['SYSTEM',[['Settings',Settings,'/settings']]]];return <div className="shell"><aside className={mobile?'sidebar show':'sidebar'}><div className="logo"><span><Network/></span> TOPOLOGY<span className="violet">X</span><button className="close" onClick={()=>setMobile(false)}><X/></button></div><div className="workspace"><Globe2/><div><b>Local workspace</b><small>Private environment</small></div></div>{groups.map(g=><div className="navgroup" key={g[0]}><small>{g[0]}</small>{g[1].map(([n,I,p])=><NavLink end={p==='/'} to={p} onClick={()=>setMobile(false)} className={({isActive})=>isActive?'nav active':'nav'} key={p}><I size={17}/>{n}</NavLink>)}</div>)}<div className="sidebottom"><div className="help"><ShieldCheck/><b>Secure by design</b><p>Scan only networks you own or are authorized to assess.</p></div><div className="account"><div className="avatar">{user.name?.[0]?.toUpperCase()}</div><div><b>{user.name}</b><small>{user.role}</small></div><button onClick={logout}><LogOut size={16}/></button></div></div></aside><main className="main"><header><button className="hamb" onClick={()=>setMobile(true)}><Menu/></button><span>Workspace <i>/</i> <b>Network operations</b></span><div className="right"><small><i/> All systems operational</small><Bell/><div className="avatar">{user.name?.[0]?.toUpperCase()}</div></div></header><div className="content"><Routes><Route index element={<Dashboard note={note}/>}/><Route path="devices" element={<Devices user={user} note={note}/>}/><Route path="topology" element={<Topology note={note}/>}/><Route path="discovery" element={<Discovery note={note}/>}/><Route path="security" element={<Security note={note}/>}/><Route path="reports" element={<Reports note={note}/>}/><Route path="settings" element={<SettingsPage user={user} note={note}/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes></div></main></div>}
function Head({k,title,desc,action}){return <div className="pagehead"><div><small className="overline">{k}</small><h1>{title}</h1><p>{desc}</p></div>{action}</div>}
function Dashboard({note}){const[d,setD]=useState(null);const load=()=>api.get('/dashboard').then(x=>setD(x.data)).catch(e=>note('bad',errMsg(e)));useEffect(()=>{load()},[]);const s=d?.stats||{};return <><Head k="NETWORK OVERVIEW / LIVE WORKSPACE" title={<>Your network, <em>in focus.</em></>} desc="A clear view of infrastructure health, connectivity and security posture." action={<button className="secondary" onClick={load}><RefreshCw size={15}/> Refresh</button>}/><Hero /><div className="stats">{[['Devices discovered',s.devices||0,Router],['Online devices',s.online||0,Activity],['Network connections',s.links||0,Cable],['Open findings',s.openFindings||0,ShieldAlert]].map(([t,v,I],i)=><div className="stat glass" key={t}><span><I/></span><b>{v}</b><small>{t}</small><label>LIVE MYSQL DATA</label><i>0{i+1}</i></div>)}</div><div className="columns"><section className="panel"><div className="paneltitle"><div><small className="overline">INFRASTRUCTURE MAP</small><h3>Network at a glance</h3></div><NavLink to="/topology">Open topology ↗</NavLink></div><div className="mapbg"><div className="maphub"><Network/><small>NETWORK CORE</small></div>{(d?.recentDevices||[]).slice(0,4).map((x,i)=><div className={'mapitem m'+i} key={x.id}><Router/><b>{x.name}</b><small>{x.ip_address}</small></div>)}</div></section><section className="panel"><div className="paneltitle"><div><small className="overline">LATEST UPDATES</small><h3>Recent devices</h3></div><NavLink to="/devices">View all ↗</NavLink></div>{d?.recentDevices?.length?d.recentDevices.map(x=><div className="recent" key={x.id}><Router/><div><b>{x.name}</b><small>{x.ip_address} · {x.device_type}</small></div><span className={'pill '+x.status}>{x.status}</span></div>):<Empty text="No devices yet. Add one or run an authorized scan."/>}</section></div><div className="callout"><Zap/><div><b>Start with network visibility</b><p>Add devices manually or discover hosts on an authorized private network.</p></div><NavLink to="/discovery" className="primary">Start discovery ↗</NavLink></div></>}
function Empty({text}){return <div className="empty"><Network/><p>{text}</p></div>}
function Devices({user,note}){const[rows,setRows]=useState([]),[search,setSearch]=useState(''),[type,setType]=useState(''),[modal,setModal]=useState(false),[edit,setEdit]=useState(null),[f,setF]=useState({name:'',ip_address:'',device_type:'router',status:'unknown',vendor:'',location:'',notes:''});const load=()=>api.get('/devices',{params:{search,type,limit:100}}).then(x=>setRows(x.data.devices)).catch(e=>note('bad',errMsg(e)));useEffect(()=>{load()},[search,type]);const open=d=>{setEdit(d||null);setF(d?{...d}:{name:'',ip_address:'',device_type:'router',status:'unknown',vendor:'',location:'',notes:''});setModal(true)};const save=async e=>{e.preventDefault();try{if(edit)await api.put('/devices/'+edit.id,f);else await api.post('/devices',f);note('ok','Device saved.');setModal(false);load()}catch(e){note('bad',errMsg(e))}};const del=async d=>{if(!confirm(`Delete ${d.name}?`))return;try{await api.delete('/devices/'+d.id);note('ok','Device deleted.');load()}catch(e){note('bad',errMsg(e))}};return <><Head k="ASSET MANAGEMENT" title={<>Device <em>inventory.</em></>} desc="A searchable source of truth for network infrastructure." action={<button className="primary" onClick={()=>open(null)}><Plus size={16}/> Add device</button>}/><div className="toolbar"><div className="search"><Search/><input placeholder="Search name, IP or vendor…" value={search} onChange={e=>setSearch(e.target.value)}/></div><select value={type} onChange={e=>setType(e.target.value)}><option value="">All types</option>{['router','switch','server','firewall','workstation','access_point','other'].map(x=><option key={x}>{x}</option>)}</select><button className="secondary" onClick={load}><RefreshCw size={14}/></button></div><section className="panel tablepanel"><div className="paneltitle"><div><b>Network assets</b><small>{rows.length} matching devices</small></div><label>LIVE DATABASE</label></div><div className="scroll"><table><thead><tr><th>DEVICE</th><th>IP ADDRESS</th><th>TYPE</th><th>STATUS</th><th>VENDOR / LOCATION</th><th>ACTIONS</th></tr></thead><tbody>{rows.map(d=><tr key={d.id}><td><b><Router size={15}/> {d.name}</b></td><td className="mono">{d.ip_address}</td><td>{d.device_type}</td><td><span className={'pill '+d.status}>{d.status}</span></td><td>{d.vendor||'—'}<small>{d.location||''}</small></td><td><button className="tiny" onClick={()=>open(d)}>Edit</button>{user.role==='admin'&&<button className="tiny danger" onClick={()=>del(d)}><Trash2 size={13}/></button>}</td></tr>)}</tbody></table>{!rows.length&&<Empty text="No matching devices. Add your first device or adjust the search."/>}</div></section>{modal&&<Modal title={edit?'Edit device':'Add device'} close={()=>setModal(false)}><form onSubmit={save} className="formgrid">{[['Device name','name'],['IP address','ip_address'],['Vendor','vendor'],['Location','location']].map(([t,k])=><label key={k}>{t}<input required={k==='name'||k==='ip_address'} value={f[k]||''} onChange={e=>setF({...f,[k]:e.target.value})}/></label>)}<label>Device type<select value={f.device_type} onChange={e=>setF({...f,device_type:e.target.value})}>{['router','switch','server','firewall','workstation','access_point','other'].map(x=><option key={x}>{x}</option>)}</select></label><label>Status<select value={f.status} onChange={e=>setF({...f,status:e.target.value})}>{['unknown','online','offline'].map(x=><option key={x}>{x}</option>)}</select></label><label className="wide">Notes<textarea value={f.notes||''} onChange={e=>setF({...f,notes:e.target.value})}/></label><div className="wide actions"><button type="button" className="secondary" onClick={()=>setModal(false)}>Cancel</button><button className="primary">Save device</button></div></form></Modal>}</>}
function Modal({title,close,children}){return <div className="backdrop" onMouseDown={e=>e.target===e.currentTarget&&close()}><div className="modal"><div className="modalhead"><h3>{title}</h3><button onClick={close}><X/></button></div>{children}</div></div>}
function Topology({note}){const[d,setD]=useState([]),[links,setL]=useState([]),[show,setShow]=useState(false),[f,setF]=useState({source_device_id:'',target_device_id:'',connection_type:'ethernet'});const load=()=>Promise.all([api.get('/devices'),api.get('/links')]).then(([a,b])=>{setD(a.data.devices);setL(b.data.links)}).catch(e=>note('bad',errMsg(e)));useEffect(()=>{load()},[]);const add=async e=>{e.preventDefault();try{await api.post('/links',f);note('ok','Connection saved.');setShow(false);load()}catch(e){note('bad',errMsg(e))}};const remove=async id=>{if(!confirm('Remove connection?'))return;try{await api.delete('/links/'+id);load();note('ok','Connection removed.')}catch(e){note('bad',errMsg(e))}};return <><Head k="VISUAL NETWORK MAPPING" title={<>Topology <em>studio.</em></>} desc="Visualize inventory devices and their documented connections." action={<button className="primary" onClick={()=>setShow(true)}><Plus size={16}/> Add connection</button>}/><div className="topolayout"><section className="panel topo"><div className="mapbg large"><div className="maphub"><Network/><small>NETWORK CORE</small></div>{d.map((x,i)=>{const a=2*Math.PI*i/Math.max(d.length,1)-Math.PI/2;return <div key={x.id} className="mapitem" style={{left:(50+37*Math.cos(a))+'%',top:(50+37*Math.sin(a))+'%'}}><Router/><b>{x.name}</b><small>{x.ip_address}</small></div>})}{!d.length&&<Empty text="Add devices to build your topology view."/>}</div><small className="muted">This view uses saved inventory and links; physical switch-port paths are not automatically inferred.</small></section><section className="panel"><small className="overline">DOCUMENTED CONNECTIONS</small><h3>Network links ({links.length})</h3>{links.map(l=><div className="recent" key={l.id}><Cable/><div><b>{l.source_name} ↔ {l.target_name}</b><small>{l.connection_type}</small></div><button className="tiny danger" onClick={()=>remove(l.id)}><Trash2/></button></div>)}{!links.length&&<Empty text="No connections recorded yet."/>}</section></div>{show&&<Modal title="Add network connection" close={()=>setShow(false)}><form className="formgrid" onSubmit={add}><label className="wide">Source device<select required value={f.source_device_id} onChange={e=>setF({...f,source_device_id:e.target.value})}><option value="">Choose…</option>{d.map(x=><option key={x.id} value={x.id}>{x.name} — {x.ip_address}</option>)}</select></label><label className="wide">Target device<select required value={f.target_device_id} onChange={e=>setF({...f,target_device_id:e.target.value})}><option value="">Choose…</option>{d.map(x=><option key={x.id} value={x.id}>{x.name} — {x.ip_address}</option>)}</select></label><label className="wide">Connection type<select value={f.connection_type} onChange={e=>setF({...f,connection_type:e.target.value})}>{['ethernet','fiber','wireless','logical','other'].map(x=><option key={x}>{x}</option>)}</select></label><div className="wide actions"><button type="button" className="secondary" onClick={()=>setShow(false)}>Cancel</button><button className="primary">Save connection</button></div></form></Modal>}</>}
function Discovery({note}){const[cidr,setCidr]=useState('192.168.1.0/24'),[scans,setScans]=useState([]),[busy,setBusy]=useState(false);const load=()=>api.get('/scans').then(x=>setScans(x.data.scans)).catch(e=>note('bad',errMsg(e)));useEffect(()=>{load()},[]);const start=async e=>{e.preventDefault();setBusy(true);try{const x=await api.post('/scans',{cidr});note('ok',x.data.message);setTimeout(load,2500)}catch(e){note('bad',errMsg(e))}finally{setBusy(false)}};return <><Head k="ACTIVE DISCOVERY" title={<>Find what’s <em>connected.</em></>} desc="Host discovery on a private network range you own or are authorized to assess."/><div className="columns"><section className="panel scanpanel"><div className="radar"><Wifi/></div><small className="overline">NETWORK HOST DISCOVERY</small><h3>Map reachable hosts</h3><p>Nmap host discovery identifies responding IP addresses. It does not exploit vulnerabilities or test credentials.</p><form onSubmit={start}><label>Private IPv4 network range<input value={cidr} onChange={e=>setCidr(e.target.value)} placeholder="192.168.1.0/24"/></label><small>Allowed: private IPv4 ranges with /24–/32 prefix. Nmap must be installed and available in PATH.</small><button className="primary" disabled={busy}>{busy?'Starting…':'Start authorized discovery ↗'}</button></form><p className="notice"><ShieldCheck/> Only scan networks for which you have explicit permission.</p></section><section className="panel"><small className="overline">ACTIVITY LOG</small><h3>Discovery history</h3>{scans.map(s=><div className="recent" key={s.id}><Activity/><div><b>{s.target_cidr}</b><small>{s.summary||'Scan queued'}</small></div><span className="pill">{s.status}</span></div>)}{!scans.length&&<Empty text="Your discovery runs will appear here."/>}</section></div></>}
function Security({note}){const[a,setA]=useState([]);const load=()=>api.get('/findings').then(x=>setA(x.data.findings)).catch(e=>note('bad',errMsg(e)));useEffect(()=>{load()},[]);const update=async(id,status)=>{try{await api.patch('/findings/'+id+'/status',{status});load();note('ok','Finding updated.')}catch(e){note('bad',errMsg(e))}};return <><Head k="SECURITY POSTURE" title={<>Signals, not <em>surprises.</em></>} desc="Review indicators generated from network inventory and discovery activity."/><p className="notice"><ShieldCheck/> Findings are review indicators, not proof of compromise or a full vulnerability assessment.</p><section className="panel tablepanel"><div className="paneltitle"><b>Security findings ({a.length})</b></div><div className="scroll"><table><thead><tr><th>SEVERITY</th><th>FINDING</th><th>DEVICE</th><th>STATUS</th><th>UPDATE</th></tr></thead><tbody>{a.map(x=><tr key={x.id}><td>{x.severity}</td><td><b>{x.title}</b><small>{x.description}</small></td><td>{x.device_name||'—'}<small>{x.ip_address||''}</small></td><td>{x.status}</td><td><select value={x.status} onChange={e=>update(x.id,e.target.value)}><option>open</option><option>acknowledged</option><option>resolved</option></select></td></tr>)}</tbody></table></div>{!a.length&&<Empty text="No findings. Run discovery to add informational host review reminders."/>}</section></>}
function Reports({note}){const[d,setD]=useState([]),[stats,setS]=useState({});useEffect(()=>{Promise.all([api.get('/devices'),api.get('/dashboard')]).then(([a,b])=>{setD(a.data.devices);setS(b.data.stats)}).catch(e=>note('bad',errMsg(e)))},[]);const csv=()=>{const rows=[['Name','IP','Type','Status','Vendor','Location'],...d.map(x=>[x.name,x.ip_address,x.device_type,x.status,x.vendor||'',x.location||''])];const blob=new Blob([rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='topology-inventory.csv';a.click();URL.revokeObjectURL(url)};return <><Head k="REPORTING" title={<>Turn data into <em>direction.</em></>} desc="Live database summary and exportable device inventory." action={<button className="primary" onClick={csv} disabled={!d.length}>↓ Export inventory CSV</button>}/><div className="stats">{[['Devices',stats.devices],['Online',stats.online],['Connections',stats.links],['Open findings',stats.openFindings]].map(([t,v])=><div className="stat" key={t}><b>{v||0}</b><small>{t}</small></div>)}</div><section className="panel"><h3>Device inventory export</h3><p>CSV includes device name, IP, type, status, vendor and location. Generated from MySQL on demand.</p><button className="secondary" onClick={csv} disabled={!d.length}>Download CSV</button></section></>}
function SettingsPage({user,note}){const[name,setName]=useState(user.name);const save=async e=>{e.preventDefault();try{await api.patch('/auth/profile',{name});const u={...user,name};localStorage.setItem('tx_user',JSON.stringify(u));note('ok','Profile updated. Refresh the page to update the header.')}catch(e){note('bad',errMsg(e))}};return <><Head k="WORKSPACE PREFERENCES" title={<>System <em>settings.</em></>} desc="Manage your local profile and inspect application configuration."/><div className="columns"><section className="panel"><h3>Profile details</h3><form onSubmit={save} className="settingsform"><label>Display name<input value={name} onChange={e=>setName(e.target.value)}/></label><label>Email<input disabled value={user.email}/></label><label>Role<input disabled value={user.role}/></label><button className="primary">Save profile</button></form></section><section className="panel"><h3>Local environment</h3>{[['Frontend','React + Vite'],['Backend','Node.js + Express'],['Database','MySQL'],['API URL',import.meta.env.VITE_API_URL||'/api']].map(([a,b])=><div className="config" key={a}><span>{a}</span><b>{b}</b></div>)}<p className="muted">Database credentials and JWT secret stay in backend/.env.</p></section></div></>}
