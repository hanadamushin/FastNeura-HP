(()=>{
  'use strict';
  if(!Element.prototype.animate)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const finishers=new Set();
  document.querySelectorAll('details').forEach(details=>{
    const summary=details.querySelector(':scope > summary');
    if(!summary)return;
    let animation=null;
    let target=details.open;
    function closedHeight(){
      const style=getComputedStyle(details);
      return summary.getBoundingClientRect().height+
        parseFloat(style.paddingTop)+parseFloat(style.paddingBottom)+
        parseFloat(style.borderTopWidth)+parseFloat(style.borderBottomWidth);
    }
    function finish(){
      if(animation){animation.onfinish=null;animation.cancel();animation=null}
      details.open=target;
      details.style.height='';
      details.style.overflow='';
      details.classList.remove('is-animating');
      finishers.delete(finish);
    }
    function animateTo(open,initialHeight){
      const start=initialHeight??details.getBoundingClientRect().height;
      if(animation){animation.onfinish=null;animation.cancel();animation=null}
      target=open;
      details.style.height='auto';
      if(open)details.open=true;
      const end=open?details.getBoundingClientRect().height:closedHeight();
      if(reduce.matches||Math.abs(end-start)<1){finish();return}
      details.style.height=start+'px';
      details.style.overflow='hidden';
      details.classList.add('is-animating');
      finishers.add(finish);
      animation=details.animate([{height:start+'px'},{height:end+'px'}],{
        duration:Math.min(380,240+Math.abs(end-start)*.12),
        easing:'cubic-bezier(.22,.61,.36,1)',
        fill:'forwards'
      });
      animation.onfinish=finish;
    }
    summary.addEventListener('click',event=>{
      if(event.defaultPrevented||event.target.closest('a,button,input,select,textarea'))return;
      if(reduce.matches){if(animation)finish();return}
      event.preventDefault();
      animateTo(!(animation?target:details.open));
    });
    // Keep deep links such as the terms link consistent with summary clicks.
    details.addEventListener('toggle',()=>{
      if(!animation&&details.open&&!reduce.matches)animateTo(true,closedHeight());
    });
  });
  addEventListener('resize',()=>[...finishers].forEach(finish=>finish()));
  reduce.addEventListener('change',()=>[...finishers].forEach(finish=>finish()));
})();
