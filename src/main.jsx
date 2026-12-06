import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LayoutDashboard, QrCode, Users, BookOpen, ChartColumn, Bell, Search, Menu, GraduationCap, ShieldCheck, Clock, CalendarDays, ScanLine, CircleCheck, Plus, Download, LogOut, Settings, ChevronDown, UserRound, RefreshCw } from 'lucide-react';
import './style.css';

const initialStudents = [
  {name:'Sanskriti Yadav', roll:'EA24', course:'BTECH · Year 3', attendance:69, status:'Active'},
  {name:'Nancy Hardia', roll:'EA18', course:'BTECH · Year 3', attendance:79, status:'Active'},
  {name:'Bhumika Sharma', roll:'EA08', course:'BTECH · Year 3', attendance:70, status:'Active'},
  {name:'Tanvi Gupta', roll:'EA29', course:'BTECH · Year 3', attendance:56, status:'Active'},
];
const navItems = [
  ['Dashboard',LayoutDashboard],['QR Attendance',QrCode],['Students',Users],['Courses',BookOpen],['Reports',ChartColumn]
];

function FakeQR({seed=4}) {
  // Decorative QR-like pattern for this UI prototype only; not a scannable token.
  const cells = Array.from({length:441},(_,i)=>{
    let x=i%21,y=Math.floor(i/21);
    const finder=(a,b)=>x>=a&&x<a+7&&y>=b&&y<b+7 && (x===a||x===a+6||y===b||y===b+6||(x>=a+2&&x<=a+4&&y>=b+2&&y<=b+4));
    const black=finder(0,0)||finder(14,0)||finder(0,14)||((x*13+y*7+x*y+seed)%9<4);
    return <span className={black?'dark':''} key={i}/>;
  });
  return <div className="qr-grid" aria-label="Illustrative QR code">{cells}</div>;
}

