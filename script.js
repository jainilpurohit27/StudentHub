/* ============================================================
   StudentHub · TechNova Innovations
   Logo loader
   Stores the logo path once and applies it to every brand image.
   ============================================================ */

/* TechNova logo: stored once, applied to every .brand-logo */
const LOGO_SRC="data:image/png;base64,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";
document.querySelectorAll("img[data-logo]").forEach(function(i){i.src=LOGO_SRC});


/* ============================================================
   StudentHub · TechNova Innovations
   Core app
   Splash, role choice, OTP login, profile forms, navigation, student tools.
   ============================================================ */

let role='student', user={}, otpSent=false, trialActive=true, timerInterval=null;
function showSplash(){hideAll();document.getElementById('splash').classList.remove('hidden')}
function showAuth(){hideAll();document.getElementById('auth').classList.remove('hidden')}
function hideAll(){['splash','auth','app'].forEach(x=>document.getElementById(x).classList.add('hidden'))}
function chooseRole(el){document.querySelectorAll('.role').forEach(x=>x.classList.remove('active'));el.classList.add('active');role=el.dataset.role}
function backRole(){document.getElementById('otpStep').classList.add('hidden');document.getElementById('roleStep').classList.remove('hidden')}
function goOtp(){document.getElementById('roleStep').classList.add('hidden');document.getElementById('otpStep').classList.remove('hidden')}
function sendOtp(){let m=document.getElementById('mobile').value.trim(),e=document.getElementById('email').value.trim();if(m.replace(/\D/g,'').length<10||!e.includes('@')||!e.includes('.'))return toast('Enter a valid mobile number and email address');otpSent=true;document.getElementById('otpBox').classList.remove('hidden');toast('Demo OTP sent — use 123456')}
function verifyOtp(){if(!/^\d{6}$/.test(document.getElementById('otp').value))return toast('Enter a valid 6-digit OTP');document.getElementById('otpStep').classList.add('hidden');document.getElementById('profileStep').classList.remove('hidden');buildProfile()}
function field(label,name,type='text',placeholder='',opts=null,wide=false){let s=`<div class="field ${wide?'wide':''}"><label>${label}</label>`;if(opts){s+=`<select id="f_${name}"><option value="">Select ${label.toLowerCase()}</option>${opts.map(o=>`<option>${o}</option>`).join('')}</select>`}else if(type==='textarea'){s+=`<textarea id="f_${name}" placeholder="${placeholder}"></textarea>`}else{s+=`<input id="f_${name}" type="${type}" placeholder="${placeholder}">`}return s+'</div>'}
function buildProfile(){let f='';if(role==='student'){document.getElementById('profileIntro').textContent='Tell us what and how you want to learn.';f=field('Full name','name','text','Your full name')+field('Gender','gender','', '',['Female','Male','Non-binary','Prefer not to say'])+field('Birth date','dob','date')+field('City','city','text','Your city')+field('School name','school','text','School name',null,true)+field('Current standard','standard','','',['1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th','11th','12th']);f+=`<div class="field hidden" id="streamWrap"><label>Stream</label><select id="f_stream"><option value="">Select stream</option><option>Science</option><option>Commerce</option><option>Arts</option></select></div>`;f+=`<div class="field wide"><label>What are you looking for?</label><div class="note">Select the services you want to use. Notes and AI quizzes have a one-month free trial; online lectures require a paid plan.</div><label><input type="checkbox" name="services" value="Notes" checked> Notes</label><label><input type="checkbox" name="services" value="AI Quiz Practice" checked> AI quiz practice</label><label><input type="checkbox" name="services" value="Online Lectures"> Online lectures</label></div>`}
else if(role==='mentor'){document.getElementById('profileIntro').textContent='Share your experience and availability so students can find you.';f=field('Full name','name','text','Your full name')+field('Gender','gender','','',['Female','Male','Non-binary','Prefer not to say'])+field('Birth date','dob','date')+field('City','city','text','Your city')+field('Occupation','occupation','text','e.g. Teacher, Engineer')+field('Subject(s) you teach','subjects','text','e.g. Mathematics, Physics',null,true)+field('Standards you teach','standards','text','e.g. 8th–12th',null,true)+field('Weekly availability','availability','','',['1–3 hours','4–6 hours','7–10 hours','10+ hours'])+field('Preferred lecture time','time','','',['Morning','Afternoon','Evening','Flexible'])+field('Requirements / expectations','requirements','textarea','Tell us about your requirements',null,true)}
else{document.getElementById('profileIntro').textContent='Tell us about your education and career goals.';f=field('Full name','name','text','Your full name')+field('Gender','gender','','',['Female','Male','Non-binary','Prefer not to say'])+field('Birth date','dob','date')+field('City','city','text','Your city')+field('Education level','education','','',['Graduate','Undergraduate','Masters','Diploma','Post Graduation'])+field('University / Institute name','university','text','University name',null,true)+`<div class="field wide"><label>What do you want to achieve?</label><div class="note">Choose the career services you need. An active plan is required before using Fresher services.</div><label><input type="checkbox" name="goals" value="AI Mock Interviews" checked> AI mock interviews</label><label><input type="checkbox" name="goals" value="ATS Resume Practice" checked> ATS resume practice</label><label><input type="checkbox" name="goals" value="Exchange Skills"> Exchange skills</label><label><input type="checkbox" name="goals" value="Improve skills with professionals"> Improve skills with professionals in my stream</label><label><input type="checkbox" name="goals" value="Job"> I want a job</label><label><input type="checkbox" name="goals" value="Internship"> I want an internship</label></div>`}
document.getElementById('profileFields').innerHTML='<div class="formgrid">'+f+'</div>';let std=document.getElementById('f_standard');if(std)std.addEventListener('change',()=>document.getElementById('streamWrap').classList.toggle('hidden',!['11th','12th'].includes(std.value)))}
function finishProfile(){let get=n=>document.getElementById('f_'+n)?.value||'';let required=['name','gender','dob','city'];if(role==='student')required.push('school','standard');if(role==='mentor')required.push('occupation','subjects','standards','availability','time');if(role==='fresher')required.push('education','university');for(let x of required){if(!get(x))return toast('Please complete: '+x)}if(role==='student'&&['11th','12th'].includes(get('standard'))&&!get('stream'))return toast('Please select your stream');user={role,name:get('name'),gender:get('gender'),dob:get('dob'),city:get('city'),mobile:document.getElementById('mobile').value,email:document.getElementById('email').value,school:get('school'),standard:get('standard'),stream:get('stream'),occupation:get('occupation'),subjects:get('subjects'),standards:get('standards'),availability:get('availability'),time:get('time'),requirements:get('requirements'),education:get('education'),university:get('university')};user.services=[...document.querySelectorAll('input[name="services"]:checked')].map(x=>x.value);user.goals=[...document.querySelectorAll('input[name="goals"]:checked')].map(x=>x.value);hideAll();document.getElementById('app').classList.remove('hidden');document.getElementById('welcomeName').textContent='Welcome, '+user.name.split(' ')[0]+'!';document.getElementById('sideName').textContent=user.name;document.getElementById('sideRole').textContent=role[0].toUpperCase()+role.slice(1)+' account';document.getElementById('sideAvatar').textContent=user.name[0].toUpperCase();document.getElementById('planStatus').textContent=role==='student'?'1-month free trial':role==='mentor'?'Verification pending':'Plan required';renderProfile();renderRoleNav();page('overview');toast('Your profile is ready!')}

function renderRoleNav(){
 const configs={
 student:[['overview','⌂','Dashboard'],['study','📚','Study planner'],['learning','📖','Learning hub'],['skills','✦','Skill exchange'],['career','💼','Career resources'],['plans','◇','Plans & billing']],
 mentor:[['overview','⌂','Dashboard'],['mentorStudio','🧑‍🏫','Teaching studio'],['learning','📚','Resource library'],['study','📅','Lecture schedule'],['skills','💬','Student doubts'],['plans','💰','Earnings & plans']],
 fresher:[['overview','⌂','Dashboard'],['fresherResume','📄','ATS resume'],['fresherInterview','🎤','AI mock interviews'],['fresherSkills','🧭','Skill development'],['fresherJobs','💼','Jobs & internships'],['plans','◇','Plans & billing']]
 };
 const items=configs[role]||configs.student;
 document.getElementById('nav').innerHTML=items.map((it,i)=>`<button data-page="${it[0]}" class="${i===0?'active':''}" onclick="page('${it[0]}',this)"><span class="ico">${it[1]}</span><span class="navtxt">${it[2]}</span></button>`).join('');
 document.getElementById('accountNav').innerHTML=`<button data-page="profile" onclick="page('profile',this)"><span class="ico">◉</span><span class="navtxt">My profile</span></button><button onclick="logout()"><span class="ico">↪</span><span class="navtxt">Sign out</span></button>`;
 const overview=document.getElementById('overview');
 const moduleSets={
 student:[['📅','Smart Study Planner','Timetable, notes, focus timer and AI quizzes.','study'],['📚','Learning Hub','Previous papers, shared notes and doubt forum.','learning'],['🤝','Skill Exchange','Find mentors, book sessions and learn skills.','skills'],['💼','Career Resources','Explore career preparation and opportunities.','career']],
 mentor:[['🧑‍🏫','Teaching Studio','Manage your teaching profile and services.','mentorStudio'],['📅','Lecture Schedule','Set availability and manage online classes.','study'],['📚','Resource Library','Upload notes and learning resources.','learning'],['💬','Student Doubts','Support learners and answer questions.','skills']],
 fresher:[['📄','ATS Resume','Create and improve your professional resume.','fresherResume'],['🎤','AI Mock Interviews','Practise interviews for your target role.','fresherInterview'],['🧭','Skill Development','Learn with experienced professionals.','fresherSkills'],['💼','Jobs & Internships','Explore opportunities and track applications.','fresherJobs']]
 };
 const tiles=moduleSets[role]||moduleSets.student;
 const tileHTML=tiles.map(t=>`<button class="tile" onclick="page('${t[3]}')"><div class="tileico">${t[0]}</div><h4>${t[1]}</h4><p>${t[2]}</p></button>`).join('');
 const tileContainer=overview.querySelector('.tiles'); if(tileContainer)tileContainer.innerHTML=tileHTML;
 const titleMap={student:'Your learning journey',mentor:'Your teaching workspace',fresher:'Your career launchpad'};
 const welcome=overview.querySelector('.welcome h2'); if(welcome)welcome.textContent=titleMap[role]+', '+(user.name||'')+'!';
}

