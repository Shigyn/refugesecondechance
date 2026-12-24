document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
if(b.id==='don')document.getElementById('don-note').hidden=false;
if('f' in b.dataset){document.querySelectorAll('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('[data-t]').forEach(function(a){a.hidden=b.dataset.f&&a.dataset.t!==b.dataset.f})}});
var f=document.getElementById('form');if(f)f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('merci').hidden=false});
