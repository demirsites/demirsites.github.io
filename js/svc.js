(function(){
var b=window.BIZ,E=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
var r=document.documentElement.style;r.setProperty('--bg',b.c[0]);r.setProperty('--ink',b.c[1]);r.setProperty('--d',b.c[1]);r.setProperty('--p',b.c[2]);r.setProperty('--a',b.c[3]);r.setProperty('--f',"'"+b.font+"'");r.setProperty('--fw','700');
var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(b.font).replace(/%20/g,'+')+':wght@700&family=DM+Sans:wght@400;500;700&display=swap';document.head.appendChild(l);
var p=b.phone,f=p?'('+p.slice(0,3)+') '+p.slice(3,6)+'-'+p.slice(6):'',tel='tel:+1'+p,sms='sms:+1'+p,mail='mailto:'+b.email,w=b.city;
document.title=b.name+' · '+b.kind+' in '+w;
var c1=p?'<a class="c1" href="'+tel+'">Call '+f+'</a>':'<a class="c1" href="'+mail+'">Email for a Quote</a>';
var c2=p?'<a class="c2" href="'+sms+'">Text Us</a>':'<a class="c2" href="#quote">Request a Quote</a>';
var cards=function(a){return a.map(function(x){return '<div class="card"><div class="ic">'+x[0]+'</div><h3>'+E(x[1])+'</h3><p>'+E(x[2])+'</p></div>'}).join('')};
var badges=[b.kind,'Serving '+w].concat(b.es?['Hablamos español']:[]).map(function(x){return '<span>'+E(x)+'</span>'}).join('');
var opts=b.services.map(function(x){return '<option>'+E(x[1])+'</option>'}).join('')+'<option>Something else</option>';
var btns=(p?'<button type="button" data-m="sms">Send by Text</button>':'')+'<button type="button" class="'+(p?'alt':'')+'" data-m="mail">Send by Email</button>';
document.body.innerHTML=
'<nav><a class="disp" href="#">'+E(b.name)+'</a><div class="links"><a href="#services">Services</a><a href="#area">Service Area</a><a href="#quote">Free Quote</a>'+(p?'<a href="'+tel+'">'+f+'</a>':'<a href="'+mail+'">Email</a>')+'</div></nav>'+
'<section class="hero"><span class="eyebrow">'+E(b.kind)+' · '+E(w)+'</span><h1 class="disp">'+E(b.name)+'</h1><p class="lead">'+E(b.lead)+'</p><div class="badges">'+badges+'</div><div class="cta">'+c1+c2+'</div></section>'+
'<section class="blk" id="services"><h2 class="disp">Services</h2><p class="sub">Contact us for current pricing. Every job is quoted up front.</p><div class="grid">'+cards(b.services)+'</div></section>'+
'<section class="blk why"><h2 class="disp">Why neighbors choose us</h2><p class="sub" style="opacity:.8">Local and easy to work with.</p><div class="grid">'+cards(b.why)+'</div></section>'+
'<section class="blk area" id="area"><h2 class="disp">Service Area</h2><p class="sub">Proudly serving homes in and around:</p><div class="chips">'+b.area.map(function(x){return '<span>'+E(x)+'</span>'}).join('')+'</div></section>'+
'<section class="blk quote" id="quote"><h2 class="disp">Get a Free Quote</h2><p class="sub">'+E(b.note||"Tell us what you need and we'll get back to you with a quote.")+'</p><form class="qf" id="qf" onsubmit="return false"><div><label>Your name</label><input name="n" placeholder="First name"></div><div><label>Service</label><select name="s">'+opts+'</select></div><div><label>Your city</label><input name="c" placeholder="e.g. '+E(b.area[0])+'"></div><div><label>Details</label><textarea name="d" placeholder="Tell us about the job"></textarea></div><div class="btns">'+btns+'</div><small>Opens your phone\'s '+(p?'messages or ':'')+'email app with your request filled in.</small></form></section>'+
'<section class="blk contact"><h2 class="disp">Ready when you are</h2><p class="big disp">'+(p?'<a href="'+tel+'">'+f+'</a>':E(b.email))+'</p><div class="cta">'+c1+'<a class="c2" href="'+mail+'">Email Us</a></div></section>'+
'<footer>'+E(b.name)+' · '+E(b.kind)+' · Serving '+E(w)+' · '+E(b.email)+(p?' · '+f:'')+'</footer>'+
'<div class="bar">'+(p?'<a href="'+tel+'">📞 Call</a><a href="'+sms+'">💬 Text</a>':'<a href="'+mail+'">✉️ Email</a><a href="#quote">📝 Quote</a>')+'</div>';
document.querySelectorAll('[data-m]').forEach(function(x){x.onclick=function(){var q=document.getElementById('qf');var t='Hi '+b.name+'! I found your website and would like a quote.\n\nName: '+q.n.value+'\nService: '+q.s.value+'\nCity: '+q.c.value+'\nDetails: '+q.d.value;
location.href=x.dataset.m==='sms'?sms+'?&body='+encodeURIComponent(t):mail+'?subject='+encodeURIComponent('Quote request')+'&body='+encodeURIComponent(t)}});
})();