function renderProfile(){let pairs=[['Name',user.name],['Role',user.role],['Email',user.email],['Mobile',user.mobile],['Gender',user.gender],['Birth date',user.dob],['City',user.city],['Education',user.standard?(user.standard+' '+(user.stream||'')):user.education||'—'],['School / University',user.school||user.university||'—'],['Interests', (user.services||user.goals||[]).join(', ')||'—']];document.getElementById('profileSummary').innerHTML='<div class="formgrid">'+pairs.map(([a,b])=>`<div class="field"><label>${a}</label><div>${b||'—'}</div></div>`).join('')+'</div>'}
function page(id,btn){document.querySelectorAll('.content').forEach(x=>x.classList.remove('active'));document.getElementById(id)?.classList.add('active');document.querySelectorAll('.nav button').forEach(x=>x.classList.remove('active'));if(btn)btn.classList.add('active');else document.querySelector(`#nav button[data-page="${id}"]`)?.classList.add('active');document.querySelector(`#accountNav button[data-page="${id}"]`)?.classList.add('active');let titles={overview:['Good morning 👋','Here’s your learning journey at a glance.'],study:['Smart Study Planner','Plan, focus and measure your learning.'],learning:['Free Learning Hub','Discover notes, papers and community answers.'],skills:['Skill Exchange','Teach something. Learn something. Grow together.'],career:['Resume & Career','Build confidence and prepare for opportunities.'],plans:['Plans & Billing','Choose a plan that matches your goals.'],profile:['My Profile','Manage your personal and learning details.'],mentorStudio:['Teaching Studio','Manage teaching, resources and learner support.'],fresherResume:['ATS Resume Practice','Create a stronger, recruiter-friendly resume.'],fresherInterview:['AI Mock Interviews','Practise and improve your interview performance.'],fresherSkills:['Skill Development','Build practical skills with professionals.'],fresherJobs:['Jobs & Internships','Find opportunities that match your goals.'],admin:['Admin Control Centre','Manage platform operations and trust.']};let tt=(window.getRoleTitle&&getRoleTitle(role,id))||titles[id]||['StudentHub',''];document.getElementById('pageTitle').textContent=tt[0];document.getElementById('pageSub').textContent=tt[1];window.scrollTo(0,0)}
function requireTrial(label){if(role!=='student')return toast('This feature is available in the student workspace');if(!trialActive)return page('plans');toast(label+' opened — free-trial demo')}
function requireCareer(label){if(role!=='fresher')return toast('This career service is available in the Fresher workspace');page('plans');toast('Choose a paid plan to unlock '+label)}
function requireOnline(){page('plans')}
function buyPlan(name,price){toast(name+' plan selected. Connect a payment gateway to complete checkout.')}
function adminGate(){let code=prompt('Demo admin access only. Enter demo code 2468:');if(code==='2468')page('admin');else toast('Admin access denied. Production requires secure admin authentication.')}
function startTimer(){let secs=1500;toast('Focus session started — 25 minutes');if(timerInterval)clearInterval(timerInterval);timerInterval=setInterval(()=>{secs--;if(secs<=0){clearInterval(timerInterval);toast('Focus session complete. Take a short break!')}},1000)}
function toast(msg){let t=document.getElementById('toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(window.tt);window.tt=setTimeout(()=>t.classList.add('hidden'),3000)}
function logout(){if(timerInterval)clearInterval(timerInterval);user={};showSplash();toast('Signed out')}


/* ============================================================
   StudentHub · TechNova Innovations
   Role workspaces
   Separate dashboards, menus and tools for student, mentor and fresher.
   ============================================================ */

/* ===== StudentHub role pack: every role gets its own dashboard, tools, plans and theme ===== */
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function greet(){const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'}
function first(){return (user.name||'').split(' ')[0]||''}

const ROLE_NAV={
 student:[['overview','⌂','Dashboard'],['study','📚','Study planner'],['learning','📖','Learning hub'],['skills','✦','Skill exchange'],['career','🧭','Career guidance'],['plans','◇','Plans & billing']],
 mentor:[['overview','⌂','Dashboard'],['mentorStudio','🧑‍🏫','Teaching studio'],['mentorSchedule','📅','Lecture schedule'],['mentorResources','📚','Resource library'],['mentorDoubts','💬','Student doubts'],['mentorEarnings','💰','Earnings & verification']],
 fresher:[['overview','⌂','Dashboard'],['fresherResume','📄','ATS resume'],['fresherInterview','🎤','AI mock interviews'],['fresherSkills','🧭','Skill roadmap'],['fresherJobs','💼','Jobs & internships'],['plans','◇','Career plans']]
};
const ROLE_MOBILE={
 student:[['overview','⌂','Home'],['study','📚','Study'],['learning','📖','Learn'],['skills','✦','Skills'],['career','🧭','Career']],
 mentor:[['overview','⌂','Home'],['mentorSchedule','📅','Classes'],['mentorResources','📚','Library'],['mentorDoubts','💬','Doubts'],['mentorEarnings','💰','Earnings']],
 fresher:[['overview','⌂','Home'],['fresherResume','📄','Resume'],['fresherInterview','🎤','Interview'],['fresherJobs','💼','Jobs'],['plans','◇','Plans']]
};
function getRoleTitle(r,id){
 const T={
  student:{overview:[greet()+', '+first()+' 👋','Your study plan, learning resources and goals at a glance.'],career:['Career guidance','Explore streams, entrance exams and scholarships for your standard.'],plans:['Plans & billing','Notes and AI quiz are free for a month; online lectures need a plan.']},
  mentor:{overview:[greet()+', '+first()+' 👋','Your classes, student doubts and earnings today.'],mentorStudio:['Teaching studio','Your public teaching profile and services.'],mentorSchedule:['Lecture schedule','Set weekly availability and plan online classes.'],mentorResources:['Resource library','Upload notes and papers for admin review.'],mentorDoubts:['Student doubts','Answer questions from learners in your subjects.'],mentorEarnings:['Earnings & verification','Track payouts and complete mentor verification.']},
  fresher:{overview:[greet()+', '+first()+' 👋','Your resume, interview practice and applications at a glance.'],fresherResume:['ATS resume checker','Score your resume against a target role.'],fresherInterview:['AI mock interview','Practise role-based questions and review your answers.'],fresherSkills:['Skill roadmap','Build job-ready skills and learn from professionals.'],fresherJobs:['Jobs & internships','Find openings and track every application.'],plans:['Career plans','Unlock full career services for your job search.']}
 };
 return (T[r]||{})[id]||null;
}

/* ---------- demo state (reset for each new sign-in) ---------- */
let S={};
function initState(){
 S={
  days:{Mon:true,Tue:true,Wed:true,Thu:true,Fri:true,Sat:false,Sun:false},
  classes:[{sub:'Mathematics',topic:'Quadratic equations',when:'Today, 6:00 PM',n:18},{sub:'Mathematics',topic:'Trigonometry basics',when:'Tomorrow, 5:30 PM',n:22}],
  resources:[{t:'Algebra revision notes',sub:'Mathematics',type:'Notes',status:'Approved'},{t:'Sample paper 2025',sub:'Mathematics',type:'Question paper',status:'Pending review'}],
  doubts:[{q:'How do I find the roots when the discriminant is negative?',who:'Aarav · 10th',sub:'Mathematics',a:''},{q:'Why does sin²θ + cos²θ always equal 1?',who:'Diya · 10th',sub:'Mathematics',a:''},{q:'Difference between mean and median with an example?',who:'Kabir · 9th',sub:'Mathematics',a:''}],
  jobs:[
   {id:1,t:'Junior Web Developer',c:'BrightApps Pvt Ltd',k:'Job',loc:'Pune · Hybrid',pay:'₹3.6 – 4.8 LPA',st:''},
   {id:2,t:'Data Analyst Intern',c:'InsightWorks',k:'Internship',loc:'Remote',pay:'₹15,000 / month',st:''},
   {id:3,t:'Graduate Trainee – Operations',c:'Nova Logistics',k:'Job',loc:'Mumbai',pay:'₹3.0 – 3.8 LPA',st:''},
   {id:4,t:'Digital Marketing Intern',c:'GrowthLoop',k:'Internship',loc:'Remote',pay:'₹10,000 / month',st:''},
   {id:5,t:'Customer Success Associate',c:'CloudDesk',k:'Job',loc:'Bengaluru · On-site',pay:'₹3.2 – 4.2 LPA',st:''}],
  jobFilter:'All',
  resumeScore:null, interviews:0, iv:null, track:'Tech & IT', steps:{}
 };
}

/* ---------- small UI helpers ---------- */
const stats=a=>'<div class="stats">'+a.map(s=>`<div class="stat"><small>${s[0]}</small><strong>${s[1]}</strong><span>${s[2]}</span></div>`).join('')+'</div>';
const mod=(ico,t,d,btn,fn,cls)=>`<div class="module-card"><div class="tileico">${ico}</div><h3>${t}</h3><p>${d}</p>${btn?`<button class="btn ${cls||'soft'}" onclick="${fn}">${btn}</button>`:''}</div>`;
const head=(t,pill,pc)=>`<div class="section-title"><h3>${t}</h3>${pill?`<span class="pill ${pc||''}">${pill}</span>`:''}</div>`;
const tile=(ico,t,d,pg,bg)=>`<button class="tile" onclick="page('${pg}')"><div class="tileico" ${bg?`style="background:${bg}"`:''}>${ico}</div><h4>${t}</h4><p>${d}</p></button>`;
const row=(l,r)=>`<div class="listrow"><span>${l}</span>${r}</div>`;

/* ---------- DASHBOARDS ---------- */
function renderOverview(){
 const ov=$('overview');
 const wel=(tag,text)=>`<div class="welcome"><div><div class="tagline" style="color:#ffffffcc">${tag}</div><h2 id="welcomeName">${esc(text)}</h2><p id="welcomeSub"></p></div><div class="orb"></div></div>`;
 let h='';
 if(role==='student'){
  const std=user.standard?user.standard+' standard':'your class';
  h=wel('STUDENT WORKSPACE','Your learning journey, '+first()+'!')
   +stats([['Syllabus progress','68%','↑ Keep it going'],['Study sessions','12','This month'],['Next exam','18 days','Unit test · set in planner'],['Saved resources','08','Across subjects']])
   +head('Your study tools','Free for the first month')
   +`<div class="tiles">${tile('📅','Smart Study Planner','Timetable, exam countdown, notes, focus timer and AI quizzes.','study')}${tile('📚','Free Learning Hub','Previous papers, shared notes and a doubt forum.','learning','#e8faf7')}${tile('🤝','Skill Exchange','Find mentors, book sessions and learn new skills.','skills','#f3edff')}${tile('🧭','Career Guidance','Streams, entrance exams and scholarships.','career','#fff4e8')}</div>`
   +`<div class="two-col"><div>${head('Continue learning','')}<div class="card">${row('📘 Mathematics — Algebra practice','<span class="pill green">In progress</span>')}${row('🧪 Science — Chapter revision','<span class="pill">Next up</span>')}${row('📝 AI quiz — Weekly practice','<span class="pill orange">Try now</span>')}</div></div><div>${head('Study tip','')}<div class="card"><strong>Small steps, big progress.</strong><p class="muted small">Try a 25-minute Pomodoro session for ${esc(std)} subjects, then take a short break.</p><button class="btn soft" onclick="page('study')">Start focus timer</button></div></div></div>`;
 }else if(role==='mentor'){
  const open=S.doubts.filter(d=>!d.a).length;
  h=wel('MENTOR WORKSPACE','Your teaching workspace, '+first()+'!')
   +stats([['Verification','Pending','Complete 3 steps'],['Upcoming classes',String(S.classes.length).padStart(2,'0'),'Next 7 days'],['Open doubts',String(open).padStart(2,'0'),'Waiting for you'],['This month','₹12,400','Sample earnings']])
   +head('Mentor tools','Visible to students after verification')
   +`<div class="tiles">${tile('🧑‍🏫','Teaching Studio','Your public profile, subjects and services.','mentorStudio')}${tile('📅','Lecture Schedule','Set availability and plan online classes.','mentorSchedule','#e8faf7')}${tile('📚','Resource Library','Upload notes and papers for review.','mentorResources','#f3edff')}${tile('💬','Student Doubts','Answer questions in '+esc(user.subjects||'your subjects')+'.','mentorDoubts','#fff4e8')}</div>`
   +`<div class="two-col"><div>${head('Today’s classes','')}<div class="card">${S.classes.map(c=>row('🎥 '+esc(c.sub)+' — '+esc(c.topic)+'<br><span class="small muted">'+esc(c.when)+' · '+c.n+' students</span>','<button class="btn soft" onclick="toast(\'Class room opens at the scheduled time (demo)\')">Join</button>')).join('')||'<p class="muted small">No classes scheduled.</p>'}</div></div><div>${head('Get verified','')}<div class="card">${row('✅ Profile completed','<span class="pill green">Done</span>')}${row('🪪 Upload ID & qualification','<span class="pill orange">Pending</span>')}${row('🎓 Schedule a demo class','<span class="pill orange">Pending</span>')}<button class="btn soft" style="margin-top:10px" onclick="page('mentorEarnings')">Continue verification</button></div></div></div>`;
 }else{
  h=wel('FRESHER WORKSPACE','Your career launchpad, '+first()+'!')
   +stats([['Resume ATS score',S.resumeScore==null?'—':S.resumeScore+'%',S.resumeScore==null?'Check your resume':'Latest check'],['Mock interviews',String(S.interviews).padStart(2,'0'),'Completed'],['Applications',String(S.jobs.filter(j=>j.st==='Applied').length).padStart(2,'0'),'Tracked'],['Saved openings',String(S.jobs.filter(j=>j.st==='Saved').length).padStart(2,'0'),'Shortlisted']])
   +head('Career tools','Paid services · demo preview')
   +`<div class="tiles">${tile('📄','ATS Resume','Score your resume for a target role.','fresherResume')}${tile('🎤','AI Mock Interviews','Practise role-based questions.','fresherInterview','#e8faf7')}${tile('🧭','Skill Roadmap','Job-ready skills and professionals.','fresherSkills','#f3edff')}${tile('💼','Jobs & Internships','Browse openings and track applications.','fresherJobs','#fff4e8')}</div>`
   +`<div class="two-col"><div>${head('Your next steps','')}<div class="card">${row('📄 Check your resume against a role',`<button class="btn soft" onclick="page('fresherResume')">Start</button>`)}${row('🎤 Complete one mock interview',`<button class="btn soft" onclick="page('fresherInterview')">Start</button>`)}${row('💼 Apply to 3 openings',`<button class="btn soft" onclick="page('fresherJobs')">Browse</button>`)}</div></div><div><div class="section-title"><h3>Career tip</h3></div><div class="card"><strong>Quantify your impact.</strong><p class="muted small">Recruiters scan for numbers. “Built a quiz app used by 200 students” beats “Worked on an app”.</p><button class="btn soft" onclick="page('fresherResume')">Improve my resume</button></div></div></div>`;
 }
 ov.innerHTML=h;
 const subs={student:'Make today count — one focused session at a time.',mentor:'Great teachers change a learner’s whole year.',fresher:'Your first job is one great application away.'};
 $('welcomeSub').textContent=subs[role];
}

/* ---------- STUDENT: career guidance + plans ---------- */
function renderStudentCareer(){
 const std=user.standard||'', senior=['11th','12th'].includes(std), mid=['9th','10th'].includes(std);
 const intro=senior?'You are in '+std+' — time to line up entrance exams and applications.':mid?'You are in '+std+' — choosing the right stream is your big decision.':'Explore interests early; you have plenty of time to choose.';
 $('career').innerHTML=head('Career guidance','For students','green')+`<div class="note">${esc(intro)}</div>`
  +'<div class="module-grid">'
  +mod('🧭','Stream & subject guide','Compare Science, Commerce and Arts: subjects, careers and who each suits.','Explore streams',"toast('Stream guide demo opened')")
  +mod('🏆','Entrance exam calendar','JEE, NEET, CUET, NDA, Olympiads — dates and preparation checklists.','View calendar',"toast('Exam calendar demo opened')")
  +mod('🎓','Scholarships','Merit and need-based scholarships matched to your standard.','Find scholarships',"toast('Scholarship finder demo opened')")
  +mod('🤝','Talk to a mentor','Book a career conversation with a verified mentor.','Find a mentor',"page('skills')")
  +'</div>'
  +`<div class="note">Résumé building, mock interviews and job search are available in the <strong>Fresher</strong> workspace for graduates.</div>`;
}
function planGrid(items){
 const P=[['1 Month','₹199','/mo','A flexible start',0],['3 Months','₹499','','Build a steady routine',1],['6 Months','₹899','','Long-term progress',0],['1 Year','₹1,599','','Best for long journeys',0]];
 return '<div class="plan-grid">'+P.map((p,i)=>`<div class="plan ${p[4]?'featured':''}">${p[4]?'<span class="pill">POPULAR</span>':''}<h3 ${p[4]?'style="margin-top:10px"':''}>${p[0]}</h3><div class="price">${p[1]}<small class="muted">${p[2]}</small></div><p class="small muted">${p[3]}</p><ul>${items.map(x=>`<li>${x}</li>`).join('')}<li>${i>1?'Priority support':'Standard support'}</li></ul><button class="btn ${p[4]?'primary':'outline'} full" onclick="buyPlan('${p[0]}','${p[1]}')">Choose plan</button></div>`).join('')+'</div>';
}
function renderPlans(){
 const pay='<div class="note">Payments are not connected in this prototype. In production, integrate a payment gateway, verify webhooks on the server, and activate subscriptions only after confirmed payment.</div>';
 if(role==='fresher'){
  $('plans').innerHTML=head('Career plans','Demo prices')+'<div class="note">ATS resume review, AI mock interviews, skill coaching and job tools require an active career plan.</div>'+planGrid(['Unlimited ATS resume checks','AI mock interviews + feedback','Professional skill coaching','Job & internship alerts'])+pay;
 }else{
  $('plans').innerHTML=head('Student plans','Demo prices')+'<div class="note">Notes and AI quiz practice include a one-month free trial. Online lectures with mentors require an active paid plan.</div>'+planGrid(['Online lectures with mentors','Notes & AI quiz after trial','Subject doubt priority','Progress reports'])+pay;
 }
}

/* ---------- MENTOR ---------- */
function renderMentorStudio(){
 $('mentorStudio').innerHTML=head('Teaching studio','Mentor workspace','green')
 +`<div class="card" style="margin-bottom:16px"><h3>${esc(user.name)}</h3><p class="muted small">${esc(user.occupation||'Mentor')} · ${esc(user.city||'')}</p>
  <div class="formgrid"><div class="field"><label>Subjects</label><div>${esc(user.subjects||'—')}</div></div><div class="field"><label>Standards</label><div>${esc(user.standards||'—')}</div></div><div class="field"><label>Availability</label><div>${esc(user.availability||'—')} · ${esc(user.time||'')}</div></div><div class="field"><label>Profile status</label><div><span class="pill orange">Verification pending</span></div></div></div>
  ${user.requirements?`<p class="small muted">${esc(user.requirements)}</p>`:''}</div>`
 +'<div class="module-grid">'
 +mod('🎓','Teaching profile','Edit subjects, qualifications and teaching preferences.','Edit profile',"page('profile')")
 +mod('📅','Lecture schedule','Open your weekly availability and classes.','Manage schedule',"page('mentorSchedule')")
 +mod('⭐','Reviews','Learner feedback appears here once classes are completed.','View reviews',"toast('No reviews yet — they appear after your first class')")
 +'</div>';
}
function renderMentorSchedule(){
 const d=Object.keys(S.days);
 $('mentorSchedule').innerHTML=head('Lecture schedule','Mentor','green')
 +`<div class="card" style="margin-bottom:16px"><h3>Weekly availability</h3><p class="muted small">Tap the days you can teach (${esc(user.time||'your preferred time')}).</p><div style="display:flex;gap:8px;flex-wrap:wrap">${d.map(x=>`<button class="btn ${S.days[x]?'primary':'outline'}" style="padding:10px 16px" onclick="toggleDay('${x}')">${x}</button>`).join('')}</div></div>`
 +`<div class="two-col"><div class="card"><h3>Upcoming classes</h3>${S.classes.map(c=>row('🎥 '+esc(c.sub)+' — '+esc(c.topic)+'<br><span class="small muted">'+esc(c.when)+'</span>','<span class="pill">'+c.n+' enrolled</span>')).join('')||'<p class="muted small">No classes yet.</p>'}</div>
  <div class="card"><h3>Schedule a class</h3><div class="field"><label>Subject</label><input id="cl_sub" placeholder="e.g. Physics" value="${esc((user.subjects||'').split(',')[0])}"></div><div class="field"><label>Topic</label><input id="cl_topic" placeholder="e.g. Newton’s laws"></div><div class="field"><label>Date & time</label><input id="cl_when" type="datetime-local"></div><button class="btn primary" onclick="addClass()">Add class</button></div></div>`
 +'<div class="note">Online classes are visible to students only after admin verification and require students to hold an active plan.</div>';
}
function toggleDay(x){S.days[x]=!S.days[x];renderMentorSchedule()}
function addClass(){const sub=$('cl_sub').value.trim(),topic=$('cl_topic').value.trim(),w=$('cl_when').value;if(!sub||!topic||!w)return toast('Enter subject, topic and date & time');S.classes.push({sub,topic,when:new Date(w).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}),n:0});renderMentorSchedule();renderOverview();toast('Class added to your schedule')}

function renderMentorResources(){
 const pc=s=>s==='Approved'?'green':'orange';
 $('mentorResources').innerHTML=head('Resource library','Admin-moderated','green')
 +`<div class="two-col"><div class="card"><h3>Upload a resource</h3><div class="field"><label>Title</label><input id="rs_t" placeholder="e.g. Trigonometry formula sheet"></div><div class="field"><label>Subject</label><input id="rs_s" placeholder="e.g. Mathematics" value="${esc((user.subjects||'').split(',')[0])}"></div><div class="field"><label>Type</label><select id="rs_k"><option>Notes</option><option>Question paper</option><option>Worksheet</option><option>Video link</option></select></div><button class="btn primary" onclick="addResource()">Submit for review</button></div>
 <div class="card"><h3>Your uploads</h3><table class="table"><thead><tr><th>Title</th><th>Type</th><th>Status</th></tr></thead><tbody>${S.resources.map(r=>`<tr><td>${esc(r.t)}<br><span class="small muted">${esc(r.sub)}</span></td><td>${esc(r.type)}</td><td><span class="pill ${pc(r.status)}">${r.status}</span></td></tr>`).join('')}</tbody></table></div></div>`
 +'<div class="note">All uploads are reviewed by an admin before students can see them.</div>';
}
function addResource(){const t=$('rs_t').value.trim(),s=$('rs_s').value.trim();if(!t||!s)return toast('Enter a title and subject');S.resources.unshift({t,sub:s,type:$('rs_k').value,status:'Pending review'});renderMentorResources();toast('Submitted — awaiting admin review')}

function renderMentorDoubts(){
 const open=S.doubts.filter(d=>!d.a).length;
 $('mentorDoubts').innerHTML=head('Student doubts',open+' open','orange')
 +S.doubts.map((d,i)=>`<div class="card" style="margin-bottom:12px"><div class="small muted">${esc(d.who)} · ${esc(d.sub)}</div><strong>${esc(d.q)}</strong>${d.a?`<div class="note" style="margin-top:10px"><strong>Your answer:</strong> ${esc(d.a)}</div>`:`<div class="field"><textarea id="da_${i}" placeholder="Type a clear, step-by-step answer…"></textarea></div><button class="btn primary" onclick="answerDoubt(${i})">Send answer</button>`}</div>`).join('');
}
function answerDoubt(i){const v=$('da_'+i).value.trim();if(v.length<10)return toast('Write a more detailed answer (at least 10 characters)');S.doubts[i].a=v;renderMentorDoubts();renderOverview();toast('Answer sent to the student')}

function renderMentorEarnings(){
 $('mentorEarnings').innerHTML=head('Earnings & verification','Mentor','green')
 +stats([['This month','₹12,400','14 sessions'],['Pending payout','₹4,800','Next payout on the 7th'],['Rating','4.8 ★','Sample data'],['Commission','15%','Platform fee (demo)']])
 +`<div class="two-col"><div class="card"><h3>Verification checklist</h3>${row('✅ Profile completed','<span class="pill green">Done</span>')}${row('🪪 ID & qualification proof','<button class="btn soft" onclick="toast(\'Document upload demo opened\')">Upload</button>')}${row('🎓 Demo class','<button class="btn soft" onclick="page(\'mentorSchedule\')">Schedule</button>')}${row('🏦 Bank details for payouts','<button class="btn soft" onclick="toast(\'Bank details form demo opened\')">Add</button>')}</div>
 <div class="card"><h3>Recent payouts</h3><table class="table"><thead><tr><th>Date</th><th>Sessions</th><th>Amount</th></tr></thead><tbody><tr><td>7 Nov</td><td>11</td><td>₹9,350</td></tr><tr><td>7 Oct</td><td>9</td><td>₹7,650</td></tr></tbody></table></div></div>`
 +'<div class="note">Sample figures shown for the prototype. Real earnings appear after verification and your first paid session. Mentors do not need a student plan.</div>';
}

/* ---------- FRESHER ---------- */
const KEYS={
 'Software / IT':['javascript','python','sql','git','api','react','html','css','project','testing'],
 'Data Analyst':['sql','excel','python','dashboard','tableau','power bi','statistics','analysis','visualization','report'],
 'Marketing':['seo','content','social media','campaign','analytics','brand','email','copywriting','engagement','growth'],
 'Business / HR':['communication','operations','recruitment','excel','stakeholder','reporting','coordination','process','customer','leadership']
};
function renderResume(){
 $('fresherResume').innerHTML=head('ATS resume checker','Demo preview','orange')
 +`<div class="two-col"><div class="card"><div class="field"><label>Target role</label><select id="rs_role">${Object.keys(KEYS).map(k=>`<option>${k}</option>`).join('')}</select></div><div class="field"><label>Paste your resume text</label><textarea id="rs_text" style="min-height:220px" placeholder="Paste your resume here — contact details, education, skills, projects, experience…"></textarea></div><button class="btn primary" onclick="checkResume()">Check ATS score</button> <button class="btn soft" onclick="sampleResume()">Use sample</button></div><div class="card" id="rs_out"><h3>Your result</h3><p class="muted small">Paste your resume and press <strong>Check ATS score</strong>. We look at contact details, key sections, role keywords, length and measurable results.</p></div></div>`
 +'<div class="note">This is a rule-based preview. The paid plan adds line-by-line rewrite suggestions, downloadable templates and unlimited checks.</div>';
}
function sampleResume(){$('rs_text').value='Priya Sharma | priya@example.com | +91 98765 43210 | Pune\n\nEducation\nB.Sc. Computer Science, Pune University, 2026\n\nSkills\nPython, SQL, JavaScript, HTML, CSS, Git\n\nProjects\nStudent quiz app (JavaScript, API) — used by 200 students, improved test scores by 12%.\nSales dashboard in Excel and SQL — automated weekly report, saved 5 hours per week.\n\nExperience\nIntern, InsightWorks — analysed 10,000 records, built 3 dashboards and presented findings to the team.'}
function checkResume(){
 const txt=$('rs_text').value.trim(), role=$('rs_role').value, low=txt.toLowerCase();
 if(txt.split(/\s+/).length<25)return toast('Paste more of your resume (at least 25 words)');
 const checks=[
  ['Email address',/[\w.+-]+@[\w-]+\.\w+/.test(txt),10],['Phone number',/\+?\d[\d\s-]{8,}/.test(txt),10],
  ['Education section',/education|b\.?tech|b\.?sc|b\.?com|bachelor|degree|diploma|master/i.test(txt),15],
  ['Skills section',/skills?/i.test(txt),15],['Projects or experience',/project|experience|intern/i.test(txt),15],
  ['Measurable results (numbers / %)',/\d+\s?%|\b\d{2,}\b/.test(txt.replace(/\+?\d[\d\s-]{8,}/g,'')),10],
  ['Good length (100–700 words)',txt.split(/\s+/).length>=100&&txt.split(/\s+/).length<=700,5]
 ];
 const kw=KEYS[role], hit=kw.filter(k=>low.includes(k)), miss=kw.filter(k=>!low.includes(k));
 const kwScore=Math.round(20*hit.length/kw.length);
 let score=checks.reduce((a,c)=>a+(c[1]?c[2]:0),0)+kwScore; score=Math.min(100,score);
 S.resumeScore=score;
 const tone=score>=75?'green':score>=50?'orange':'';
 $('rs_out').innerHTML=`<h3>ATS score for ${esc(role)}</h3><div style="font-size:44px;font-weight:800">${score}%</div><span class="pill ${tone}">${score>=75?'Strong':score>=50?'Needs work':'Needs a rewrite'}</span>`
  +'<div style="margin-top:12px">'+checks.map(c=>row((c[1]?'✅ ':'⚠️ ')+c[0],'')).join('')+'</div>'
  +`<p class="small"><strong>Keywords found:</strong> ${hit.map(esc).join(', ')||'none'}</p><p class="small"><strong>Consider adding:</strong> ${miss.slice(0,5).map(esc).join(', ')||'nothing — great coverage'}</p>`;
 renderOverview();
}
const QBANK={
 'Software / IT':['Tell me about a project you built and your role in it.','What is the difference between a list and a dictionary (or array and object)?','How would you debug a page that loads slowly?','Explain what an API is to a non-technical person.','Describe a time you learned a new technology quickly.'],
 'Data Analyst':['Walk me through an analysis you did from raw data to insight.','How do you handle missing or inconsistent data?','What is the difference between mean and median, and when does it matter?','Explain a SQL JOIN with an example.','How would you present findings to a non-technical manager?'],
 'Marketing':['How would you promote a new student app with a small budget?','Which metrics show a campaign is working?','Describe a piece of content you created and its result.','How do you research a target audience?','Tell me about a time a campaign did not work. What did you change?'],
 'Business / HR':['Tell me about yourself in one minute.','Describe a time you resolved a conflict in a team.','How do you prioritise when everything is urgent?','Why do you want to work in this field?','Where do you see yourself in three years?']
};
function renderInterview(){
 const iv=S.iv, el=$('fresherInterview');
 let body;
 if(!iv){
  body=`<div class="card"><div class="field"><label>Interview track</label><select id="iv_role">${Object.keys(QBANK).map(k=>`<option>${k}</option>`).join('')}</select></div><p class="muted small">5 questions · answer in 3–5 sentences each · feedback at the end.</p><button class="btn primary" onclick="startInterview()">Start interview</button></div>`;
 }else if(iv.i<iv.q.length){
  body=`<div class="card"><span class="pill">Question ${iv.i+1} of ${iv.q.length} · ${esc(iv.role)}</span><h3 style="margin:12px 0">${esc(iv.q[iv.i])}</h3><div class="field"><textarea id="iv_a" style="min-height:140px" placeholder="Type your answer. Tip: situation → action → result."></textarea></div><button class="btn primary" onclick="nextQuestion()">${iv.i===iv.q.length-1?'Finish & get feedback':'Next question'}</button></div>`;
 }else{
  const words=iv.a.map(a=>a.trim().split(/\s+/).filter(Boolean).length), avg=Math.round(words.reduce((x,y)=>x+y,0)/words.length);
  const star=iv.a.filter(a=>/(result|improved|increased|reduced|learned|achieved|%|\d+)/i.test(a)).length;
  body=`<div class="card"><h3>Interview feedback</h3>${stats([['Answers',iv.a.length,'Completed'],['Avg. length',avg+' words',avg<30?'Add more detail':avg>150?'Be more concise':'Good length'],['With results',star+'/'+iv.a.length,'Mention outcomes']])}<p class="small muted">Demo feedback based on answer length and outcome words. The paid plan adds AI scoring of content and communication.</p><button class="btn primary" onclick="S.iv=null;renderInterview()">Practise again</button></div>`;
 }
 el.innerHTML=head('AI mock interview','Demo preview','orange')+body;
}
function startInterview(){const role=$('iv_role').value;S.iv={role,q:QBANK[role],i:0,a:[]};renderInterview()}
function nextQuestion(){const v=$('iv_a').value.trim();if(v.length<15)return toast('Write a fuller answer (at least 15 characters)');S.iv.a.push(v);S.iv.i++;if(S.iv.i>=S.iv.q.length)S.interviews++;renderInterview();renderOverview()}

const ROADMAPS={
 'Tech & IT':['Learn Python or JavaScript fundamentals','Build 3 small projects and publish on GitHub','Practise SQL and basic data structures','Contribute to an open-source or team project'],
 'Business & Management':['Master Excel and basic reporting','Learn business communication and email writing','Complete a case study or internship project','Learn a CRM or project tool'],
 'Design & Creative':['Learn Figma or a design tool','Build a 3-project portfolio','Study UX basics and user research','Get feedback from two professionals'],
 'Commerce & Finance':['Learn Tally / accounting basics','Master Excel formulas and pivot tables','Understand GST and financial statements','Do a mock audit or budgeting project']
};
function renderFresherSkills(){
 const steps=ROADMAPS[S.track], done=steps.filter((_,i)=>S.steps[S.track+i]).length;
 $('fresherSkills').innerHTML=head('Skill roadmap','Paid coaching','orange')
 +`<div class="two-col"><div class="card"><div class="field"><label>Career track</label><select onchange="S.track=this.value;renderFresherSkills()">${Object.keys(ROADMAPS).map(k=>`<option ${k===S.track?'selected':''}>${k}</option>`).join('')}</select></div><p class="small muted">${done} of ${steps.length} steps done</p>${steps.map((s,i)=>`<label class="listrow" style="cursor:pointer"><span><input type="checkbox" ${S.steps[S.track+i]?'checked':''} onchange="S.steps['${S.track}'+${i}]=this.checked;renderFresherSkills()"> ${esc(s)}</span></label>`).join('')}</div>
 <div class="card"><h3>Learn from professionals</h3>${[['Meera K.','Senior Developer','Tech & IT'],['Rahul S.','Product Manager','Business & Management'],['Ananya D.','UX Designer','Design & Creative']].map(p=>row('<strong>'+p[0]+'</strong><br><span class="small muted">'+p[1]+' · '+p[2]+'</span>',`<button class="btn soft" onclick="requireCareer('Professional coaching')">Request</button>`)).join('')}</div></div>`;
}
function renderJobs(){
 const f=S.jobFilter, list=S.jobs.filter(j=>f==='All'||j.k===f||(f==='Tracked'&&j.st));
 $('fresherJobs').innerHTML=head('Jobs & internships','Sample listings','orange')
 +`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">${['All','Job','Internship','Tracked'].map(x=>`<button class="btn ${f===x?'primary':'outline'}" style="padding:9px 16px" onclick="S.jobFilter='${x}';renderJobs()">${x}</button>`).join('')}</div>`
 +list.map(j=>`<div class="card" style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><div><strong>${esc(j.t)}</strong> <span class="pill ${j.k==='Job'?'':'green'}">${j.k}</span><br><span class="small muted">${esc(j.c)} · ${esc(j.loc)} · ${esc(j.pay)}</span></div><div>${j.st==='Applied'?'<span class="pill green">Applied ✓</span>':`<button class="btn soft" onclick="jobAct(${j.id},'Saved')">${j.st==='Saved'?'Saved ✓':'Save'}</button> <button class="btn primary" onclick="jobAct(${j.id},'Applied')">Apply</button>`}</div></div></div>`).join('')||'<div class="note">No listings here yet.</div>'
 +'<div class="note">Listings are samples. In production, employers are verified by an admin before posting.</div>';
}
function jobAct(id,st){const j=S.jobs.find(x=>x.id===id);j.st=st;renderJobs();renderOverview();toast(st==='Applied'?'Application tracked (demo)':'Saved to your shortlist')}

/* ---------- profile summary per role ---------- */
function renderProfile(){
 const P={
  student:[['Name',user.name],['Role','Student'],['Email',user.email],['Mobile',user.mobile],['Gender',user.gender],['Birth date',user.dob],['City',user.city],['School',user.school],['Standard',user.standard?(user.standard+(user.stream?' · '+user.stream:'')):''],['Learning interests',(user.services||[]).join(', ')]],
  mentor:[['Name',user.name],['Role','Mentor'],['Email',user.email],['Mobile',user.mobile],['Gender',user.gender],['Birth date',user.dob],['City',user.city],['Occupation',user.occupation],['Subjects',user.subjects],['Standards taught',user.standards],['Availability',[user.availability,user.time].filter(Boolean).join(' · ')],['About',user.requirements]],
  fresher:[['Name',user.name],['Role','Fresher'],['Email',user.email],['Mobile',user.mobile],['Gender',user.gender],['Birth date',user.dob],['City',user.city],['Education',user.education],['University / institute',user.university],['Career goals',(user.goals||[]).join(', ')]]
 }[role]||[];
 $('profileSummary').innerHTML='<div class="formgrid">'+P.map(([a,b])=>`<div class="field"><label>${a}</label><div>${esc(b)||'—'}</div></div>`).join('')+'</div>';
}

/* ---------- main renderer (called from finishProfile) ---------- */
function renderRoleNav(){
 initState();
 document.body.classList.remove('role-student','role-mentor','role-fresher');document.body.classList.add('role-'+role);
 const items=ROLE_NAV[role];
 $('nav').innerHTML=items.map((it,i)=>`<button data-page="${it[0]}" class="${i===0?'active':''}" onclick="page('${it[0]}',this)"><span class="ico">${it[1]}</span><span class="navtxt">${it[2]}</span></button>`).join('');
 $('accountNav').innerHTML=`<button data-page="profile" onclick="page('profile',this)"><span class="ico">◉</span><span class="navtxt">My profile</span></button><button onclick="logout()"><span class="ico">↪</span><span class="navtxt">Sign out</span></button>`;
 document.querySelector('.mobilebar').innerHTML=ROLE_MOBILE[role].map(m=>`<button onclick="page('${m[0]}')"><span>${m[1]}</span>${m[2]}</button>`).join('');
 const sec={student:()=>{renderStudentCareer();renderPlans()},mentor:()=>{renderMentorStudio();renderMentorSchedule();renderMentorResources();renderMentorDoubts();renderMentorEarnings()},fresher:()=>{renderResume();renderInterview();renderFresherSkills();renderJobs();renderPlans()}};
 sec[role]();renderOverview();
}


/* ============================================================
   StudentHub · TechNova Innovations
   Admin console
   Admin login and user, mentor, content, payment, plan and report management.
   ============================================================ */

/* ===== StudentHub admin pack: one admin login, full platform management ===== */
const ADMIN_EMAIL='admin@technova.in', ADMIN_PASS='Admin@123';
let adminTries=0, A=null;
const PRICES={'1 Month':199,'3 Months':499,'6 Months':899,'1 Year':1599};
const ANN=[];                                   /* announcements survive sign-out within the session */
const inr=n=>'₹'+Number(n).toLocaleString('en-IN');

function adminInit(){
 A={
  uf:'All', q:'',
  users:[
   {id:1,name:'Aarav Mehta',role:'student',city:'Pune',st:'Active'},{id:2,name:'Diya Rao',role:'student',city:'Hyderabad',st:'Active'},
   {id:3,name:'Kabir Singh',role:'student',city:'Delhi',st:'Active'},{id:4,name:'Meera Nair',role:'mentor',city:'Kochi',st:'Active'},
   {id:5,name:'Rohan Patil',role:'mentor',city:'Pune',st:'Active'},{id:6,name:'Sana Khan',role:'mentor',city:'Mumbai',st:'Active'},
   {id:7,name:'Priya Sharma',role:'fresher',city:'Pune',st:'Active'},{id:8,name:'Arjun Das',role:'fresher',city:'Kolkata',st:'Active'},
   {id:9,name:'Neha Verma',role:'student',city:'Jaipur',st:'Blocked'},{id:10,name:'Imran Ali',role:'fresher',city:'Bengaluru',st:'Active'}],
  mentors:[
   {id:4,name:'Meera Nair',subj:'Mathematics, Physics',docs:'Submitted',v:'Verified'},
   {id:5,name:'Rohan Patil',subj:'Chemistry',docs:'Submitted',v:'Pending'},
   {id:6,name:'Sana Khan',subj:'English, History',docs:'Missing ID proof',v:'Pending'}],
  uploads:[{id:1,t:'Biology notes — Cell division',by:'Meera Nair',type:'Notes'},{id:2,t:'Mathematics paper 2025',by:'Rohan Patil',type:'Question paper'},{id:3,t:'Chemistry formula sheet',by:'Rohan Patil',type:'Notes'}],
  reports:[{id:1,t:'“Buy answers here” — spam link in Maths forum',by:'Reported by 3 users'},{id:2,t:'Rude reply in Physics doubt thread',by:'Reported by 1 user'}],
  pays:[
   {id:'PAY-1042',u:'Aarav Mehta',plan:'3 Months',amt:499,d:'28 Nov',st:'Paid'},{id:'PAY-1041',u:'Priya Sharma',plan:'1 Year',amt:1599,d:'26 Nov',st:'Paid'},
   {id:'PAY-1040',u:'Diya Rao',plan:'1 Month',amt:199,d:'24 Nov',st:'Paid'},{id:'PAY-1039',u:'Arjun Das',plan:'6 Months',amt:899,d:'20 Nov',st:'Paid'},
   {id:'PAY-1038',u:'Kabir Singh',plan:'1 Month',amt:199,d:'18 Nov',st:'Failed'},{id:'PAY-1037',u:'Imran Ali',plan:'3 Months',amt:499,d:'15 Nov',st:'Paid'}],
  coupons:[{code:'WELCOME20',off:20,on:true},{code:'EXAM50',off:50,on:false}],
  log:['Admin signed in']
 };
}
function logA(t){A.log.unshift(new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+' · '+t);A.log=A.log.slice(0,8)}
const rc=r=>({student:'',mentor:'green',fresher:'orange'}[r]||'');

/* ---------- login screen ---------- */
function showAdminLogin(){hideAll();$('adminLogin').classList.remove('hidden');$('adm_pass').value='';$('adm_email').focus()}
function adminSignIn(){
 if(adminTries>=5)return toast('Too many attempts — please wait and refresh the page');
 const e=$('adm_email').value.trim().toLowerCase(), p=$('adm_pass').value;
 if(e!==ADMIN_EMAIL||p!==ADMIN_PASS){adminTries++;return toast('Invalid admin credentials ('+(5-adminTries)+' attempts left)')}
 adminTries=0;role='admin';user={role:'admin',name:'Platform Admin',email:ADMIN_EMAIL,mobile:'—'};adminInit();
 hideAll();$('app').classList.remove('hidden');
 $('sideName').textContent='Platform Admin';$('sideRole').textContent='Administrator';$('sideAvatar').textContent='A';$('planStatus').textContent='Admin access';
 renderRoleNav();page('overview');toast('Welcome back, admin');
}

/* ---------- wrappers: add the admin role to the existing renderers ---------- */
const _hideAll=hideAll;
hideAll=function(){_hideAll();const a=$('adminLogin');if(a)a.classList.add('hidden')};
const _rn=renderRoleNav;
renderRoleNav=function(){
 document.body.classList.toggle('role-admin',role==='admin');
 if(role!=='admin')return _rn();
 document.body.classList.remove('role-student','role-mentor','role-fresher');
 const nav=[['overview','⌂','Dashboard'],['adminUsers','👥','Users'],['adminMentors','🎓','Mentor verification'],['adminContent','🛡️','Content moderation'],['adminPayments','💳','Payments'],['adminPlans','⚙️','Plans & announcements'],['adminReports','📊','Reports']];
 $('nav').innerHTML=nav.map((it,i)=>`<button data-page="${it[0]}" class="${i===0?'active':''}" onclick="page('${it[0]}',this)"><span class="ico">${it[1]}</span><span class="navtxt">${it[2]}</span></button>`).join('');
 $('accountNav').innerHTML=`<button onclick="logout()"><span class="ico">↪</span><span class="navtxt">Sign out</span></button>`;
 document.querySelector('.mobilebar').innerHTML=[['overview','⌂','Home'],['adminUsers','👥','Users'],['adminMentors','🎓','Mentors'],['adminContent','🛡️','Review'],['adminPayments','💳','Payments']].map(m=>`<button onclick="page('${m[0]}')"><span>${m[1]}</span>${m[2]}</button>`).join('');
 ['adminUsers','adminMentors','adminContent','adminPayments','adminPlans','adminReports'].forEach(id=>{if(!$(id)){const s=document.createElement('section');s.id=id;s.className='content';document.querySelector('main.main').appendChild(s)}});
 adminRender();
};
const _ro=renderOverview;
renderOverview=function(){
 if(role==='admin')return adminOverview();
 _ro();
 const mine=ANN.filter(a=>a.aud==='Everyone'||a.aud.toLowerCase().startsWith(role));
 if(mine.length){const n=document.createElement('div');n.className='note';n.innerHTML='📢 <strong>Announcement:</strong> '+esc(mine[0].t);const ov=$('overview');ov.insertBefore(n,ov.children[1]||null)}
};
const _rp=renderProfile;
renderProfile=function(){if(role==='admin'){$('profileSummary').innerHTML='<div class="formgrid"><div class="field"><label>Name</label><div>Platform Admin</div></div><div class="field"><label>Email</label><div>'+ADMIN_EMAIL+'</div></div></div>';return}_rp()};
const _grt=getRoleTitle;
getRoleTitle=function(r,id){
 if(r!=='admin')return _grt(r,id);
 return {overview:['Admin control centre','Everything on StudentHub, in one place.'],adminUsers:['User management','Search, filter, block or remove any account.'],adminMentors:['Mentor verification','Approve mentors before students can see them.'],adminContent:['Content moderation','Review uploads and reported posts.'],adminPayments:['Payments & subscriptions','Track revenue and handle refunds.'],adminPlans:['Plans, coupons & announcements','Set prices, create coupons and message users.'],adminReports:['Reports & analytics','Platform growth and revenue at a glance.']}[id]||null;
};
/* plan prices now come from the admin's settings */
planGrid=function(items){
 const P=[['1 Month','/mo','A flexible start',0],['3 Months','','Build a steady routine',1],['6 Months','','Long-term progress',0],['1 Year','','Best for long journeys',0]];
 return '<div class="plan-grid">'+P.map((p,i)=>{const pr=inr(PRICES[p[0]]);return `<div class="plan ${p[3]?'featured':''}">${p[3]?'<span class="pill">POPULAR</span>':''}<h3 ${p[3]?'style="margin-top:10px"':''}>${p[0]}</h3><div class="price">${pr}<small class="muted">${p[1]}</small></div><p class="small muted">${p[2]}</p><ul>${items.map(x=>`<li>${x}</li>`).join('')}<li>${i>1?'Priority support':'Standard support'}</li></ul><button class="btn ${p[3]?'primary':'outline'} full" onclick="buyPlan('${p[0]}','${pr}')">Choose plan</button></div>`}).join('')+'</div>';
};

/* ---------- admin pages ---------- */
function adminRender(){adminOverview();adminUsers();adminMentors();adminContent();adminPayments();adminPlans();adminReports()}
function adminOverview(){
 const paid=A.pays.filter(p=>p.st==='Paid'), rev=paid.reduce((a,p)=>a+p.amt,0);
 const pendM=A.mentors.filter(m=>m.v==='Pending').length, pendC=A.uploads.length+A.reports.length;
 const by=r=>A.users.filter(u=>u.role===r).length;
 $('overview').innerHTML=`<div class="welcome"><div><div class="tagline" style="color:#ffffffcc">ADMINISTRATOR</div><h2 id="welcomeName">Admin control centre</h2><p>You can see and manage every account, mentor, upload, payment and price on the platform.</p></div><div class="orb"></div></div>`
 +stats([['Total users',A.users.length,by('student')+' students · '+by('mentor')+' mentors · '+by('fresher')+' freshers'],['Pending mentors',pendM,'Awaiting verification'],['Content to review',pendC,A.uploads.length+' uploads · '+A.reports.length+' reports'],['Revenue (sample)',inr(rev),paid.length+' paid subscriptions']])
 +head('Manage everything','Admin only')
 +`<div class="tiles">${tile('👥','Users','Block, unblock or remove accounts.','adminUsers')}${tile('🎓','Mentor verification','Approve or reject mentors.','adminMentors','#e8faf7')}${tile('🛡️','Moderation','Uploads and reported posts.','adminContent','#f3edff')}${tile('💳','Payments','Revenue, failures and refunds.','adminPayments','#fff4e8')}</div>`
 +`<div class="two-col"><div>${head('Needs attention','')}<div class="card">${row('🎓 Mentors awaiting verification','<button class="btn soft" onclick="page(\'adminMentors\')">'+pendM+' open</button>')}${row('📄 Uploads awaiting review','<button class="btn soft" onclick="page(\'adminContent\')">'+A.uploads.length+' open</button>')}${row('🚩 Reported posts','<button class="btn soft" onclick="page(\'adminContent\')">'+A.reports.length+' open</button>')}${row('💳 Failed payments','<button class="btn soft" onclick="page(\'adminPayments\')">'+A.pays.filter(p=>p.st==='Failed').length+' open</button>')}</div></div>
 <div>${head('Recent admin activity','')}<div class="card">${A.log.map(l=>row(esc(l),'')).join('')}</div></div></div>`;
}
function adminUsers(){
 const f=A.uf,q=A.q.toLowerCase();
 const list=A.users.filter(u=>(f==='All'||u.role===f.toLowerCase())&&(!q||(u.name+u.city).toLowerCase().includes(q)));
 $('adminUsers').innerHTML=head('Users',A.users.length+' accounts')
 +`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;align-items:center">${['All','Student','Mentor','Fresher'].map(x=>`<button class="btn ${f===x?'primary':'outline'}" style="padding:9px 16px" onclick="A.uf='${x}';adminUsers()">${x}</button>`).join('')}<input id="au_q" placeholder="Search name or city…" value="${esc(A.q)}" oninput="A.q=this.value;adminUsersKeep()" style="flex:1;min-width:180px;padding:11px 14px;border:1px solid var(--line);border-radius:12px"></div>`
 +`<div class="card"><table class="table"><thead><tr><th>Name</th><th>Role</th><th>City</th><th>Status</th><th>Actions</th></tr></thead><tbody>${list.map(u=>`<tr><td>${esc(u.name)}</td><td><span class="pill ${rc(u.role)}">${u.role}</span></td><td>${esc(u.city)}</td><td><span class="pill ${u.st==='Active'?'green':'orange'}">${u.st}</span></td><td><button class="btn soft" onclick="userToggle(${u.id})">${u.st==='Active'?'Block':'Unblock'}</button> <button class="btn soft" onclick="userDelete(${u.id})">Remove</button></td></tr>`).join('')||'<tr><td colspan="5" class="muted">No users match.</td></tr>'}</tbody></table></div>`;
}
function adminUsersKeep(){const pos=$('au_q').selectionStart;adminUsers();const e=$('au_q');e.focus();e.setSelectionRange(pos,pos)}
function userToggle(id){const u=A.users.find(x=>x.id===id);u.st=u.st==='Active'?'Blocked':'Active';logA(u.name+' '+(u.st==='Blocked'?'blocked':'unblocked'));adminRender();toast(u.name+' is now '+u.st.toLowerCase())}
function userDelete(id){const u=A.users.find(x=>x.id===id);if(!confirm('Remove '+u.name+'? This cannot be undone.'))return;A.users=A.users.filter(x=>x.id!==id);A.mentors=A.mentors.filter(m=>m.id!==id);logA('Removed '+u.name);adminRender();toast('User removed')}

function adminMentors(){
 $('adminMentors').innerHTML=head('Mentor verification',A.mentors.filter(m=>m.v==='Pending').length+' pending','orange')
 +A.mentors.map(m=>`<div class="card" style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><div><strong>${esc(m.name)}</strong> <span class="pill ${m.v==='Verified'?'green':m.v==='Rejected'?'':'orange'}">${m.v}</span><br><span class="small muted">${esc(m.subj)} · Documents: ${esc(m.docs)}</span></div><div>${m.v==='Verified'?`<button class="btn soft" onclick="mentorSet(${m.id},'Pending')">Revoke</button>`:`<button class="btn primary" onclick="mentorSet(${m.id},'Verified')">Approve</button> <button class="btn soft" onclick="mentorSet(${m.id},'Rejected')">Reject</button>`}</div></div></div>`).join('')||'<div class="note">No mentors yet.</div>'
 +'<div class="note">Only verified mentors can host paid classes and appear in student search.</div>';
}
function mentorSet(id,v){const m=A.mentors.find(x=>x.id===id);m.v=v;logA(m.name+' → '+v);adminRender();toast(m.name+': '+v)}

function adminContent(){
 $('adminContent').innerHTML=head('Content moderation',(A.uploads.length+A.reports.length)+' to review','orange')
 +'<div class="two-col"><div class="card"><h3>Pending uploads</h3>'+(A.uploads.map(u=>row('📄 '+esc(u.t)+'<br><span class="small muted">'+esc(u.type)+' · by '+esc(u.by)+'</span>',`<span><button class="btn primary" onclick="upSet(${u.id},true)">Approve</button> <button class="btn soft" onclick="upSet(${u.id},false)">Reject</button></span>`)).join('')||'<p class="muted small">All caught up 🎉</p>')+'</div>'
 +'<div class="card"><h3>Reported posts</h3>'+(A.reports.map(r=>row('🚩 '+esc(r.t)+'<br><span class="small muted">'+esc(r.by)+'</span>',`<span><button class="btn primary" onclick="repSet(${r.id},true)">Remove post</button> <button class="btn soft" onclick="repSet(${r.id},false)">Dismiss</button></span>`)).join('')||'<p class="muted small">No open reports.</p>')+'</div></div>';
}
function upSet(id,ok){const u=A.uploads.find(x=>x.id===id);A.uploads=A.uploads.filter(x=>x.id!==id);logA((ok?'Approved: ':'Rejected: ')+u.t);adminRender();toast(ok?'Upload approved and published':'Upload rejected')}
function repSet(id,rm){const r=A.reports.find(x=>x.id===id);A.reports=A.reports.filter(x=>x.id!==id);logA((rm?'Removed post: ':'Dismissed report: ')+r.t.slice(0,30));adminRender();toast(rm?'Post removed':'Report dismissed')}

function adminPayments(){
 const paid=A.pays.filter(p=>p.st==='Paid'),rev=paid.reduce((a,p)=>a+p.amt,0);
 $('adminPayments').innerHTML=head('Payments & subscriptions','Sample data')
 +stats([['Revenue',inr(rev),'Paid'],['Active subscriptions',paid.length,'Currently paid'],['Failed',A.pays.filter(p=>p.st==='Failed').length,'Follow up'],['Refunded',A.pays.filter(p=>p.st==='Refunded').length,'Total refunds']])
 +`<div class="card"><table class="table"><thead><tr><th>ID</th><th>User</th><th>Plan</th><th>Amount</th><th>Date</th><th>Status</th><th></th></tr></thead><tbody>${A.pays.map(p=>`<tr><td>${p.id}</td><td>${esc(p.u)}</td><td>${p.plan}</td><td>${inr(p.amt)}</td><td>${p.d}</td><td><span class="pill ${p.st==='Paid'?'green':p.st==='Failed'?'orange':''}">${p.st}</span></td><td>${p.st==='Paid'?`<button class="btn soft" onclick="refund('${p.id}')">Refund</button>`:p.st==='Failed'?`<button class="btn soft" onclick="toast('Reminder sent to ${esc(p.u)} (demo)')">Remind</button>`:''}</td></tr>`).join('')}</tbody></table></div>`
 +'<div class="note">Prototype data. In production, payments come from your gateway via verified webhooks.</div>';
}
function refund(id){const p=A.pays.find(x=>x.id===id);if(!confirm('Refund '+inr(p.amt)+' to '+p.u+'?'))return;p.st='Refunded';logA('Refunded '+p.id);adminRender();toast('Refund recorded')}

function adminPlans(){
 $('adminPlans').innerHTML=head('Plans, coupons & announcements','Admin only')
 +`<div class="two-col"><div class="card"><h3>Plan prices (₹)</h3>${Object.keys(PRICES).map(k=>`<div class="field"><label>${k}</label><input type="number" min="0" id="pp_${k.replace(/\W/g,'')}" value="${PRICES[k]}"></div>`).join('')}<button class="btn primary" onclick="savePrices()">Save prices</button><p class="small muted">New prices show instantly on the student and fresher plan pages.</p></div>
 <div class="card"><h3>Coupons</h3>${A.coupons.map((c,i)=>row('<strong>'+esc(c.code)+'</strong> · '+c.off+'% off',`<button class="btn soft" onclick="A.coupons[${i}].on=!A.coupons[${i}].on;adminPlans()">${c.on?'Active ✓':'Inactive'}</button>`)).join('')}<div class="field"><label>New coupon code</label><input id="cp_c" placeholder="e.g. DIWALI30"></div><div class="field"><label>Discount %</label><input id="cp_o" type="number" min="1" max="90" value="10"></div><button class="btn primary" onclick="addCoupon()">Create coupon</button></div></div>`
 +`<div class="card" style="margin-top:16px"><h3>Send an announcement</h3><div class="field"><label>Audience</label><select id="an_a"><option>Everyone</option><option>Students</option><option>Mentors</option><option>Freshers</option></select></div><div class="field"><label>Message</label><textarea id="an_t" placeholder="e.g. Maintenance tonight at 11 PM"></textarea></div><button class="btn primary" onclick="sendAnn()">Publish announcement</button>${ANN.map(a=>row('📢 '+esc(a.t)+'<br><span class="small muted">'+esc(a.aud)+'</span>','')).join('')}</div>`;
}
function savePrices(){for(const k of Object.keys(PRICES)){const v=Number($('pp_'+k.replace(/\W/g,'')).value);if(!(v>=0))return toast('Enter a valid price for '+k);PRICES[k]=v}logA('Updated plan prices');adminRender();toast('Prices saved')}
function addCoupon(){const c=$('cp_c').value.trim().toUpperCase(),o=Number($('cp_o').value);if(!/^[A-Z0-9]{4,12}$/.test(c)||!(o>=1&&o<=90))return toast('Use 4–12 letters/numbers and a 1–90% discount');A.coupons.push({code:c,off:o,on:true});logA('Created coupon '+c);adminPlans();toast('Coupon created')}
function sendAnn(){const t=$('an_t').value.trim();if(t.length<5)return toast('Write the announcement message');ANN.unshift({t,aud:$('an_a').value});logA('Announcement to '+$('an_a').value);adminPlans();toast('Published — users see it on their dashboard')}

function adminReports(){
 const cnt=r=>A.users.filter(u=>u.role===r).length, max=Math.max(1,cnt('student'),cnt('mentor'),cnt('fresher'));
 const bar=(l,v,m,c)=>`<div class="listrow"><span style="width:90px">${l}</span><span style="flex:1;margin:0 12px;background:#eee9fa;border-radius:8px;height:14px;overflow:hidden"><span style="display:block;height:100%;width:${Math.round(100*v/m)}%;background:${c};border-radius:8px"></span></span><strong>${v}</strong></div>`;
 const rv={};A.pays.filter(p=>p.st==='Paid').forEach(p=>rv[p.plan]=(rv[p.plan]||0)+p.amt);const rm=Math.max(1,...Object.values(rv));
 $('adminReports').innerHTML=head('Reports & analytics','Live from admin data')
 +`<div class="two-col"><div class="card"><h3>Users by role</h3>${bar('Students',cnt('student'),max,'#2563eb')}${bar('Mentors',cnt('mentor'),max,'#0f9d78')}${bar('Freshers',cnt('fresher'),max,'#c026d3')}</div><div class="card"><h3>Revenue by plan</h3>${Object.keys(rv).map(k=>bar(k,rv[k],rm,'#ed7b2d')).join('')||'<p class="muted small">No paid plans yet.</p>'}</div></div>`
 +`<div class="card" style="margin-top:16px"><h3>Export data</h3><p class="muted small">Download platform data as CSV for your records.</p><button class="btn primary" onclick="exportCsv('users')">Export users</button> <button class="btn soft" onclick="exportCsv('payments')">Export payments</button></div>`;
}
function exportCsv(w){
 const rows=w==='users'?[['id','name','role','city','status'],...A.users.map(u=>[u.id,u.name,u.role,u.city,u.st])]:[['id','user','plan','amount','date','status'],...A.pays.map(p=>[p.id,p.u,p.plan,p.amt,p.d,p.st])];
 const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='studenthub_'+w+'.csv';document.body.appendChild(a);a.click();a.remove();logA('Exported '+w);toast('Downloaded '+w+'.csv');
}
const _logout=logout;
logout=function(){_logout();role='student';document.querySelectorAll('.role').forEach(x=>x.classList.toggle('active',x.dataset.role==='student'))};


/* ============================================================
   StudentHub · TechNova Innovations
   Pre-login step
   Plans page (student/fresher) or earnings page (mentor) before OTP login.
   ============================================================ */

/* ===== Pre-login step: plans (student / fresher) or earnings (mentor) before OTP login ===== */
let pendingPlan=null;
function preLoginHTML(){
 const back='<button class="btn outline full" style="margin-top:14px" onclick="backToRole()">← Change role</button>';
 const go='<button class="btn primary full" style="margin-top:14px" onclick="toOtpStep()">Continue to login →</button>';
 if(role==='mentor'){
  return `<div class="stephead"><span class="step">MENTOR · BEFORE YOU LOGIN</span><span class="small muted">How you earn</span></div><h2>Earn by teaching on StudentHub</h2><p>See how mentors get paid. Sign in next to create your teaching profile.</p>`
  +stats([['Per session','₹300 – ₹800','You set your own rate'],['You keep','85%','15% platform fee'],['Payouts','Monthly','On the 7th, to your bank'],['Sample month','₹12,400','About 14 sessions']])
  +`<div class="card" style="margin-top:14px"><h3>How mentors earn</h3>${row('1️⃣ Get verified','<span class="small muted">Upload ID & qualification</span>')}${row('2️⃣ Schedule classes','<span class="small muted">Students with a plan can book</span>')}${row('3️⃣ Teach & get rated','<span class="small muted">Good reviews bring more students</span>')}${row('4️⃣ Receive your payout','<span class="small muted">Directly to your bank account</span>')}</div>`
  +`<div class="note">Earnings shown are examples. Mentors do not pay for a plan.</div>`+go+back;
 }
 const fresher=role==='fresher';
 const items=fresher?['Unlimited ATS resume checks','AI mock interviews + feedback','Professional skill coaching','Job & internship alerts']:['Online lectures with mentors','Notes & AI quiz after trial','Subject doubt priority','Progress reports'];
 let grid=planGrid(items).replace(/onclick="buyPlan\('([^']*)','([^']*)'\)">Choose plan/g,(m,n,p)=>`onclick="pickPlan('${n}','${p}',this)">Select plan`);
 return `<div class="stephead"><span class="step">${fresher?'FRESHER':'STUDENT'} · BEFORE YOU LOGIN</span><span class="small muted">Choose a plan</span></div><h2>${fresher?'Career plans':'Choose your learning plan'}</h2><p>${fresher?'Resume, interview and job tools need a career plan.':'Notes and AI quiz are free for your first month. Online lectures need a plan.'} You can also decide later.</p>`
  +`<div id="pickedPlan" class="note hidden"></div>`+grid+`<button class="btn primary full" style="margin-top:14px" onclick="toOtpStep()">Continue to login →</button><button class="btn soft full" style="margin-top:9px" onclick="pendingPlan=null;toOtpStep()">${fresher?'Skip for now':'Start free trial, choose later'}</button>`+back;
}
function pickPlan(n,p,btn){pendingPlan=n+' ('+p+')';document.querySelectorAll('#planStep .plan').forEach(x=>x.classList.remove('picked'));btn.closest('.plan').classList.add('picked');document.querySelectorAll('#planStep .plan .btn').forEach(b=>b.textContent='Select plan');btn.textContent='Selected ✓';const e=$('pickedPlan');e.classList.remove('hidden');e.innerHTML='Selected <strong>'+esc(n)+'</strong> at <strong>'+esc(p)+'</strong>. Log in next — payment is completed inside the app.'}
function ensurePlanStep(){
 let el=$('planStep');
 if(!el){el=document.createElement('div');el.id='planStep';el.className='hidden';$('roleStep').parentNode.insertBefore(el,$('otpStep'))}
 return el;
}
goOtp=function(){
 const el=ensurePlanStep();pendingPlan=null;el.innerHTML=preLoginHTML();
 $('roleStep').classList.add('hidden');$('otpStep').classList.add('hidden');el.classList.remove('hidden');
 document.querySelector('.panel').classList.add('wide');window.scrollTo(0,0);
};
function toOtpStep(){$('planStep').classList.add('hidden');$('otpStep').classList.remove('hidden');document.querySelector('.panel').classList.remove('wide')}
function backToRole(){$('planStep').classList.add('hidden');$('roleStep').classList.remove('hidden');document.querySelector('.panel').classList.remove('wide')}
backRole=function(){$('otpStep').classList.add('hidden');const el=ensurePlanStep();el.classList.remove('hidden');document.querySelector('.panel').classList.add('wide')};
const _fp=finishProfile;
finishProfile=function(){_fp();if(pendingPlan&&$('app')&&!$('app').classList.contains('hidden')){const n=pendingPlan;pendingPlan=null;setTimeout(()=>{page('plans');toast('Your selected plan: '+n+'. Connect payment to complete checkout.')},700)}};


/* ============================================================
   StudentHub · TechNova Innovations
   3D effects
   Pointer-driven tilt and depth effects.
   ============================================================ */

(function(){
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.documentElement.classList.add('fx3d');
 function cube(s,d){return '<div class="cube" style="--s:'+s+'px;--d:'+d+'s"><i></i><i></i><i></i><i></i><i></i><i></i></div>'}
 function sphere(s,c1,c2){return '<div class="sphere" style="--s:'+s+'px;--c1:'+c1+';--c2:'+c2+'"></div>'}
 function ring(s,d){return '<div class="ring3" style="--s:'+s+'px;--d:'+d+'s"></div>'}
 function obj(html,l,t,z,bd,dl,cls){return '<div class="obj '+(cls||'')+'" style="left:'+l+';top:'+t+';--z:'+z+'px"><div class="bob" style="--bd:'+bd+'s;--dl:'+dl+'s">'+html+'</div></div>'}
 function build(el,full){
  if(!el||el.querySelector('.scene-wrap'))return;
  var h='<div class="blob" style="width:340px;height:340px;background:#c084fc;left:-80px;top:-60px"></div><div class="blob" style="width:300px;height:300px;background:#22d3ee;right:-60px;bottom:-40px;animation-delay:-6s"></div><div class="scene3d">';
  if(full){
   h+=obj(cube(86,18),'8%','16%',60,7,0)+obj(cube(54,13),'82%','12%',-40,8,-2)+obj(cube(110,22),'74%','62%',80,9,-4,'hide-sm')
    +obj(cube(40,10),'20%','70%',30,6,-1)+obj(sphere(120,'#d7b8ff','#5b21b6'),'14%','40%',110,8,-3)
    +obj(sphere(84,'#a5f3fc','#0e7490'),'86%','38%',50,7,-1,'hide-sm')+obj(sphere(56,'#fbcfe8','#a21caf'),'60%','10%',-20,6,-5)
    +obj(ring(190,14),'62%','30%',20,10,0,'hide-sm')+obj(ring(130,10),'4%','60%',-30,9,-2,'hide-sm');
  }else{
   h+=obj(cube(70,16),'66%','14%',50,7,0)+obj(sphere(90,'#d7b8ff','#4c1d95'),'70%','56%',80,8,-2)
    +obj(cube(40,11),'12%','48%',20,6,-1)+obj(ring(150,13),'44%','72%',10,9,0)+obj(sphere(46,'#a5f3fc','#0e7490'),'30%','8%',0,6,-3);
  }
  h+='</div>';
  var w=document.createElement('div');w.className='scene-wrap';w.innerHTML=h;el.insertBefore(w,el.firstChild);
  if(reduce)return;
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;var s=w.querySelector('.scene3d');s.style.setProperty('--py',(x*16)+'deg');s.style.setProperty('--px',(-y*12)+'deg')});
  el.addEventListener('pointerleave',function(){var s=w.querySelector('.scene3d');s.style.setProperty('--py','0deg');s.style.setProperty('--px','0deg')});
 }
 build(document.getElementById('splash'),true);
 build(document.querySelector('.auth-aside'),false);
 /* tilt + spotlight on cards */
 if(reduce)return;
 var SEL='.card,.stat,.tile,.module-card,.plan,.role,.welcome',last=null;
 function reset(el){if(!el)return;el.classList.remove('tilting');el.style.removeProperty('--rx');el.style.removeProperty('--ry')}
 document.addEventListener('pointermove',function(e){
  if(e.pointerType==='touch')return;
  var el=e.target.closest&&e.target.closest(SEL);
  if(last&&last!==el){reset(last);last=null}
  if(!el)return;
  var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  var k=Math.min(1,380/r.width);
  el.classList.add('tilting');
  el.style.setProperty('--ry',((x-.5)*14*k).toFixed(2)+'deg');
  el.style.setProperty('--rx',((.5-y)*12*k).toFixed(2)+'deg');
  el.style.setProperty('--gx',(x*100).toFixed(0)+'%');el.style.setProperty('--gy',(y*100).toFixed(0)+'%');
  last=el;
 },{passive:true});
 document.addEventListener('pointerleave',function(){reset(last);last=null},true);
})();