function App(){
  const [role,setRole]=useState('Admin');
  const [page,setPage]=useState('Dashboard');
  const [session,setSession]=useState(false);
  const [qrSeed,setQrSeed]=useState(4);
  const [students,setStudents]=useState(initialStudents);
  const [toast,setToast]=useState('');
  const [search,setSearch]=useState('');
  const [studentScan,setStudentScan]=useState(false);
  const [mobileNav,setMobileNav]=useState(false);
  const showToast=(msg)=>{setToast(msg);setTimeout(()=>setToast(''),2800)};
  const title=page==='Dashboard'?`${role} Dashboard`:page;
  const filtered=students.filter(s=>(s.name+s.roll+s.course).toLowerCase().includes(search.toLowerCase()));

  function startSession(){setSession(true);setQrSeed(v=>v+1);showToast('Demo attendance session started. QR is illustrative only.')}
  function refreshQR(){setQrSeed(v=>v+1);showToast('Demo QR refreshed (not a real secure token).')}
  function addStudent(){const n=students.length+1;setStudents([...students,{name:`New Student ${n}`,roll:`EA45${String(n).padStart(2,'0')}`,course:'BTECH · Year 3',attendance:0,status:'Active'}]);showToast('Sample student added to prototype.')}
  function exportCSV(){const csv='Name,Roll,Course,Attendance,Status\\n'+students.map(s=>`${s.name},${s.roll},${s.course},${s.attendance}%,${s.status}`).join('\\n');const blob=new Blob([csv],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='attendance-report.csv';a.click();URL.revokeObjectURL(a.href);}

  const dashboardAdmin=<>
    <div className="stats">
      <Stat label="Total Students" value="520" trend="+12 this month" icon={Users} tint="blue"/>
      <Stat label="Faculty Members" value="32" trend="Across departments" icon={GraduationCap} tint="purple"/>
      <Stat label="Departments" value="8" trend="Academic units" icon={BookOpen} tint="orange"/>
      <Stat label="Attendance Today" value="91.4%" trend="+3.2% from yesterday" icon={ChartColumn} tint="green"/>
    </div>
    <div className="two-col">
      <section className="card"><div className="card-heading"><div><h3>Attendance Overview</h3><p>Weekly student attendance</p></div><select aria-label="Attendance period"><option>This week</option><option>This month</option></select></div>
        <div className="bars">{[['Mon',78],['Tue',88],['Wed',72],['Thu',94],['Fri',86],['Sat',61],['Sun',35]].map(([day,val])=><div className="bar-col" key={day}><div className="bar-value">{val}%</div><div className="bar" style={{height:`${val*1.65}px`}}/><small>{day}</small></div>)}</div>
      </section>
      <section className="card"><div className="card-heading"><div><h3>Quick Actions</h3><p>Frequently used tasks</p></div></div>
        <div className="quick-actions"><button onClick={()=>setPage('QR Attendance')}><QrCode/><span>Start QR Attendance</span></button><button onClick={()=>setPage('Students')}><Plus/><span>Add Student</span></button><button onClick={()=>setPage('Reports')}><Download/><span>View Reports</span></button><button onClick={()=>setPage('Courses')}><BookOpen/><span>Manage Courses</span></button></div>
      </section>
    </div>
    <section className="card"><div className="card-heading"><div><h3>Recent Activity</h3><p>Latest department updates</p></div><button className="text-button" onClick={()=>setPage('Reports')}>View all</button></div>
      <div className="activity-list"><Activity icon={QrCode} title="Attendance session completed" detail="BTECH Year 3 · NETWORK ANALYSIS" time="10:45 AM" tag="Completed"/><Activity icon={Users} title="New student record added" detail="Ananya Gupta · EA23" time="09:30 AM" tag="Updated"/><Activity icon={Bell} title="Department notice published" detail="Internal examination schedule" time="Yesterday" tag="Published"/></div>
    </section>
  </>;

  const dashboardFaculty=<>
    <div className="stats"><Stat label="My Classes" value="4" trend="2 scheduled today" icon={BookOpen} tint="blue"/><Stat label="Students" value="146" trend="Across assigned classes" icon={Users} tint="purple"/><Stat label="Sessions Today" value={session?'1':'0'} trend={session?'Session active':'No session started'} icon={QrCode} tint="orange"/><Stat label="Avg. Attendance" value="86%" trend="This semester" icon={ChartColumn} tint="green"/></div>
    <section className="card"><div className="card-heading"><div><h3>Today's Classes</h3><p>Your teaching schedule</p></div><button className="primary" onClick={()=>setPage('QR Attendance')}>Generate QR <QrCode size={16}/></button></div><ClassTable/></section>
  </>;
  const dashboardStudent=<>
    <div className="stats"><Stat label="My Attendance" value="88%" trend="Good standing" icon={ChartColumn} tint="green"/><Stat label="Classes Attended" value="42 / 48" trend="6 classes missed" icon={CalendarDays} tint="blue"/><Stat label="My Subjects" value="5" trend="Current semester" icon={BookOpen} tint="purple"/><Stat label="New Notices" value="3" trend="Unread updates" icon={Bell} tint="orange"/></div>
    <section className="card student-hero"><div><span className="eyebrow">ATTENDANCE CHECK-IN</span><h2>Present in class?</h2><p>Scan your faculty's active QR code to register attendance for this session.</p><button className="primary" onClick={()=>setPage('QR Attendance')}><ScanLine size={17}/> Scan QR Code</button></div><div className="hero-icon"><QrCode size={62}/></div></section>
    <section className="card"><div className="card-heading"><div><h3>Subject Attendance</h3><p>Attendance status by subject</p></div></div><SubjectRows/></section>
  </>;

  function attendanceContent(){
    if(role==='Student')return <div className="attendance-layout"><section className="card scan-card"><div className="scan-icon"><ScanLine size={30}/></div><h2>Scan Secure QR</h2><p>Align the QR code shown by your faculty inside the scanning frame.</p><div className="scan-frame"><div className="scan-corners"/><QrCode size={72}/><span>Camera preview placeholder</span></div><button className="primary full" onClick={()=>{setStudentScan(true);showToast('Demo scan complete. Backend verification is not connected.')}}>{studentScan?<><CircleCheck size={17}/> Demo attendance marked</>:<><ScanLine size={17}/> Simulate QR Scan</>}</button><p className="small-note"><ShieldCheck size={14}/> Attendance is only recorded after server validation in the real system.</p></section><section className="card"><h3>Session Details</h3><div className="detail-row"><span>Subject</span><b>NETWORK ANALYSIS</b></div><div className="detail-row"><span>Faculty</span><b>Sujeet mishra</b></div><div className="detail-row"><span>Class</span><b>BTECH · Year 3</b></div><div className="detail-row"><span>Session status</span><span className={session?'status-live':'status-off'}>{session?'Live (demo)':'Not active'}</span></div></section></div>;
    return <div className="attendance-layout"><section className="card session-card"><div className="card-heading"><div><h3>Create Attendance Session</h3><p>Configure and launch a QR check-in</p></div><span className={session?'status-live':'status-off'}>{session?'● LIVE DEMO':'● NOT STARTED'}</span></div><label>Subject<select><option>NETWORK ANALYSIS</option><option>CONTROL SYSTEM</option><option>DIGITAL SYSTEM</option></select></label><label>Class<select><option>BTECH · Year 3 · Section A</option><option>BTECH · Year 3 · Section A</option></select></label><label>QR expiry<select><option>30 seconds</option><option>60 seconds</option><option>2 minutes</option></select></label><label>Session date<input type="date" defaultValue="2026-12-05"/></label><button className="primary full" onClick={startSession}><QrCode size={17}/>{session?'Restart Demo Session':'Generate Secure QR'}</button><div className="security-note"><ShieldCheck size={18}/><div><b>Security design</b><p>In the implemented system, the server creates a cryptographically random, short-lived token. This mockup QR is visual only.</p></div></div></section>
    <section className="card qr-panel"><div className="card-heading"><div><h3>Attendance QR Code</h3><p>Students scan to check in</p></div><span className="live-dot"/></div>{session?<><FakeQR seed={qrSeed}/><h3 className="qr-subject">NETWORK ANALYSIS</h3><p className="muted center">BTECH · Year 3 · Section A</p><div className="timer"><Clock size={15}/> Demo session active · QR illustrative</div>
    <div className="qr-actions"><button className="secondary" onClick={refreshQR}><RefreshCw size={16}/> Refresh demo QR</button><button className="danger" onClick={()=>{setSession(false);showToast('Demo session ended.')}}>End Session</button></div></>:<div className="empty-qr">
      <div><QrCode size={54}/><p>Start a session to display the QR code</p><button className="primary" onClick={startSession}>Start Session</button></div></div>}</section></div>
  }
  const pageContent=page==='Dashboard'?(role==='Admin'?dashboardAdmin:role==='Faculty'?dashboardFaculty:dashboardStudent):page==='QR Attendance'?attendanceContent():page==='Students'?<Students students={filtered} search={search} setSearch={setSearch} addStudent={addStudent}/>:page==='Courses'?<Courses/>:<Reports students={students} exportCSV={exportCSV}/>;

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav?'open':''}`}><div className="brand"><div className="brand-icon"><GraduationCap size={24}/></div><div><b>MERIDIAN<span>DESK</span></b><small>DEPARTMENT PORTAL</small></div></div><div className="side-label">MENU</div><nav>{navItems.map(([name,Icon])=><button key={name} className={`nav-item ${page===name?'active':''}`} onClick={()=>{setPage(name);setMobileNav(false)}}><Icon size={18}/><span>{name}</span>{name==='QR Attendance'&&role!=='Student'&&session&&<i className="nav-live"/>}</button>)}</nav><div className="sidebar-bottom"><div className="secure-box"><ShieldCheck size={19}/><div><b>Secure Campus</b><small>Protected workspace</small></div></div><button className="nav-item"><Settings size={18}/><span>Settings</span></button><button className="nav-item" onClick={()=>showToast('This is a demo. Sign out is not connected.')}><LogOut size={18}/><span>Sign out</span></button></div></aside>
    <div className="main-area"><header className="topbar"><button className="mobile-menu" onClick={()=>setMobileNav(!mobileNav)}><Menu/></button><div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div><div className="top-actions"><div className="searchbox"><Search size={16}/><input placeholder="Search anything..." value={search} onChange={e=>setSearch(e.target.value)}/></div><button className="icon-button" onClick={()=>showToast('You are all caught up!')}><Bell size={19}/><i/></button><div className="profile"><div className="avatar">{role==='Admin'?'AD':role==='Faculty'?'FA':'ST'}</div><div className="profile-text"><b>{role==='Admin'?'Admin User':role==='Faculty'?' PROFF.SUJEET MISHRA':'BHUMIKA SHARMA'}</b><small>{role}</small></div><ChevronDown size={15}/></div></div></header>
    <main className="content"><div className="page-title"><div><div className="eyebrow">ACROPOLIS INSTITUTE OF TECHNOLOGY AND RESEARCH</div><h1>{title}</h1><p>{page==='Dashboard'?'Here’s what’s happening in your department today.':page==='QR Attendance'?'Secure, time-limited QR attendance check-in.':`Manage and monitor ${page.toLowerCase()} for your department.`}</p></div><div className="role-switch"><span>Preview role</span><select value={role} onChange={e=>{setRole(e.target.value);setPage('Dashboard')}}><option>Admin</option><option>Faculty</option><option>Student</option></select></div></div>{pageContent}<footer>© 2026 MERIDIAN DESK · Campus Department Management System <span><ShieldCheck size={13}/> Secure QR Attendance Prototype</span></footer></main></div>
    {toast&&<div className="toast"><CircleCheck size={17}/>{toast}</div>}
  </div>
}
function Stat({label,value,trend,icon:Icon,tint}){return <div className="stat-card"><div className={`stat-icon ${tint}`}><Icon size={20}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-trend">{trend}</div></div>}
function Activity({icon:Icon,title,detail,time,tag}){return <div className="activity"><div className="activity-icon"><Icon size={17}/></div><div className="activity-copy"><b>{title}</b><small>{detail}</small></div><span className="activity-tag">{tag}</span><time>{time}</time></div>}
function ClassTable(){return <table className="data-table"><thead><tr><th>Subject</th><th>Class</th><th>Time</th><th>Students</th><th>Status</th></tr></thead><tbody><tr><td>NETWORK ANALYSIS</td><td>BTECH· Year 3</td><td>10:00 AM</td><td>48</td><td><span className="pill upcoming">Upcoming</span></td></tr><tr><td>CONTROL SYSTEM</td><td>BTECH · Year 3</td><td>12:00 PM</td><td>42</td><td><span className="pill upcoming">Upcoming</span></td></tr></tbody></table>}
function Students({students,search,setSearch,addStudent}){return <section className="card"><div className="card-heading"><div><h3>Student Directory</h3><p>Manage enrolled student profiles</p></div><button className="primary" onClick={addStudent}><Plus size={16}/> Add Student</button></div><div className="table-search"><Search size={16}/><input placeholder="Filter students by name, roll number..." value={search} onChange={e=>setSearch(e.target.value)}/></div><table className="data-table"><thead><tr><th>Student</th><th>Roll Number</th><th>Course</th><th>Attendance</th><th>Status</th></tr></thead><tbody>{students.map(s=><tr key={s.roll}><td><div className="person"><div className="avatar student-avatar">{s.name.split(' ').map(x=>x[0]).join('')}</div><b>{s.name}</b></div></td><td>{s.roll}</td><td>{s.course}</td><td><b>{s.attendance}%</b><div className="progress"><i style={{width:`${s.attendance}%`}}/></div></td><td><span className="pill active-pill">{s.status}</span></td></tr>)}</tbody></table>{!students.length&&<p className="empty">No students match your search.</p>}</section>}
function Courses(){return <div className="stats"><Stat label="Active Courses" value="12" trend="This academic year" icon={BookOpen} tint="blue"/><Stat label="Subjects" value="36" trend="Across 8 departments" icon={GraduationCap} tint="purple"/><Stat label="Class Sections" value="24" trend="Currently enrolled" icon={Users} tint="green"/><Stat label="Timetables" value="8" trend="Published" icon={CalendarDays} tint="orange"/></div>}
function SubjectRows(){return <div className="subject-rows">{[['NETWORK ANALYSIS',92],['CONTROL SYSTEM',85],['EMT',88],['COMMUNICATION SKILL',81]].map(([name,v])=><div className="subject-row" key={name}><div><b>{name}</b><span>{v}% attendance</span></div><div className="progress"><i style={{width:v+'%'}}/></div></div>)}</div>}
function Reports({students,exportCSV}){return <><div className="stats"><Stat label="Average Attendance" value="89%" trend="Department average" icon={ChartColumn} tint="green"/><Stat label="Sessions Conducted" value="124" trend="This month" icon={CalendarDays} tint="blue"/><Stat label="Students Below 75%" value="18" trend="Needs attention" icon={Users} tint="orange"/><Stat label="QR Sessions" value="96" trend="Secure sessions" icon={QrCode} tint="purple"/></div><section className="card"><div className="card-heading"><div><h3>Attendance Report</h3><p>Student attendance summary</p></div><button className="secondary" onClick={exportCSV}><Download size={16}/> Export CSV</button></div><table className="data-table"><thead><tr><th>Student</th><th>Roll Number</th><th>Attendance</th><th>Eligibility</th></tr></thead><tbody>{students.map(s=><tr key={s.roll}><td>{s.name}</td><td>{s.roll}</td><td>{s.attendance}%</td><td><span className={`pill ${s.attendance>=75?'active-pill':'warning-pill'}`}>{s.attendance>=75?'Eligible':'Below 75%'}</span></td></tr>)}</tbody></table></section></>}
createRoot(document.getElementById('root')).render(<App/>);
