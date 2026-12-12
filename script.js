var KEY='contact_submissions_v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
function save(a){localStorage.setItem(KEY,JSON.stringify(a))}
function esc(s){return s.replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var msg=document.getElementById('message');
msg.addEventListener('input',function(){document.getElementById('count').textContent=msg.value.length});
function setErr(id,t){document.getElementById('e-'+id).textContent=t||''}
function render(){var a=load(),list=document.getElementById('list');
document.getElementById('total').textContent='('+a.length+')';
if(!a.length){list.innerHTML='<p>No submissions yet. Send the form and it will appear here.</p>';return;}
list.innerHTML=a.map(function(s,i){return '<div class="item"><b>'+esc(s.name)+'</b> <span class="badge">'+esc(s.subject)+'</span><br><small>'+esc(s.email)+(s.phone?' · '+esc(s.phone):'')+' · '+esc(s.date)+'</small><p>'+esc(s.message)+'</p><button class="ghost" data-del="'+i+'">Delete</button></div>'}).join('');
list.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){var arr=load();arr.splice(+b.getAttribute('data-del'),1);save(arr);render();}});}
document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();
var name=document.getElementById('name').value.trim(),email=document.getElementById('email').value.trim(),
phone=document.getElementById('phone').value.trim(),subject=document.getElementById('subject').value,message=msg.value.trim(),ok=true;
setErr('name',name.length>=2?'':'Please enter your name (at least 2 characters).');if(name.length<2)ok=false;
var emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);setErr('email',emailOk?'':'Enter a valid email address.');if(!emailOk)ok=false;
var phoneOk=!phone||/^[+0-9][0-9\s-]{6,17}$/.test(phone);setErr('phone',phoneOk?'':'Enter a valid phone number or leave it blank.');if(!phoneOk)ok=false;
setErr('subject',subject?'':'Please choose a subject category.');if(!subject)ok=false;
setErr('message',message.length>=10?'':'Message must be at least 10 characters.');if(message.length<10)ok=false;
if(!ok){document.getElementById('success').style.display='none';return;}
var a=load();a.unshift({name:name,email:email,phone:phone,subject:subject,message:message,date:new Date().toLocaleString('en-IN')});save(a);
var s=document.getElementById('success');s.style.display='block';s.textContent='Thank you, '+name+'. Your message was saved locally.';
e.target.reset();document.getElementById('count').textContent='0';render();});
document.getElementById('clearBtn').onclick=function(){document.getElementById('form').reset();document.getElementById('count').textContent='0';
['name','email','phone','subject','message'].forEach(function(i){setErr(i,'')});};
render();
