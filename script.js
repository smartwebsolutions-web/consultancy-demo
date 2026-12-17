document.addEventListener('DOMContentLoaded',function(){
var b=document.querySelector('.burger'),m=document.querySelector('.menu');
if(b&&m){b.addEventListener('click',function(){m.classList.toggle('open');b.setAttribute('aria-expanded',m.classList.contains('open'));});}
var f=document.getElementById('inquiry');
if(f){f.addEventListener('submit',function(e){e.preventDefault();
var name=document.getElementById('name').value.trim();
var email=document.getElementById('email').value.trim();
var country=document.getElementById('country').value;
var msg=document.getElementById('message').value.trim();
var err=document.getElementById('err');
if(!name||!country||!msg){err.textContent='Please fill your name, country of interest and message.';return;}
if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='Please enter a valid email address, or leave it empty.';return;}
err.textContent='';
var text='Assalamualaikum, I want guidance for studying in '+country+'.%0AName: '+encodeURIComponent(name)+(email?'%0AEmail: '+encodeURIComponent(email):'')+'%0AMessage: '+encodeURIComponent(msg);
window.open('https://wa.me/923313593670?text='+text,'_blank');
});}
});
