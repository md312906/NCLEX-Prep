import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createClient } from '@supabase/supabase-js';
import { Check, BookOpen, Calendar, Clock, LogOut, ChevronLeft, ChevronRight, Heart, AlertCircle, Play, Pause, RotateCcw, Trophy } from 'lucide-react';
import './style.css';

const url = 'https://yidsgacblitlijlujilv.supabase.co';
const key = 'sb_publishable_UP4Ce44oxFzu5yGYDNUCsQ_m4BAK9aU';
const supabase = createClient(url, key);

const PLAN = [
  { date: '2027-01-02', label: 'Jan 2', phase: 'Pre-Bootcamp • Foundations', title: 'Mark K Lec 1 (Acid-Base) + ADPIE', tasks: ['Listen to Mark Klimek Lec 1 (Acid-Base)', 'Study ADPIE clinical judgment steps', 'Drill ABG & acid-base notes'] },
  { date: '2027-01-03', label: 'Jan 3', phase: 'Pre-Bootcamp • Foundations', title: 'Mark K Lec 2 (Psych/Abuse) + ABCs', tasks: ['Listen to Mark Klimek Lec 2 (Psych/Abuse)', 'Review ABCs & Maslow prioritization', 'Note acute vs. chronic traps'] },
  { date: '2027-01-04', label: 'Jan 4', phase: 'Pre-Bootcamp • Foundations', title: 'Delegation Rules + Lec 1–2 Review', tasks: ['Master RN/LPN/UAP delegation (RN keeps EAT)', 'Consolidate Mark K Lec 1 & 2 notes', 'Light flashcard review'] },
  { date: '2027-01-05', label: 'Jan 5', phase: 'Pre-Bootcamp • Cardiac/Lytes', title: 'Mark K Lec 3 (Drug Tox) + Electrolytes', tasks: ['Listen to Mark Klimek Lec 3 (Drug Tox)', 'Master K+ ECGs (Hypo vs Hyperkalemia)', 'Memorize Ca2+ ECGs & Digoxin + Loop trap'] },
  { date: '2027-01-06', label: 'Jan 6', phase: 'Pre-Bootcamp • Cardiac/Lytes', title: 'Mark K Lec 4 (Cardiac) + Auscultation', tasks: ['Listen to Mark Klimek Lec 4 (Cardiac)', 'Master APT-M landmarks (All People Enjoy Time Magazine)', 'Study Aortic Stenosis "SAD" triad'] },
  { date: '2027-01-07', label: 'Jan 7', phase: 'Pre-Bootcamp • Priority', title: 'Mark K Lec 12 (Prioritization & Delegation)', tasks: ['Listen carefully to Mark Klimek Lec 12', 'Review prioritization frameworks', 'Do the 2 ADPIE practice questions in Study Guide'] },
  { date: '2027-01-08', label: 'Jan 8', phase: 'Rest Day', title: 'Rest Day • Light Flashcards', tasks: ['Light flashcard review only', 'Rest & reset for next week'] },
  { date: '2027-01-09', label: 'Jan 9', phase: 'Pre-Bootcamp • Core Systems', title: 'Mark K Lec 5 (Diabetes)', tasks: ['Listen to Mark Klimek Lec 5 (Diabetes)', 'Review insulin peaks & onset times', 'Compare DKA vs. HHS'] },
  { date: '2027-01-10', label: 'Jan 10', phase: 'Pre-Bootcamp • Core Systems', title: 'Mark K Lec 6 (Endocrine)', tasks: ['Listen to Mark Klimek Lec 6 (Endocrine)', 'Finish endocrine/diabetes notes', 'Highlight thyroid & adrenal emergencies'] },
  { date: '2027-01-11', label: 'Jan 11', phase: 'Pre-Bootcamp • Core Systems', title: 'Mark K Lec 7 (Psych) + Lec 8 (OB)', tasks: ['Listen to Mark Klimek Lec 7 (Psych)', 'Start Mark Klimek Lec 8 (OB/L&D)', 'Review therapeutic communication'] },
  { date: '2027-01-12', label: 'Jan 12', phase: 'Pre-Bootcamp • Core Systems', title: 'Mark K Lec 9 (OB/L&D)', tasks: ['Finish Mark Klimek Lec 8–9', 'Master VEAL CHOP fetal heart tones', 'Review preeclampsia & mag sulfate'] },
  { date: '2027-01-13', label: 'Jan 13', phase: 'Pre-Bootcamp • Final Lectures', title: 'Mark K Lec 10 (Peds) & Lec 11 (Labs/Misc)', tasks: ['Listen to Mark Klimek Lec 10 (Peds)', 'Listen to Mark Klimek Lec 11 (Labs/Misc)', 'Build 1-page lab values & antidotes sheet'] },
  { date: '2027-01-14', label: 'Jan 14', phase: 'Rest Day', title: 'Rest Day • Prep for Bootcamp Launch', tasks: ['Prep account to activate 1-Month Bootcamp tomorrow', 'Full mental reset'] },
  { date: '2027-01-15', label: 'Jan 15', phase: 'Bootcamp Wk 1 • Launch', title: 'ACTIVATE 1-Month Bootcamp ($59) + CAT #1', tasks: ['Activate NCLEX Bootcamp (Jan 15–Feb 15)', 'Set Study Schedule Creator (Jan 15 → Feb 15)', 'Take CAT Readiness Exam #1 (Baseline)', "Watch Dr. Emily's NGN Strategy Course"] },
  { date: '2027-01-16', label: 'Jan 16', phase: 'Bootcamp Wk 1 • Cardio/Resp', title: 'Cardio & Resp Crash Courses', tasks: ['Watch Cardio Crash Course videos', 'Review ECG & Valve Cheat Sheets', 'Complete 75–90 Qs & tag weak items'] },
  { date: '2027-01-17', label: 'Jan 17', phase: 'Bootcamp Wk 1 • Cardio/Resp', title: 'Cardio & Resp Q-Bank Sprint', tasks: ['Complete 75–90 mixed Cardio/Resp Qs', 'Pair missed ECG/valve Qs with Cheat Sheets', 'Review rationales'] },
  { date: '2027-01-18', label: 'Jan 18', phase: 'Bootcamp Wk 1 • Cardio/Resp', title: 'Wrap Cardio/Resp Block', tasks: ['Watch remaining Resp Crash Course videos', 'Complete 75–90 Qs', 'Light evening flashcards'] },
  { date: '2027-01-19', label: 'Jan 19', phase: 'Bootcamp Wk 1 • Lytes/Pharm', title: 'Fluid/Electrolytes, Pharm & Med-Math', tasks: ['Fluid/Electrolytes & Pharm Qs', 'Med-Math practice drill', 'Complete 2 NGN Case Studies'] },
  { date: '2027-01-20', label: 'Jan 20', phase: 'Bootcamp Wk 1 • Lytes/Pharm', title: 'Lytes/Pharm + 2 NGN Case Studies', tasks: ['Complete Pharm/Lytes Qs', 'Complete 2 NGN Case Studies', 'Review rationales'] },
  { date: '2027-01-21', label: 'Jan 21', phase: 'Bootcamp Wk 1 • Review', title: 'Review Week 1 Tagged Qs + Rest Evening', tasks: ['Review all tagged Review Qs from Week 1', 'Take a protected rest evening'] },
  { date: '2027-01-22', label: 'Jan 22', phase: 'Bootcamp Wk 2 • Endo/Neuro', title: 'Endocrine (DKA/HHS, Thyroid) & Neuro', tasks: ['Study DKA/HHS & thyroid emergencies', 'Complete 75–90 Qs', 'Optional: re-listen to Mark K Lec 5 if weak'] },
  { date: '2027-01-23', label: 'Jan 23', phase: 'Bootcamp Wk 2 • Endo/Neuro', title: 'Neuro (ICP, Stroke, SCI)', tasks: ['Study ICP, stroke, spinal cord injury', 'Complete 75–90 Qs', 'Optional: re-listen to Mark K Lec 6 if weak'] },
  { date: '2027-01-24', label: 'Jan 24', phase: 'Bootcamp Wk 2 • GI/Renal', title: 'GI Bleed, Cirrhosis, Pancreatitis', tasks: ['GI bleed, cirrhosis, pancreatitis review', 'Complete 3 NGN Case Studies', 'Tag missed Qs'] },
  { date: '2027-01-25', label: 'Jan 25', phase: 'Bootcamp Wk 2 • GI/Renal', title: 'AKI/CKD & Renal Sprint', tasks: ['AKI/CKD review + Cheat Sheets', 'Complete 3 NGN Case Studies', 'Evening mnemonic review'] },
  { date: '2027-01-26', label: 'Jan 26', phase: 'Bootcamp Wk 2 • High-Risk Meds', title: 'High-Risk Meds, IV Fluids & Blood', tasks: ['High-risk meds & IV fluids Cheat Sheets', 'Blood transfusion reaction drills', 'Practice Qs'] },
  { date: '2027-01-27', label: 'Jan 27', phase: 'Bootcamp Wk 2 • High-Risk Meds', title: 'Cheat Sheet Deep Review', tasks: ['Consolidate IV/blood/med Cheat Sheets', 'Clear flagged Review items', 'Rest early'] },
  { date: '2027-01-28', label: 'Jan 28', phase: 'Bootcamp Wk 2 • Exam Day', title: 'CAT Readiness Exam #2', tasks: ['Take Bootcamp CAT Readiness Exam #2', 'Deep rationale review', 'Write 1-line takeaways for misses'] },
  { date: '2027-01-29', label: 'Jan 29', phase: 'Bootcamp Wk 3 • OB/Maternity', title: 'OB/Maternity (FHR, Mag Sulfate, PPH)', tasks: ['FHR strips, mag sulfate, PPH review', 'Complete 85 Qs', 'Optional: re-listen to Mark K Lec 9 on walk'] },
  { date: '2027-01-30', label: 'Jan 30', phase: 'Bootcamp Wk 3 • OB/Maternity', title: 'OB Q-Bank & NGN Practice', tasks: ['Complete 85 OB/Maternity Qs', 'Review Cheat Sheets for missed Qs'] },
  { date: '2027-01-31', label: 'Jan 31', phase: 'Bootcamp Wk 3 • Peds', title: 'Peds Milestones, Vaccines, Croup/Epiglottitis', tasks: ['Peds milestones & vaccine schedule', 'Croup vs. Epiglottitis', 'Complete 3 NGN Case Studies'] },
  { date: '2027-02-01', label: 'Feb 1', phase: 'Bootcamp Wk 3 • Peds', title: 'Peds Sprint + 3 NGN Case Studies', tasks: ['Complete 3 NGN Case Studies', 'Review rationale notes', 'Optional: re-listen to Mark K Lec 10'] },
  { date: '2027-02-02', label: 'Feb 2', phase: 'Bootcamp Wk 3 • Psych/Safety', title: 'Psych & Therapeutic Communication', tasks: ['Psych & therapeutic comm review', 'Complete 85 Qs', 'Review safety & restraints'] },
  { date: '2027-02-03', label: 'Feb 3', phase: 'Bootcamp Wk 3 • Psych/Safety', title: 'Safety & Infection Control', tasks: ['Isolation precautions & allergies', 'Complete 85 Qs', 'Tag weak spots'] },
  { date: '2027-02-04', label: 'Feb 4', phase: 'Bootcamp Wk 3 • Exam Day', title: 'CAT Readiness Exam #3', tasks: ['Take Bootcamp CAT Readiness Exam #3', 'Review rationales', 'Protected rest evening'] },
  { date: '2027-02-05', label: 'Feb 5', phase: 'Bootcamp Wk 4 • Simulation', title: 'CAT Readiness Exam #4 (Full Timed)', tasks: ['Take Bootcamp CAT Readiness Exam #4 (timed)', 'Assess stamina & pacing'] },
  { date: '2027-02-06', label: 'Feb 6', phase: 'Bootcamp Wk 4 • Remediation', title: 'Deep Review of Missed Items', tasks: ['Deep review of CAT #4 missed items', 'Finish remaining NGN Case Studies'] },
  { date: '2027-02-07', label: 'Feb 7', phase: 'Bootcamp Wk 4 • Remediation', title: 'Finish Remaining NGN Case Studies', tasks: ['Complete remaining NGN Case Studies', 'Light flashcard review'] },
  { date: '2027-02-08', label: 'Feb 8', phase: 'Bootcamp Wk 4 • Weak Spots', title: 'Drill Bottom 3 Weak Categories', tasks: ['Identify bottom 3 weak categories', 'Re-drill tagged Review Qs'] },
  { date: '2027-02-09', label: 'Feb 9', phase: 'Bootcamp Wk 4 • Weak Spots', title: 'Re-listen to Mark K Lec 12 + Weak Spots', tasks: ['Re-listen to Mark K Lec 12 (Prioritization)', 'Drill bottom 3 weak categories'] },
  { date: '2027-02-10', label: 'Feb 10', phase: 'Bootcamp Wk 4 • Weak Spots', title: 'Clear All Tagged Review Questions', tasks: ['Finish all tagged Review Qs', 'Review Cheat Sheets'] },
  { date: '2027-02-11', label: 'Feb 11', phase: 'Bootcamp Wk 4 • Lock In', title: '60–75 Mixed Qs + Sleep Schedule', tasks: ['Complete 60–75 mixed Qs', 'Lock in early sleep schedule'] },
  { date: '2027-02-12', label: 'Feb 12', phase: 'Bootcamp Wk 4 • Lock In', title: '60–75 Mixed Qs + Confidence Check', tasks: ['Complete 60–75 mixed Qs', 'Light review of top mnemonics'] },
  { date: '2027-02-13', label: 'Feb 13', phase: 'Countdown • Taper', title: 'Light 2-Hour Review', tasks: ['Review tagged Bootcamp Qs & Cheat Sheets', 'Review Mark K Lec 12 rules', 'Stop after 2 hours!'] },
  { date: '2027-02-14', label: 'Feb 14', phase: 'Countdown • Rest', title: 'NO Practice Questions!', tasks: ['Pack ID & ATT', 'Hydrate & eat well', 'Sleep early — you got this!'] },
  { date: '2027-02-15', label: 'Feb 15', phase: 'EXAM DAY', title: 'NCLEX-RN Exam Day! 🎓', tasks: ['Trust your ADPIE process', 'Go earn that RN!'] }
];

