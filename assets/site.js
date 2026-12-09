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

if(document.getElementById('quoteForm')){
/* ---------- quote form -> WhatsApp / email ---------- */
  var form=document.getElementById('quoteForm'), msg=document.getElementById('formMsg');
  var via='whatsapp';
  form.querySelectorAll('button[type=submit]').forEach(function(b){
    b.addEventListener('click',function(){via=b.getAttribute('data-via');});
  });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=document.getElementById('qName').value.trim();
    var company=document.getElementById('qCompany').value.trim();
    var phone=document.getElementById('qPhone').value.trim();
    var city=document.getElementById('qCity').value.trim();
    var product=productSel.value;
    var qty=document.getElementById('qQty').value.trim();
    var details=document.getElementById('qMsg').value.trim();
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

  /* pre-select product from ?product= on the contact page */
  var sel=document.getElementById('qProduct');
  if(sel){
    var want=new URLSearchParams(window.location.search).get('product');
    if(want){ for(var i=0;i<sel.options.length;i++){ if(sel.options[i].text===want){ sel.selectedIndex=i; break; } } }
    if(want){ var f=document.getElementById('quoteForm'); if(f){ setTimeout(function(){ f.scrollIntoView({behavior:'smooth',block:'start'}); },100); } }
  }
})();
