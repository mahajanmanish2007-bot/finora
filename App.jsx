import { useEffect, useMemo, useRef, useState } from "react";

const Icon = ({ name, size = 20 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    wallet: <><path d="M3 7h18v13H3z"/><path d="M16 12h5v5h-5a2.5 2.5 0 0 1 0-5Z"/><path d="M5 7V5h13v2"/></>,
    chart: <><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/></>,
    repeat: <><path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    sliders: <><path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/></>,
    bot: <><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M8 17h8"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    qr: <><rect x="3" y="3" width="6" height="6"/><rect x="15" y="3" width="6" height="6"/><rect x="3" y="15" width="6" height="6"/><path d="M15 15h2v2h-2zM19 15h2v6h-6v-2M15 19v2"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    bank: <><path d="m3 10 9-6 9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    spark: <><path d="m12 3 1.4 4.1L17.5 8l-4.1 1.4L12 13.5l-1.4-4.1L6.5 8l4.1-.9Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7Z"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

const navItems = [
  ["Dashboard", "grid"], ["Accounts", "wallet"], ["Fraud Scanner", "shield"], ["Transactions", "wallet"], ["Cash Flow", "chart"],
  ["Recurring", "repeat"], ["Financial Health", "heart"], ["Alerts", "bell"], ["What-if Simulator", "sliders"],
  ["AI Assistant", "bot"],
];

const transactions = [
  { name: "Salary credit", detail: "Income  .  Today", amount: "+₹58,000", type: "income", icon: "S" },
  { name: "Zomato", detail: "Food  .  Today", amount: "-₹650", type: "expense", icon: "Z" },
  { name: "Netflix", detail: "Entertainment  .  Yesterday", amount: "-₹199", type: "expense", icon: "N" },
  { name: "Electricity", detail: "Bills  .  Dec 14", amount: "-₹1,248", type: "expense", icon: "E" },
];

function App() {
  const [active, setActive] = useState("Dashboard");
  const [range, setRange] = useState("6M");
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState("");
  const [showSplash,setShowSplash]=useState(true);
  const [recentTransactions,setRecentTransactions]=useState(transactions);
  const [showTransactionModal,setShowTransactionModal]=useState(false);
  const [searchQuery,setSearchQuery]=useState("");
  const [now,setNow]=useState(()=>new Date());
  const [isOnline,setIsOnline]=useState(()=>navigator.onLine);
  const [pullDistance,setPullDistance]=useState(0);
  const [isRefreshing,setIsRefreshing]=useState(false);
  const mainRef=useRef(null);
  const pullGestureRef=useRef(null);
  const [profile,setProfile]=useState(()=>{try{return JSON.parse(localStorage.getItem("finora-profile"))||{name:"Manish",email:"manish@example.com",phone:"+91 98765 43210",currency:"INR",photo:""}}catch{return {name:"Manish",email:"manish@example.com",phone:"+91 98765 43210",currency:"INR",photo:""}}});

  const updateProfile=(nextProfile)=>{
    setProfile(nextProfile);
    localStorage.setItem("finora-profile",JSON.stringify(nextProfile));
  };

  useEffect(()=>{
    const timer=window.setTimeout(()=>setShowSplash(false),3500);
    return ()=>window.clearTimeout(timer);
  },[]);

  useEffect(()=>{
    const main=mainRef.current;
    if(!main)return;

    const resetGesture=()=>{
      pullGestureRef.current=null;
      if(!isRefreshing)setPullDistance(0);
    };
    const handleTouchStart=(event)=>{
      if(window.scrollY>0 || event.touches.length!==1 || isRefreshing)return;
      pullGestureRef.current={startY:event.touches[0].clientY,startTime:Date.now(),active:false};
    };
    const handleTouchMove=(event)=>{
      const gesture=pullGestureRef.current;
      if(!gesture || window.scrollY>0 || event.touches.length!==1)return;
      const distance=event.touches[0].clientY-gesture.startY;
      const heldLongEnough=Date.now()-gesture.startTime>=450;
      if(distance>0 && heldLongEnough){
        gesture.active=true;
        event.preventDefault();
        setPullDistance(Math.min(140,distance*0.65));
      }
    };
    const handleTouchEnd=()=>{
      const gesture=pullGestureRef.current;
      if(!gesture?.active){
        resetGesture();
        return;
      }
      if(pullDistance>=90){
        setIsRefreshing(true);
        setPullDistance(64);
        window.setTimeout(()=>{
          window.location.reload();
        },350);
      }else{
        setPullDistance(0);
      }
      pullGestureRef.current=null;
    };

    main.addEventListener("touchstart",handleTouchStart,{passive:true});
    main.addEventListener("touchmove",handleTouchMove,{passive:false});
    main.addEventListener("touchend",handleTouchEnd,{passive:true});
    main.addEventListener("touchcancel",resetGesture,{passive:true});
    return ()=>{
      main.removeEventListener("touchstart",handleTouchStart);
      main.removeEventListener("touchmove",handleTouchMove);
      main.removeEventListener("touchend",handleTouchEnd);
      main.removeEventListener("touchcancel",resetGesture);
    };
  },[isRefreshing,pullDistance]);

  useEffect(()=>{
    const updateConnection=()=>setIsOnline(navigator.onLine);
    window.addEventListener("online",updateConnection);
    window.addEventListener("offline",updateConnection);
    return ()=>{
      window.removeEventListener("online",updateConnection);
      window.removeEventListener("offline",updateConnection);
    };
  },[]);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const period=now.getHours()<12?"morning":now.getHours()<18?"afternoon":"evening";
  const heading = useMemo(() => active === "Dashboard" ? `Good ${period}, ${profile.name.split(/\s+/)[0]||"User"}` : active, [active,period,profile.name]);
  const liveDate=now.toLocaleDateString("en-IN",{weekday:"long",day:"2-digit",month:"long",year:"numeric"}).toUpperCase();
  const downloadReport=()=>{
    const isoDate=now.toISOString().slice(0,10);
    const report=["Date,Description,Category,Amount",`${isoDate},Salary credit,Income,+58000`,`${isoDate},Zomato,Food,-650`,`${isoDate},Netflix,Entertainment,-199`,`${isoDate},Electricity,Bills,-1248`].join("\n");
    const url=URL.createObjectURL(new Blob([report],{type:"text/csv"}));
    const link=document.createElement("a");link.href=url;link.download="finora-financial-report.csv";link.click();URL.revokeObjectURL(url);
    notify("Financial report downloaded");
  };
  const addTransaction=(event)=>{
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const name=data.get("name")?.toString().trim();
    const amount=Number(data.get("amount"));
    if(!name||!Number.isFinite(amount)||amount<=0)return;
    const type=data.get("type");
    setRecentTransactions(current=>[{name,detail:`${data.get("category")}  .  Today`,amount:`${type==="income"?"+":"-"}₹${amount.toLocaleString("en-IN")}`,type,icon:name[0].toUpperCase()},...current].slice(0,6));
    setShowTransactionModal(false);notify("Transaction added to tracked activity");
  };

  return (
    <>
    {showSplash&&<div className="splash-screen" role="status" aria-label="Loading Finora"><img src="/app-logo.png" alt="Finora"/><h1>finora</h1><p>Your financial copilot</p><div className="splash-loader"><i/></div></div>}
    <div className={`app-shell ${showSplash?"app-loading":""}`}>
      <aside className={`sidebar ${mobileNav ? "open" : ""}`}>
        <div className="brand"><img className="brand-mark" src="/app-logo.png" alt="" /><span>finora</span></div>
        <nav className="nav-list" aria-label="Primary navigation">
          {navItems.map(([label, icon]) => (
            <button key={label} className={active === label ? "nav-item active" : "nav-item"} onClick={() => { setActive(label); setMobileNav(false); }}>
              <Icon name={icon} /><span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => setActive("Settings")}><Icon name="settings"/><span>Settings</span></button>
          <div className="profile">
            {profile.photo?<img className="avatar profile-avatar-image" src={profile.photo} alt="" />:<div className="avatar">{profile.name.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join("").toUpperCase()||"M"}</div>}
            <button className="profile-summary-button" onClick={() => setActive("Settings")} aria-label={`Edit ${profile.name}'s profile`}>
              <strong>{profile.name}</strong><small>Personal account · Edit</small>
            </button>
            <button aria-label="Edit profile" onClick={() => setActive("Settings")}>✎</button>
          </div>
        </div>
      </aside>
      {mobileNav && <button className="nav-backdrop" aria-label="Close menu" onClick={() => setMobileNav(false)} />}

      <main ref={mainRef}>
        <div
          className={`pull-refresh-indicator ${isRefreshing?"refreshing":""} ${pullDistance>0?"visible":""}`}
          style={{transform:`translate(-50%, ${isRefreshing?8:pullDistance>0?pullDistance-55:-55}px)`}}
          aria-live="polite"
        >
          <span className="pull-refresh-spinner"/>
          <span>{isRefreshing?"Refreshing...":pullDistance>=90?"Release to refresh":"Pull to refresh"}</span>
        </div>
        <header className="topbar">
          <button className="menu-button" onClick={() => setMobileNav(true)} aria-label="Open menu">☰</button>
          <div className="mobile-brand" aria-label="Finora"><img src="/app-logo.png" alt="" /><strong>finora</strong></div>
          <div className="topbar-title">{active}</div>
          <div className="top-actions">
            <label className="search"><Icon name="search" size={18}/><input aria-label="Search" placeholder="Search" value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&searchQuery.trim()){setActive("Transactions");}}}/></label>
            <button className="icon-button" aria-label="Notifications" onClick={() => setActive("Alerts")}><Icon name="bell" size={19}/><i /></button>
            <button className="mobile-profile" aria-label={`Edit ${profile.name}'s profile`} onClick={() => setActive("Settings")}><span>{profile.name.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join("").toUpperCase()||"M"}</span></button>
            <button className="add-button" onClick={() => setShowTransactionModal(true)}><Icon name="plus" size={18}/> Add transaction</button>
          </div>
        </header>

        <div className="content">
          {active === "Dashboard" ? (
            <>
              <section className="page-heading">
                <div><p>{liveDate}</p><h1>{heading}</h1><h2>{isOnline?"Here is your financial snapshot.":"Offline mode — showing the latest saved snapshot."}</h2></div>
                <button className="outline-button" onClick={downloadReport}>Download report</button>
              </section>

              <section className="card payment-hub">
                <div className="payment-hub-head"><div><p className="eyebrow">MONEY OVERVIEW</p><h3>Account center</h3></div><div className="balance-pill"><span>Tracked balance</span><strong>₹80,000</strong></div></div>
                <div className="payment-actions tracking-actions">
                  <button onClick={()=>setActive("Accounts")}><i><Icon name="bank" size={19}/></i><span>View accounts</span></button>
                  <button onClick={()=>setActive("Transactions")}><i><Icon name="clock" size={19}/></i><span>Transaction history</span></button>
                  <button onClick={()=>setActive("Fraud Scanner")}><i><Icon name="qr" size={19}/></i><span>Scan to inspect</span></button>
                  <button onClick={()=>setActive("Alerts")}><i><Icon name="bell" size={19}/></i><span>Safety alerts</span></button>
                </div>
              </section>

              <section className="metric-grid">
                <Metric title="Net worth" value="₹4,82,400" change="+8.4%" detail="vs. last month" tone="green"/>
                <Metric title="Monthly income" value="₹89,500" change="+12.2%" detail="vs. last month" tone="green"/>
                <Metric title="Monthly spend" value="₹51,860" change="+3.1%" detail="vs. last month" tone="red"/>
                <Metric title="Savings rate" value="32.6%" change="+4.8%" detail="of monthly income" tone="green"/>
              </section>

              <section className="dashboard-grid">
                <article className="card cashflow-card">
                  <div className="card-header">
                    <div><p className="eyebrow">CASH FLOW</p><h3>Income vs. expenses</h3></div>
                    <div className="range-tabs">{["1M","3M","6M","1Y"].map(v => <button key={v} className={range === v ? "selected" : ""} onClick={() => setRange(v)}>{v}</button>)}</div>
                  </div>
                  <div className="chart-summary"><div><span>Net cash flow</span><strong>₹72,840</strong></div><div className="legend"><b className="income-dot"/>Income<b className="expense-dot"/>Expenses</div></div>
                  <CashFlowChart range={range}/>
                </article>

                <article className="card health-card">
                  <div className="card-header"><div><p className="eyebrow">FINANCIAL HEALTH</p><h3>Your score</h3></div><button className="more" aria-label="Open financial health" onClick={() => setActive("Financial Health")}>•••</button></div>
                  <div className="score-ring" style={{"--score":"82%","--score-color":"#238a62"}}><div><strong>82</strong><span>/100</span></div></div>
                  <div className="score-label score-excellent"><b>Excellent</b><span>+6 pts this month</span></div>
                  <button className="text-button" onClick={() => setActive("Financial Health")}>View full analysis <Icon name="arrow" size={16}/></button>
                </article>
              </section>

              <section className="bottom-grid">
                <article className="card transactions-card">
                  <div className="card-header"><div><p className="eyebrow">ACTIVITY</p><h3>Recent transactions</h3></div><button className="text-button" onClick={() => setActive("Transactions")}>View all <Icon name="arrow" size={16}/></button></div>
                  <div className="transaction-list">
                    {recentTransactions.map((t,index) => <div className="transaction" key={`${t.name}-${index}`}><div className={`transaction-icon ${t.type}`}>{t.icon}</div><div><strong>{t.name}</strong><span>{t.detail}</span></div><b className={t.type}>{t.amount}</b></div>)}
                  </div>
                </article>
                <article className="card insight-card">
                  <div className="insight-icon"><Icon name="spark" size={22}/></div>
                  <p className="eyebrow">AI INSIGHT</p>
                  <h3>You can save ₹3,400 more this month</h3>
                  <p>Dining and subscription spending are 18% above your 3-month average.</p>
                  <button onClick={() => setActive("AI Assistant")}>See recommendations <Icon name="arrow" size={16}/></button>
                </article>
              </section>
            </>
          ) : <SecondaryPage active={active} notify={notify} setActive={setActive} profile={profile} updateProfile={updateProfile}/>}
        </div>
      </main>
      {showTransactionModal&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setShowTransactionModal(false)}}><form className="transaction-modal" onSubmit={addTransaction}><div className="modal-title"><div><p className="eyebrow">TRACK ACTIVITY</p><h3>Add transaction</h3></div><button type="button" onClick={()=>setShowTransactionModal(false)} aria-label="Close">×</button></div><label>Description<input name="name" required placeholder="e.g. Zomato"/></label><div className="modal-row"><label>Amount (₹)<input name="amount" type="number" min="1" required/></label><label>Type<select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label></div><label>Category<select name="category"><option>Food</option><option>Travel</option><option>Bills</option><option>Income</option><option>Entertainment</option><option>Other</option></select></label><button className="primary-button" type="submit">Add to tracked activity</button></form></div>}
      <AppFooter active={active} setActive={setActive} isOnline={isOnline}/>
      {toast && <div className="toast">{toast}</div>}
    </div>
    </>
  );
}