const FLASHCARDS = [
  { q: 'What are the ECG hallmarks of Hyperkalemia (K+ > 5.0)?', a: 'Tall peaked T waves, widened QRS, prolonged PR, sine wave → V-fib. Protect the heart FIRST with IV Calcium Gluconate!' },
  { q: 'What are the ECG hallmarks of Hypokalemia (K+ < 3.5)?', a: 'Flattened/inverted T waves, prominent U wave, ST depression. "U need more K+!" Replace PO or diluted IV (max 10 mEq/hr peripheral).' },
  { q: 'What is the Digoxin + Loop Diuretic NCLEX trap?', a: 'Furosemide drops K+, which triggers Digoxin toxicity (nausea, yellow-green halos, bradycardia). Check K+ and hold Digoxin if apical pulse < 60 bpm.' },
  { q: 'APT-M Cardiac Auscultation Landmarks?', a: 'Aortic (2nd ICS RSB) • Pulmonic (2nd ICS LSB) • Erb’s Point (3rd ICS LSB) • Tricuspid (4th ICS LSB) • Mitral/Apical (5th ICS MCL).' },
  { q: 'What is the Aortic Stenosis "SAD" Triad?', a: 'Syncope, Angina, Dyspnea. Harsh systolic murmur at 2nd ICS RSB radiating to carotids. Caution with nitro, ACEi, aggressive diuretics.' },
  { q: 'RN vs. LPN vs. UAP Delegation Rule?', a: 'RN keeps EAT (Evaluate, Assess, Teach), unstable patients & initial IV meds. LPN = stable + oral meds. UAP = ADLs + stable vitals.' }
];

