(()=>{
 'use strict';
 const card=document.getElementById('training-event');
 const reopen=document.querySelector('.training-event-reopen');
 if(!card||!reopen)return;
 const end=Date.parse(card.dataset.endsAt);
 const expired=()=>Number.isFinite(end)&&Date.now()>=end;
 const key='fastneura-training-dec2026-dismissed';
 function dismissed(){try{return sessionStorage.getItem(key)==='1'}catch{return false}}
 function remember(value){try{if(value)sessionStorage.setItem(key,'1');else sessionStorage.removeItem(key)}catch{}}
 function show(open){const ended=expired();card.hidden=ended||!open;reopen.hidden=ended||open}
 card.querySelector('.training-event-close').addEventListener('click',()=>{remember(true);show(false);reopen.focus()});
 reopen.addEventListener('click',()=>{remember(false);show(true);card.querySelector('a').focus()});
 show(!dismissed());
 addEventListener('pageshow',()=>show(!dismissed()));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)show(!dismissed())});
})();
