(function(){
  var yr=document.getElementById('yr'); if(yr){ yr.textContent = new Date().getFullYear(); }
/* ---------- menu ---------- */
  var menuBtn=document.getElementById('menuBtn'), nav=document.getElementById('navLinks');
  function closeMenu(){ nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded','false'); }
  menuBtn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded',open?'true':'false');
  });
  nav.addEventListener('click',function(e){ if(e.target.tagName==='A') closeMenu(); });

  
if(document.getElementById('productGrid')){
/* ---------- product filter ---------- */
  var chips=document.querySelectorAll('.chip');
  chips.forEach(function(chip){
    chip.addEventListener('click',function(){
      chips.forEach(function(c){c.setAttribute('aria-pressed','false');});
      chip.setAttribute('aria-pressed','true');
      var f=chip.getAttribute('data-filter');
      document.querySelectorAll('#productGrid .card').forEach(function(card){
        var cats=(card.getAttribute('data-cat')||'').split(' ');
        card.hidden = !(f==='all' || cats.indexOf(f)>-1);
      });
    });
  });

  
}

/* ---------- enquiry / quote forms -> WhatsApp / email ---------- */
  function wireEnquiryForm(formId, ids, msgId){
    var form=document.getElementById(formId), msg=document.getElementById(msgId);
    if(!form || !msg) return;
    var via='whatsapp';
    form.querySelectorAll('button[type=submit]').forEach(function(b){
      b.addEventListener('click',function(){via=b.getAttribute('data-via');});
    });
    form.addEventListener('submit',function(e){
      e.preventDefault();
      function val(id){return document.getElementById(id).value.trim();}
      var name=val(ids.name), company=val(ids.company), phone=val(ids.phone),
          city=val(ids.city), product=val(ids.product), qty=val(ids.qty), details=val(ids.details);
      if(!name||!phone||!product){
        msg.textContent='Please add your name, phone number and the product you need.';
        msg.style.color='var(--blue-dark)';
        return;
      }
      var lines=['Hello Bharat Tubes Corporation, I would like a quote.','','Name: '+name];
      if(company)lines.push('Company: '+company);
      lines.push('Phone: '+phone);
      lines.push('Product: '+product);
      if(qty)lines.push('Quantity: '+qty);
      if(city)lines.push('Delivery city: '+city);
      if(details)lines.push('Details: '+details);
      var text=lines.join('\n');
      if(via==='email'){
        window.location.href='mailto:bharattubes@rediffmail.com?subject='+
          encodeURIComponent('Quote request: '+product)+'&body='+encodeURIComponent(text);
      }else{
        window.open('https://wa.me/919000006655?text='+encodeURIComponent(text),'_blank','noopener');
      }
      msg.textContent='Your enquiry is ready in '+(via==='email'?'your email app':'WhatsApp')+' — just press send there.';
      msg.style.color='var(--ok)';
    });
  }
  wireEnquiryForm('quoteForm',
    {name:'qName',company:'qCompany',phone:'qPhone',city:'qCity',product:'qProduct',qty:'qQty',details:'qMsg'},'formMsg');
  wireEnquiryForm('enquiryForm',
    {name:'eName',company:'eCompany',phone:'ePhone',city:'eCity',product:'eProduct',qty:'eQty',details:'eMsg'},'eFormMsg');

  
  /* pre-select product from ?product= on the enquiry/contact pages */
  var want=new URLSearchParams(window.location.search).get('product');
  if(want){
    ['qProduct','eProduct'].forEach(function(id){
      var sel=document.getElementById(id);
      if(sel){ for(var i=0;i<sel.options.length;i++){ if(sel.options[i].text===want){ sel.selectedIndex=i; break; } } }
    });
    var f=document.getElementById('enquiryForm')||document.getElementById('quoteForm');
    if(f){ setTimeout(function(){ f.scrollIntoView({behavior:'smooth',block:'start'}); },100); }
  }
})();