const CAT_EXAMS = [
  { id: 'cat1', label: 'CAT Readiness Exam #1 (Baseline)', date: 'Jan 15' },
  { id: 'cat2', label: 'CAT Readiness Exam #2', date: 'Jan 28' },
  { id: 'cat3', label: 'CAT Readiness Exam #3', date: 'Feb 4' },
  { id: 'cat4', label: 'CAT Readiness Exam #4 (Timed Sim)', date: 'Feb 5' }
];

function Confetti({ active }) {
  if (!active) return null;
  const colors = ['#e84b8a', '#ff6ba6', '#d4ab5a', '#f3dfb0', '#4a2a33'];
  return (
    <>
      {Array.from({ length: 36 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            background: colors[i % colors.length],
            animationDelay: `${Math.random() * 0.4}s`
          }}
        />
      ))}
    </>
  );
}

function StudyTimer() {
  const [minutes, setMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setSecondsLeft(s => {
        if (s <= 1) { setRunning(false); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  function selectPreset(m) {
    setRunning(false);
    setMinutes(m);
    setSecondsLeft(m * 60);
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <div>
        <div className="stat-label">Focus Study Timer</div>
        <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--pink)', letterSpacing: '0.03em' }}>{mm}:{ss}</div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <button className={`btn ${minutes === 25 ? 'btn-soft' : ''}`} style={{ padding: '8px 12px', fontSize: 12 }} onClick={() => selectPreset(25)}>25m</button>
        <button className={`btn ${minutes === 50 ? 'btn-soft' : ''}`} style={{ padding: '8px 12px', fontSize: 12 }} onClick={() => selectPreset(50)}>50m</button>
        <button className="btn btn-pink" style={{ width: 'auto', padding: '9px 16px' }} onClick={() => setRunning(r => !r)}>
          {running ? <><Pause size={15} /> Pause</> : <><Play size={15} /> Start</>}
        </button>
        <button className="btn btn-soft" style={{ padding: '9px 12px' }} onClick={() => selectPreset(minutes)}><RotateCcw size={15} /></button>
      </div>
    </div>
  );
}

function Auth() {
  const [mode, setMode] = useState('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      const fn = mode === 'signup' ? supabase.auth.signUp : supabase.auth.signInWithPassword;
      const { error } = await fn.call(supabase.auth, { email, password });
      if (error) throw error;
      if (mode === 'signup') setMsg('Account created! If email confirm is on, check your inbox.');
    } catch (err) {
      setMsg(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-wrap">
      <div className="auth-card">
        <div className="badge-icon"><Heart size={26} fill="currentColor" /></div>
        <h1 className="auth-title">NCLEX <span>Pink HQ</span></h1>
        <p className="auth-sub">Jan 2 – Feb 15 • Your Future RN Study Hub</p>
        <div className="seg">
          <button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Create Account</button>
          <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Log In</button>
        </div>
        <form onSubmit={submit}>
          <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button className="btn btn-pink" disabled={busy}>{busy ? 'Please wait...' : mode === 'signup' ? 'Start Studying 💖' : 'Sign In ✨'}</button>
        </form>
        {msg && <div className="msg">{msg}</div>}
      </div>
    </main>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('today');
  const [dayIdx, setDayIdx] = useState(0);
  const [completed, setCompleted] = useState({});
  const [notes, setNotes] = useState({});
  const [burst, setBurst] = useState(false);
  const [flipped, setFlipped] = useState({});

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const idx = PLAN.findIndex(d => d.date === todayStr);
    if (idx >= 0) setDayIdx(idx);
  }, []);

  useEffect(() => {
    if (!user) return;
    supabase.from('study_progress').select('*').eq('user_id', user.id).maybeSingle().then(({ data }) => {
      if (data) {
        setCompleted(data.completed || {});
        setNotes(data.notes || {});
      }
    });
  }, [user]);

  async function saveRemote(nextComp, nextNotes) {
    if (!user) return;
    await supabase.from('study_progress').upsert({
      user_id: user.id,
      completed: nextComp,
      notes: nextNotes,
      updated_at: new Date().toISOString()
    });
  }

  function triggerConfetti() {
    setBurst(true);
    setTimeout(() => setBurst(false), 2300);
  }

  function toggleTask(date, tIdx) {
    const k = `${date}:${tIdx}`;
    const nextComp = { ...completed, [k]: !completed[k] };
    setCompleted(nextComp);
    saveRemote(nextComp, notes);
    const dayObj = PLAN.find(d => d.date === date);
    if (dayObj && dayObj.tasks.every((_, i) => nextComp[`${date}:${i}`])) {
      triggerConfetti();
    }
  }

  function updateNote(keyName, val) {
    const nextNotes = { ...notes, [keyName]: val };
    setNotes(nextNotes);
    saveRemote(completed, nextNotes);
  }

  const totalTasks = useMemo(() => PLAN.reduce((a, d) => a + d.tasks.length, 0), []);
  const doneTasks = useMemo(() => PLAN.reduce((a, d) => a + d.tasks.filter((_, i) => completed[`${d.date}:${i}`]).length, 0), [completed]);
  const overallPct = Math.round((doneTasks / totalTasks) * 100);

  const day = PLAN[dayIdx];
  const dayDone = day.tasks.filter((_, i) => completed[`${day.date}:${i}`]).length;
  const dayPct = Math.round((dayDone / day.tasks.length) * 100);

  const daysLeft = Math.max(0, Math.ceil((new Date('2027-02-15T08:00:00') - new Date()) / (1000 * 60 * 60 * 24)));

  const weakSpotEntries = useMemo(
    () => PLAN.filter(d => (notes[d.date] || '').trim().length > 0),
    [notes]
  );

  if (!user) return <Auth />;

  return (
    <div>
      <Confetti active={burst} />
      <header className="banner">
        <div className="banner-inner">
          <div>
            <h1 style={{ fontSize: 28 }}>NCLEX <span style={{ color: 'var(--gold-light)' }}>Pink HQ</span> ✨</h1>
            <div style={{ fontSize: 12, color: 'var(--pink-soft)', fontWeight: 700, marginTop: 2 }}>
              Jan 2 – Feb 15, 2027 • {daysLeft} days until Exam Day
            </div>
          </div>
          <button className="btn btn-ghost" onClick={() => supabase.auth.signOut()}><LogOut size={15} /> Log out</button>
        </div>
      </header>

      <main className="wrap">
        <nav className="nav">
          <button className={tab === 'today' ? 'active' : ''} onClick={() => setTab('today')}><Calendar size={15} /> Daily Tracker</button>
          <button className={tab === 'weak' ? 'active' : ''} onClick={() => setTab('weak')}><AlertCircle size={15} /> Weak Spots</button>
          <button className={tab === 'scores' ? 'active' : ''} onClick={() => setTab('scores')}><Trophy size={15} /> CAT Scores</button>
          <button className={tab === 'guide' ? 'active' : ''} onClick={() => setTab('guide')}><BookOpen size={15} /> Study Guide</button>
          <button className={tab === 'schedule' ? 'active' : ''} onClick={() => setTab('schedule')}><Clock size={15} /> Time Blocks</button>
        </nav>

        <div className="stats-grid">
          <div className="card" style={{ marginBottom: 0 }}>
            <div className="stat-label">Overall Progress</div>
            <div className="stat-val">{overallPct}%</div>
            <div className="bar-track"><div className="bar-fill" style={{ width: `${overallPct}%` }} /></div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>{doneTasks} of {totalTasks} tasks checked off</div>
          </div>
          <div className="card" style={{ marginBottom: 0 }}>
            <div className="stat-label">Today’s Focus ({day.label})</div>
            <div className="stat-val">{dayPct}%</div>
            <div className="bar-track"><div className="bar-fill" style={{ width: `${dayPct}%` }} /></div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>{dayDone} of {day.tasks.length} done</div>
          </div>
        </div>

        {tab === 'today' && (
          <>
            <StudyTimer />
            <div className="day-strip">
              {PLAN.map((d, i) => {
                const isDone = d.tasks.every((_, ti) => completed[`${d.date}:${ti}`]);
                return (
                  <div
                    key={d.date}
                    className={`day-pill ${i === dayIdx ? 'active' : ''} ${isDone ? 'done' : ''}`}
                    onClick={() => setDayIdx(i)}
                  >
                    <div style={{ fontSize: 12, fontWeight: 800 }}>{d.label}</div>
                    <div style={{ fontSize: 11 }}>{isDone ? '💖 Done' : `Day ${i + 1}`}</div>
                  </div>
                );
              })}
            </div>

            <div className="leopard-frame">
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span className="tag">{day.phase}</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-soft" style={{ padding: '6px 10px' }} onClick={() => setDayIdx(Math.max(0, dayIdx - 1))}><ChevronLeft size={16} /></button>
                    <button className="btn btn-soft" style={{ padding: '6px 10px' }} onClick={() => setDayIdx(Math.min(PLAN.length - 1, dayIdx + 1))}><ChevronRight size={16} /></button>
                  </div>
                </div>
                <h2 style={{ fontSize: 22, marginBottom: 14 }}>{day.label}: {day.title}</h2>

                {day.tasks.map((t, ti) => {
                  const checked = !!completed[`${day.date}:${ti}`];
                  return (
                    <div key={ti} className={`task-row ${checked ? 'checked' : ''}`} onClick={() => toggleTask(day.date, ti)}>
                      <div className="check-circle">{checked && <Check size={15} strokeWidth={3} />}</div>
                      <div className="task-text" style={{ fontWeight: 700, fontSize: 14 }}>{t}</div>
                    </div>
                  );
                })}

                <div style={{ marginTop: 14 }}>
                  <div className="stat-label" style={{ marginBottom: 6 }}>Daily Study Notes / Missed Takeaways (auto-syncs to Weak Spots!)</div>
                  <textarea
                    rows={3}
                    placeholder="Write 1 sentence on WHY the right answer beat the trap..."
                    value={notes[day.date] || ''}
                    onChange={e => updateNote(day.date, e.target.value)}
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {tab === 'weak' && (
          <div className="leopard-frame">
            <div className="card">
              <h2 style={{ marginBottom: 6 }}>Weak Spots & Missed Question Bank</h2>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 0 }}>
                Every note you type on a daily card automatically shows up here so you can review everything in one spot before Feb 15.
              </p>
              {weakSpotEntries.length === 0 ? (
                <div className="msg">No weak-spot notes saved yet—add a 1-line takeaway on any day inside your Daily Tracker!</div>
              ) : (
                weakSpotEntries.map(d => (
                  <div key={d.date} className="task-row" style={{ flexDirection: 'column', gap: 4, cursor: 'default' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                      <span className="tag">{d.label} • {d.phase}</span>
                    </div>
                    <strong style={{ fontSize: 14 }}>{d.title}</strong>
                    <div style={{ fontSize: 13, color: 'var(--chocolate)', whiteSpace: 'pre-wrap' }}>{notes[d.date]}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === 'scores' && (
          <div className="leopard-frame">
            <div className="card">
              <h2 style={{ marginBottom: 6 }}>CAT Readiness Exam Score Tracker</h2>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 0 }}>Log your 4 Bootcamp CAT scores to watch your confidence climb.</p>
              {CAT_EXAMS.map(ex => {
                const raw = notes[`score_${ex.id}`] || '';
                const pct = Math.min(100, Math.max(0, Number(raw) || 0));
                return (
                  <div key={ex.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--sand)' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                      <div>
                        <span className="tag">{ex.date}</span>
                        <strong>{ex.label}</strong>
                      </div>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="Score %"
                        style={{ width: 110, marginBottom: 0 }}
                        value={raw}
                        onChange={e => updateNote(`score_${ex.id}`, e.target.value)}
                      />
                    </div>
                    <div className="bar-track"><div className="bar-fill" style={{ width: `${pct}%` }} /></div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'guide' && (
          <>
            <div className="card">
              <h3>Quick-Flip High-Yield Flashcards (Tap to flip!)</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginTop: 12 }}>
                {FLASHCARDS.map((fc, i) => (
                  <div
                    key={i}
                    onClick={() => setFlipped(f => ({ ...f, [i]: !f[i] }))}
                    style={{
                      padding: 16,
                      borderRadius: 18,
                      cursor: 'pointer',
                      border: '2px solid var(--gold-light)',
                      background: flipped[i] ? 'var(--pink-soft)' : '#fff',
                      minHeight: 115,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--pink)', textTransform: 'uppercase', marginBottom: 6 }}>
                      {flipped[i] ? 'Answer' : 'Tap to reveal'}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: flipped[i] ? 600 : 800, color: 'var(--espresso)' }}>
                      {flipped[i] ? fc.a : fc.q}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3>1. ADPIE & Prioritization</h3>
              <p style={{ fontSize: 13, color: 'var(--muted)' }}>ABCs + Circulation → Maslow → Acute/Unstable vs. Chronic/Stable → RN keeps <strong>EAT</strong> (Evaluate, Assess, Teach).</p>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Client Needs Category</th><th>Share</th><th>Focus</th></tr></thead>
                  <tbody>
                    <tr><td>Management of Care</td><td>15–21%</td><td>Delegation, prioritization, handoff, consent</td></tr>
                    <tr><td>Pharmacological & Parenteral</td><td>13–19%</td><td>IV infusions, blood products, high-risk meds</td></tr>
                    <tr><td>Physiological Adaptation</td><td>11–17%</td><td>Telemetry, fluid/electrolytes, emergencies</td></tr>
                    <tr><td>Safety & Infection Control</td><td>10–16%</td><td>Isolation, restraints, allergies</td></tr>
                    <tr><td>Reduction of Risk Potential</td><td>9–15%</td><td>Labs, vital trends, diagnostic tests, ECGs</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card">
              <h3>2. Electrolyte Imbalances & ECG Effects</h3>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Electrolyte</th><th>ECG Hallmark</th><th>Memory Trick</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Hypokalemia</strong> (&lt;3.5)</td><td>Flat/inverted T, prominent U wave, ST dep.</td><td>Low K+ = everything slows & flops ("U" need more K+)</td></tr>
                    <tr><td><strong>Hyperkalemia</strong> (&gt;5.0)</td><td>Tall peaked T, widened QRS, sine wave</td><td>High K+ = Tight & Tented (Protect: Ca Gluconate!)</td></tr>
                    <tr><td><strong>Hypocalcemia</strong> (&lt;8.5)</td><td>Prolonged QT interval</td><td>Low Ca2+ = twitchy, tight, prolonged QT (+Chvostek/Trousseau)</td></tr>
                    <tr><td><strong>Hypercalcemia</strong> (&gt;10.5)</td><td>Shortened QT, widened T</td><td>Stones, bones, groans & psychiatric moans (NS + furosemide)</td></tr>
                  </tbody>
                </table>
              </div>
              <p style={{ fontSize: 13, marginTop: 10 }}><strong>Trap:</strong> Furosemide + Digoxin → Low K+ triggers Digoxin toxicity! Hold if apical pulse &lt; 60 bpm.</p>
            </div>

            <div className="card">
              <h3>3. Cardiac Auscultation (APT-M) & Aortic Stenosis</h3>
              <p style={{ fontSize: 13, color: 'var(--muted)' }}><strong>All People Enjoy Time Magazine:</strong> Aortic (2nd ICS RSB) • Pulmonic (2nd ICS LSB) • Erb's Point (3rd ICS LSB) • Tricuspid (4th ICS LSB) • Mitral/Apical (5th ICS MCL).</p>
              <p style={{ fontSize: 13 }}><strong>Aortic Stenosis Triad ("SAD"):</strong> Syncope, Angina, Dyspnea. Harsh systolic murmur at 2nd ICS RSB radiating to carotids. Caution with nitro, ACEi, aggressive diuretics.</p>
            </div>
          </>
        )}

        {tab === 'schedule' && (
          <div className="card">
            <h3>Weekly Time-Blocked Schedule (M–F Work 2–5 PM)</h3>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Time</th><th>Block</th><th>Focus</th></tr></thead>
                <tbody>
                  <tr><td>8:00 – 8:30 AM</td><td>Morning Routine</td><td>Wake up, breakfast, hydrate</td></tr>
                  <tr><td>8:30 – 10:30 AM</td><td>Deep Study (2 hrs)</td><td>Mark K lecture / Bootcamp videos & Qs</td></tr>
                  <tr><td>10:30 – 10:45 AM</td><td>Rest Break (15 min)</td><td>Stretch, snack, away from screens</td></tr>
                  <tr><td>10:45 – 12:15 PM</td><td>Active Practice (1.5 hrs)</td><td>ECGs/ADPIE drills or rationales + NGN cases</td></tr>
                  <tr><td>12:15 – 2:00 PM</td><td>Lunch & Reset</td><td>No studying • commute to work</td></tr>
                  <tr><td>2:00 – 5:00 PM</td><td>Work Shift</td><td>Monday–Friday shift</td></tr>
                  <tr><td>5:00 – 6:00 PM</td><td>Decompress</td><td>Commute home, dinner, reset</td></tr>
                  <tr><td>6:00 – 6:45 PM</td><td>Light Review (Mon–Thu)</td><td>Flashcards, labs, mnemonics (Skip Fri!)</td></tr>
                  <tr><td>Sat 9:00 – 2:00 PM</td><td>Mock / Remediation</td><td>CAT exam / big set + lunch + 1-line takeaways</td></tr>
                  <tr><td>Sunday (All Day)</td><td>Full Rest Day</td><td>Protected rest • optional 20-min look ahead</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
