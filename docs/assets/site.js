// Mobile menu
(function(){
  var b=document.querySelector('.menu'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});}
})();

// Email sign-up. Paste the MailerLite form action URL below once the form exists:
// MailerLite > Forms > your form > Embed > HTML code > the URL inside action="..."
var SIGNUP_ACTION = "";

(function(){
  var f=document.getElementById('signup');
  if(!f)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var msg=f.querySelector('.msg');
    var email=f.querySelector('[name="fields[email]"]').value.trim();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.textContent='Please check your email address.';return;}
    if(!f.querySelector('[name=consent]').checked){msg.textContent='Please tick the box so I can email you.';return;}
    if(!SIGNUP_ACTION){msg.textContent='Preview only: the email sign-up is not connected yet. The checklist is below.';return;}
    var data=new FormData(f);data.delete('consent');
    fetch(SIGNUP_ACTION,{method:'POST',body:data,mode:'no-cors'}).then(function(){
      msg.textContent='Done. Check your inbox to confirm, and your checklist is on its way.';f.reset();
    }).catch(function(){msg.textContent='Something went wrong. Please try again in a minute.';});
  });
})();

// Print / save checklist
(function(){var p=document.getElementById('print');if(p)p.addEventListener('click',function(){window.print()});})();