function AppFooter({ active, setActive, isOnline }) {
  const features=[
    ["Accounts","bank","Tracked balances"],
    ["Fraud Scanner","shield","QR safety check"],
    ["Transactions","wallet","CSV & activity"],
    ["AI Assistant","bot","Financial guidance"],
  ];
  return (
    <footer className="app-footer">
      <div className="footer-brand"><img src="/app-logo.png" alt="" /><div><strong>Finora</strong><span>Financial Health Copilot</span></div></div>
      <nav className="footer-features" aria-label="Important app features">
        {features.map(([label,icon,caption])=>(
          <button key={label} className={active===label?"active":""} onClick={()=>setActive(label)}>
            <Icon name={icon} size={18}/><span><strong>{label}</strong><small>{caption}</small></span>
          </button>
        ))}
      </nav>
      <p className="footer-note">{isOnline?"Live connection":"Offline"} · Prototype · No live payments</p>
    </footer>
  );
}

function Metric({ title, value, change, detail, tone }) {
  return <article className="metric-card"><div className="metric-title">{title}<span>•••</span></div><strong>{value}</strong><div className="metric-change"><b className={tone}>{change}</b><span>{detail}</span></div></article>;
}

function CashFlowChart({ range }) {
  const labels = range === "1M" ? ["W1","W2","W3","W4"] : range === "3M" ? ["Oct","Nov","Dec"] : range === "1Y" ? ["Jan","Mar","May","Jul","Sep","Nov"] : ["Jul","Aug","Sep","Oct","Nov","Dec"];
  return (
    <div className="chart-wrap">
      <div className="y-labels"><span>₹1L</span><span>₹75k</span><span>₹50k</span><span>₹25k</span><span>₹0</span></div>
      <div className="chart-area">
        <div className="grid-lines"><i/><i/><i/><i/><i/></div>
        <div className="bars">
          {labels.map((label, i) => (
            <div className="bar-group" key={label}><div className="bar income" style={{height:`${58 + (i % 3)*8}%`}}/><div className="bar expense" style={{height:`${38 + (i % 2)*9}%`}}/><span>{label}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SecondaryPage({ active, notify, setActive, profile, updateProfile }) {
  const descriptions = {
    Transactions: "Review and organize every account movement.",
    "Cash Flow": "Understand where money comes from and where it goes.",
    Recurring: "Keep track of subscriptions and scheduled payments.",
    "Financial Health": "A detailed view of your financial resilience.",
    "What-if Simulator": "Model decisions before making them.",
    "AI Assistant": "Ask questions and get personalized guidance.",
    Settings: "Manage your profile, accounts, and preferences.",
    Alerts: "Proactive warnings tailored to your spending.",
    Accounts: "View and track balances and account activity.",
    "Fraud Scanner": "Inspect QR codes and payment requests for fraud signals.",
  };
  if (active === "Accounts") return <AccountsPage notify={notify} setActive={setActive}/>;
  if (active === "Fraud Scanner") return <FraudScannerPage notify={notify}/>;
  if (active === "What-if Simulator") return <WhatIfPage notify={notify}/>;
  if (active === "Recurring") return <RecurringPage notify={notify}/>;
  if (active === "Alerts") return <AlertsPage notify={notify}/>;
  if (active === "Transactions") return <TransactionsPage notify={notify} setActive={setActive}/>;
  if (active === "Cash Flow") return <CashFlowPage/>;
  if (active === "Financial Health") return <FinancialHealthPage setActive={setActive}/>;
  if (active === "Settings") return <SettingsPage notify={notify} profile={profile} updateProfile={updateProfile}/>;
  const secondaryAction=()=>{
    if(active==="Transactions")notify("Choose Import CSV to add transactions");
    else if(active==="Accounts")notify("Account tracking is read-only in this prototype");
    else if(active==="AI Assistant")notify("Enter a question in the assistant input below");
    else notify(`${active} action started`);
  };
  return (
    <section className="secondary-page">
      <div className="page-heading"><div><p>FINORA COPILOT</p><h1>{active}</h1><h2>{descriptions[active]}</h2></div><button className="primary-button" onClick={secondaryAction}>{active==="Transactions"?"Import guide":active==="Accounts"?"Account info":active==="AI Assistant"?"Use assistant":"Add new"}</button></div>
      {active === "AI Assistant" ? <AIChat/> : (
        <div className="placeholder-grid">
          <article className="card large-placeholder"><p className="eyebrow">OVERVIEW</p><h3>{active} overview</h3><div className="placeholder-chart"/><div className="placeholder-caption"><span/><span/><span/></div></article>
          <article className="card side-placeholder"><p className="eyebrow">SMART INSIGHT</p><div className="insight-icon"><Icon name="spark"/></div><h3>Your plan is on track</h3><p>Three key opportunities are ready for your review.</p><button className="text-button" onClick={() => setActive("AI Assistant")}>Ask Finora <Icon name="arrow" size={16}/></button></article>
        </div>
      )}
    </section>
  );
}

function WhatIfPage({ notify }) {
  const [amount, setAmount] = useState(12000);
  const [paymentMode,setPaymentMode]=useState("Pay now");
  const monthlyEmi = paymentMode==="₹2,000 EMI" ? 2000 : 0;
  const projected = Math.max(0, 80000 - amount - monthlyEmi);
  return (
    <section className="secondary-page">
      <div className="page-heading"><div><p>FUTURE-FOCUSED PLANNING</p><h1>What-if Simulator</h1><h2>Test a purchase before it affects your balance.</h2></div></div>
      <div className="whatif-grid">
        <article className="card simulator-controls">
          <p className="eyebrow">SCENARIO</p><h3>What if I make a purchase?</h3>
          <label>Purchase amount <strong>₹{amount.toLocaleString("en-IN")}</strong></label>
          <input className="range" type="range" min="1000" max="50000" step="1000" value={amount} onChange={e=>setAmount(Number(e.target.value))}/>
          <div className="scenario-options"><button type="button" className={paymentMode==="Pay now"?"selected":""} onClick={()=>setPaymentMode("Pay now")}>Pay now</button><button type="button" className={paymentMode==="₹2,000 EMI"?"selected":""} onClick={()=>setPaymentMode("₹2,000 EMI")}>₹2,000 EMI</button></div>
          <button className="primary-button" onClick={()=>notify("Scenario recalculated")}>Run scenario</button>
        </article>
        <article className="card simulator-result">
          <p className="eyebrow">PROJECTED BALANCE · 30 DAYS</p><h3>₹{projected.toLocaleString("en-IN")}</h3>
          <div className="balance-track"><span style={{width:`${Math.max(8, (projected/80000)*100)}%`}}/></div>
          <p className={projected < 20000 ? "risk-text" : "safe-text"}>{projected < 20000 ? "Caution: this purchase may push you below your safe balance." : "This scenario remains within your safe balance."}</p>
        </article>
      </div>
    </section>
  );
}

function RecurringPage({ notify }) {
  const bills=[["Rent","HDFC Rent","₹18,000","1st","12 days"],["Netflix","Netflix","₹199","5th","Monthly"],["Mobile","Airtel","₹719","18th","Monthly"],["Insurance","LIC premium","₹2,400","24th","Monthly"]];
  return <section className="secondary-page"><div className="page-heading"><div><p>UPCOMING OBLIGATIONS</p><h1>Recurring Payments</h1><h2>Subscriptions and bills detected from your transactions.</h2></div><button className="primary-button" onClick={()=>notify("Recurring payments refreshed")}>Refresh</button></div><article className="card recurring-list">{bills.map(b=><div className="recurring-row" key={b[1]}><div className="transaction-icon">{b[0][0]}</div><div><strong>{b[1]}</strong><span>{b[4]} · Due {b[3]}</span></div><b>{b[2]}</b></div>)}</article></section>;
}

function AlertsPage({ notify }) {
  const alerts=[["High priority","Low balance forecast","Your balance may reach ₹1,200 after rent and subscriptions.","Today"],["Spending insight","Food spending is 40% above usual","Review Zomato and Swiggy spending for this week.","Yesterday"],["Bill reminder","EMI due on 15th","Ensure ₹8,500 is available in your primary account.","Dec 14"]];
  return <section className="secondary-page"><div className="page-heading"><div><p>PERSONALIZED NUDGES</p><h1>Alerts</h1><h2>Warnings based on your accounts and habits.</h2></div></div><div className="alerts-list">{alerts.map(a=><article className="card alert-row" key={a[1]}><div className="alert-dot"/><div><span>{a[0]} · {a[3]}</span><h3>{a[1]}</h3><p>{a[2]}</p></div><button onClick={()=>notify("Alert marked as reviewed")}>Review</button></article>)}</div></section>;
}

function TransactionsPage({ notify, setActive }) {
  const [rows,setRows]=useState([
    ["Zomato","UPI · Food","₹650","Today","High"],
    ["Uber","UPI · Travel","₹380","Today","High"],
    ["Salary","Bank · Income","₹58,000","Today","Verified"],
    ["Ramesh Kumar","UPI · Unclear","₹250","Yesterday","Review"],
  ]);
  const [importError,setImportError]=useState("");
  const fileInputRef=useRef(null);
  const parseCsvLine=(line)=>{
    const values=[];let value="";let quoted=false;
    for(let i=0;i<line.length;i++){
      const char=line[i];
      if(char==="\"")quoted=!quoted;
      else if(char===","&&!quoted){values.push(value.trim());value="";}
      else value+=char;
    }
    values.push(value.trim());
    return values;
  };
  const inferCategory=(description)=>{
    const text=description.toLowerCase();
    if(/salary|credit|income|refund/.test(text))return "Income";
    if(/zomato|swiggy|restaurant|cafe|coffee|snacks/.test(text))return "Food";
    if(/uber|ola|metro|rail|bus|travel/.test(text))return "Travel";
    if(/rent|electric|utility|mobile|broadband/.test(text))return "Bills";
    if(/netflix|spotify|subscription|entertainment/.test(text))return "Entertainment";
    return "Uncategorized";
  };
  const importCsv=(event)=>{
    const file=event.target.files?.[0];
    if(!file)return;
    setImportError("");
    const reader=new FileReader();
    reader.onload=()=>{
      try{
        const text=String(reader.result||"").replace(/^\uFEFF/, "");
        const lines=text.split(/\r?\n/).filter(line=>line.trim());
        if(lines.length<2)throw new Error("CSV has no transaction rows.");
        const headers=parseCsvLine(lines[0]).map(h=>h.toLowerCase());
        const descriptionIndex=headers.findIndex(h=>/description|merchant|narration|particular|transaction/.test(h));
        const amountIndex=headers.findIndex(h=>/amount|debit|credit/.test(h));
        if(descriptionIndex<0||amountIndex<0)throw new Error("Expected columns: description and amount.");
        const imported=lines.slice(1).map(line=>{
          const fields=parseCsvLine(line);
          const description=(fields[descriptionIndex]||"Imported transaction").replace(/^"|"$/g,"");
          const rawAmount=(fields[amountIndex]||"0").replace(/[₹,\s]/g,"");
          const amountNumber=Number(rawAmount);
          if(!description||description==="Imported transaction"||!Number.isFinite(amountNumber))throw new Error("Every transaction needs a description and valid numeric amount.");
          const formatted=Number.isFinite(amountNumber)?`${amountNumber<0?"-":"+"}₹${Math.abs(amountNumber).toLocaleString("en-IN")}`:"₹0";
          return [description,`CSV · ${inferCategory(description)}`,formatted,"Imported","High"];
        }).filter(row=>row[0]);
        if(!imported.length)throw new Error("No valid transaction rows found.");
        setRows(current=>[...imported,...current]);
        const categories=[...new Set(imported.map(row=>row[1].replace("CSV · ","")))].join(", ");
        const prompt=`Analyze my newly imported CSV with ${imported.length} transactions. Categorized groups: ${categories}. Summarize spending patterns, recurring payments, cash-flow risks, and 3 practical next steps.`;
        sessionStorage.setItem("finora-ai-handoff",prompt);
        notify(`${imported.length} transactions imported — starting AI analysis`);
        setActive("AI Assistant");
      }catch(error){setImportError(error.message||"Could not import CSV.");notify("CSV import failed");}
      if(fileInputRef.current)fileInputRef.current.value="";
    };
    reader.onerror=()=>{setImportError("Could not read the selected file.");notify("CSV import failed");};
    reader.readAsText(file);
  };
  return <section className="secondary-page">
    <div className="page-heading"><div><p>AUTO-CATEGORIZATION</p><h1>Transactions</h1><h2>Import a CSV and review categorized transactions immediately.</h2></div><button className="primary-button" onClick={()=>fileInputRef.current?.click()}>Import CSV</button></div>
    <input ref={fileInputRef} className="csv-input" type="file" accept=".csv,text/csv" onChange={importCsv}/>
    {importError&&<div className="import-error">{importError}</div>}
    <article className="card transaction-table">{rows.map((r,index)=><div className="table-row" key={`${r[0]}-${index}`}><div><strong>{r[0]}</strong><span>{r[1]} · {r[3]}</span></div><b>{r[2]}</b><span className={`confidence ${r[4].toLowerCase()}`}>{r[4]}</span></div>)}</article>
  </section>;
}

function AccountsPage({ notify, setActive }) {
  const accounts=[["Primary savings","HDFC •••• 4821","₹80,000","Updated today"],["Salary account","ICICI •••• 0198","₹42,500","Updated today"],["UPI-linked account","SBI •••• 7720","₹12,840","Updated yesterday"]];
  return <section className="secondary-page">
    <div className="page-heading"><div><p>TRACKED ACCOUNTS</p><h1>Accounts</h1><h2>View balances and activity. This prototype does not execute payments.</h2></div></div>
    <div className="payments-grid">
      <article className="card pay-main">
        <div className="pay-identity"><div className="avatar">M</div><div><span>Tracked portfolio</span><strong>Total ₹1,35,340</strong></div></div>
        <div className="account-list">{accounts.map(a=><div className="account-row" key={a[0]}><div><strong>{a[0]}</strong><span>{a[1]} · {a[3]}</span></div><b>{a[2]}</b></div>)}</div>
        <button className="primary-button" onClick={()=>setActive("Transactions")}>View transaction history</button>
      </article>
      <article className="card fraud-mini"><div className="shield-badge"><Icon name="shield" size={26}/></div><p className="eyebrow">SAFETY CENTER</p><h3>Inspect before action</h3><p>Scan suspicious QR codes and payment requests without executing a transaction.</p><button className="text-button" onClick={()=>setActive("Fraud Scanner")}>Open fraud scanner <Icon name="arrow" size={16}/></button></article>
    </div>
  </section>;
}

function FraudScannerPage({ notify }) {
  const [status,setStatus]=useState("idle");
  const [target,setTarget]=useState("");
  const [cameraOn,setCameraOn]=useState(false);
  const videoRef=useRef(null);
  const streamRef=useRef(null);
  const detectorIntervalRef=useRef(null);
  useEffect(()=>()=>{streamRef.current?.getTracks().forEach(track=>track.stop());window.clearInterval(detectorIntervalRef.current)},[]);
  const scan=()=>{setStatus("scanning");window.setTimeout(()=>{
    const risk=target.toLowerCase().includes("unknown");
    setStatus(risk?"risk":"safe");
    if(risk)notify("High-risk payment request detected. Do not proceed.");
  },700)};
  const startCamera=async()=>{
    try{
      const stream=await navigator.mediaDevices?.getUserMedia({video:{facingMode:"environment"}});
      if(!stream) throw new Error("Camera unavailable");
      streamRef.current=stream;
      if(videoRef.current){videoRef.current.srcObject=stream; await videoRef.current.play();}
      setCameraOn(true);
      window.clearInterval(detectorIntervalRef.current);
      if("BarcodeDetector" in window){
        const detector=new window.BarcodeDetector({formats:["qr_code"]});
        detectorIntervalRef.current=window.setInterval(async()=>{
          if(!videoRef.current)return;
          try{
            const codes=await detector.detect(videoRef.current);
            if(codes[0]?.rawValue){
              setTarget(codes[0].rawValue);
              const risk=codes[0].rawValue.toLowerCase().includes("unknown");
              setStatus(risk?"risk":"safe");
              if(risk)notify("High-risk payment request detected. Do not proceed.");
            }
          }catch{}
        },1000);
      }else{notify("Camera opened. Live QR decoding is not supported by this browser; use image upload or enter the QR value.");}
    }catch(error){notify("Camera unavailable. Use image upload or enter the QR value.");}
  };
  const inspectImage=async(event)=>{
    const file=event.target.files?.[0];
    if(!file)return;
    setStatus("scanning");
    try{
      const bitmap=await createImageBitmap(file);
      if("BarcodeDetector" in window){
        const detector=new window.BarcodeDetector({formats:["qr_code"]});
        const codes=await detector.detect(bitmap);
        if(codes[0]?.rawValue){setTarget(codes[0].rawValue);const risk=codes[0].rawValue.toLowerCase().includes("unknown");setStatus(risk?"risk":"safe");if(risk)notify("High-risk payment request detected. Do not proceed.");}
        else{setStatus("idle");notify("No QR code could be read from this image.");}
      }else{setStatus("idle");notify("This browser cannot decode QR images. Enter the QR value or use Chrome with QR support.");}
    }catch{setStatus("idle");notify("The selected image could not be scanned.");}
  };
  return <section className="secondary-page">
    <div className="page-heading"><div><p>PAYMENT SAFETY</p><h1>Fraud Scanner</h1><h2>Review QR codes and payment requests before approving a payment.</h2></div></div>
    <div className="scanner-grid">
      <article className="card scanner-panel">
        <div className={`qr-preview ${status}`}>
          {cameraOn?<video ref={videoRef} muted playsInline/>:<div className="scan-frame"><Icon name="qr" size={58}/><i/></div>}
          <span>{status==="scanning"?"Scanning…":status==="risk"?"High-risk signals found":status==="safe"?"No obvious risk signals":"Camera preview"}</span>
        </div>
        <div className="scanner-controls"><button type="button" onClick={startCamera}>Allow once · Open camera</button><label className="upload-button">Upload QR image<input type="file" accept="image/*" capture="environment" onChange={inspectImage}/></label></div>
        <label>QR value, UPI ID or payment link<input value={target} onChange={e=>setTarget(e.target.value)} placeholder="Try unknown@upi or paste a link"/></label>
        <button className="primary-button" onClick={scan}>Scan for fraud</button>
        <small className="demo-note">Prototype demo: checks visible heuristics only; it does not guarantee safety or replace official bank alerts.</small>
      </article>
      <article className={`card scan-result ${status}`}>
        <p className="eyebrow">SCAN RESULT</p>
        {status==="idle"&&<><div className="result-icon neutral"><Icon name="shield" size={30}/></div><h3>Ready to check</h3><p>Scan a QR or enter a payment request identifier.</p></>}
        {status==="scanning"&&<><div className="result-icon neutral">•••</div><h3>Analyzing payment</h3><p>Checking link structure and known risk patterns.</p></>}
        {status==="safe"&&<><div className="result-icon safe"><Icon name="shield" size={30}/></div><h3>No obvious fraud signals</h3><p>Proceed carefully and verify the receiver name before payment.</p></>}
        {status==="risk"&&<><div className="result-icon risk">!</div><h3>High-risk — do not pay</h3><p>This demo input matches suspicious patterns. Verify independently and block/report it.</p><button className="risk-button" onClick={()=>notify("Suspicious payment report submitted")}>Report suspicious payment</button></>}
      </article>
    </div>
  </section>;
}

function CashFlowPage() {
  const points=[["Today","₹80,000","Caution"],["Dec 21","₹72,500","Safe"],["Dec 28","₹1,200","Risk"],["Jan 5","₹41,200","Safe"],["Jan 15","₹36,800","Safe"]];
  return <section className="secondary-page"><div className="page-heading"><div><p>30-DAY FORECAST</p><h1>Cash Flow</h1><h2>Projected balance based on income, variable spending, and recurring bills.</h2></div></div><div className="forecast-grid"><article className="card forecast-chart"><p className="eyebrow">EXPECTED BANK BALANCE</p><h3>₹36,800 <span>by Jan 15</span></h3><div className="forecast-line"><i/><i/><i/><i/><i/></div><div className="forecast-dates">{points.map(p=><div key={p[0]}><strong>{p[1]}</strong><span>{p[0]}</span></div>)}</div></article><article className="card forecast-summary"><p className="eyebrow">FORECAST DRIVERS</p><h3>Upcoming minimum balance</h3><div className="driver"><span>Income expected</span><b>₹58,000</b></div><div className="driver"><span>Recurring bills</span><b>₹21,318</b></div><div className="driver"><span>Daily spending estimate</span><b>₹15,500</b></div><div className="forecast-warning"><strong>Lowest point: ₹1,200</strong><p>Projected on Dec 28 after rent and subscriptions.</p></div></article></div></section>;
}

function FinancialHealthPage({ setActive }) {
  const factors=[["Savings consistency","Strong","82"],["Debt load","Good","76"],["Emergency buffer","Needs work","58"],["Bill predictability","Strong","88"]];
  return <section className="secondary-page"><div className="page-heading"><div><p>FINANCIAL RESILIENCE</p><h1>Financial Health</h1><h2>Your score combines savings, debt, buffer, and bill predictability.</h2></div></div><div className="health-grid"><article className="card health-detail"><div className="score-ring large" style={{"--score":"82%","--score-color":"#238a62"}}><div><strong>82</strong><span>/100</span></div></div><b className="score-excellent">Excellent</b><p>+6 points this month</p></article><article className="card factors-card"><p className="eyebrow">WHAT SHAPES YOUR SCORE</p>{factors.map(f=>{const value=Number(f[2]); const tone=value>=75?"good":value>=60?"watch":"risk"; return <div className="factor" key={f[0]}><div><strong>{f[0]}</strong><span>{f[1]}</span></div><b>{f[2]}</b><div className={`factor-track ${tone}`}><i style={{width:`${f[2]}%`}}/></div></div>})}</article></div><button className="text-button" onClick={()=>setActive("What-if Simulator")}>Improve your score with a scenario <Icon name="arrow" size={16}/></button></section>;
}

function SettingsPage({ notify, profile, updateProfile }) {
  const [draft,setDraft]=useState(profile);
  const initials=draft.name.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join("").toUpperCase()||"M";
  const saveProfile=(event)=>{
    event.preventDefault();
    updateProfile(draft);
    notify("Profile saved");
  };
  const changePhoto=(event)=>{
    const file=event.target.files?.[0];
    if(!file)return;
    if(!file.type.startsWith("image/")){notify("Please choose an image file");return;}
    const reader=new FileReader();
    reader.onload=()=>setDraft(current=>({...current,photo:String(reader.result||"")}));
    reader.readAsDataURL(file);
  };
  return <section className="secondary-page">
    <div className="page-heading"><div><p>USER PROFILE</p><h1>Profile & Settings</h1><h2>Manage your personal and app preferences.</h2></div></div>
    <div className="profile-layout">
      <form className="card profile-editor" onSubmit={saveProfile}>
        <div className="profile-cover">
          <div className="profile-avatar">{draft.photo?<img src={draft.photo} alt="" />:<>{initials}</>}<label className="profile-photo-edit" aria-label="Change profile photo">✎<input type="file" accept="image/*" onChange={changePhoto}/></label></div>
          <div><h3>{draft.name||"User"}</h3><span>Personal account</span></div>
        </div>
        <div className="profile-fields">
          <label>Full name<input value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})} required/></label>
          <label>Email address<input type="email" value={draft.email} onChange={e=>setDraft({...draft,email:e.target.value})} required/></label>
          <label>Phone number<input value={draft.phone} onChange={e=>setDraft({...draft,phone:e.target.value})}/></label>
          <label>Currency<select value={draft.currency} onChange={e=>setDraft({...draft,currency:e.target.value})}><option value="INR">INR — Indian Rupee</option><option value="USD">USD — US Dollar</option><option value="EUR">EUR — Euro</option></select></label>
        </div>
        <button className="primary-button" type="submit">Save profile</button>
      </form>
      <div className="profile-side">
        <article className="card profile-summary"><p className="eyebrow">ACCOUNT</p><div className="summary-row"><span>Name</span><strong>{profile.name}</strong></div><div className="summary-row"><span>Email</span><strong>{profile.email}</strong></div><div className="summary-row"><span>Currency</span><strong>{profile.currency}</strong></div></article>
        <article className="card"><p className="eyebrow">PRIVACY</p><h3>Consent-first data access</h3><p>The intended architecture uses granular, revocable access and never requires bank passwords.</p><button className="primary-button" onClick={()=>notify("Privacy preferences opened")}>Manage consent</button></article>
      </div>
    </div>
  </section>;
}

function AIChat() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(()=>sessionStorage.getItem("finora-ai-handoff")?[sessionStorage.getItem("finora-ai-handoff")]:[]);
  useEffect(()=>{
    const handoff=sessionStorage.getItem("finora-ai-handoff");
    if(handoff){sessionStorage.removeItem("finora-ai-handoff");}
  },[]);
  const respond=(q)=>{
    const text=q.toLowerCase();
    if(text.includes("save"))return "Based on the demo profile, dining and subscriptions are the strongest savings opportunities. A reasonable first target is ₹3,400/month: review Zomato/Swiggy spend and unused subscriptions.";
    if(text.includes("forecast"))return "Demo forecast: the projected balance can reach ₹1,200 around Dec 28, then recover after expected income. This estimate excludes unrecorded cash spending.";
    if(text.includes("recurring"))return "Detected recurring items include rent, Netflix, Airtel/mobile recharge, and LIC insurance. Review due dates and cancellation options for low-use subscriptions.";
    if(text.includes("imported csv")||text.includes("import"))return "Your imported data is ready for review. I found the categorized transaction groups in the handoff; next, compare income versus expenses, identify repeated merchants, and flag unusually large outflows.";
    return "I can help with spending categories, forecasts, recurring payments, and affordability. For this prototype, please ask one of those topics so I can give a focused summary.";
  };
  const send=(text)=>{
    if(text.trim())setSent(s=>[...s,text.trim()]);
  };
  return <article className="card chat-card"><div className="chat-welcome"><img className="chat-logo" src="/app-logo.png" alt="" /><h3>How can I help with your finances?</h3><p>Ask about spending, savings, forecasts, or a financial decision.</p></div><div className="suggestions">{["Where can I save more?","Forecast next month","Analyze recurring payments"].map(q => <button key={q} onClick={()=>send(q)}>{q}</button>)}</div>{sent.map((q,i)=><div className="chat-turn" key={i}><div className="chat-message"><span>You</span><p>{q}</p></div><div className="chat-message assistant"><span>Finora</span><p>{respond(q)}</p></div></div>)}<div className="chat-input"><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ask Finora anything..." onKeyDown={e=>{if(e.key==="Enter"){send(message);setMessage("")}}}/><button onClick={()=>{send(message);setMessage("")}}><Icon name="arrow"/></button></div></article>;
}

export default App;
