// Newsletter subscribe
document.querySelectorAll('.nl-form button').forEach(btn=>{
  btn.addEventListener('click',function(){
    const inp=this.previousElementSibling;
    if(inp&&inp.value&&inp.value.includes('@')){
      this.textContent='Subscribed ✓';
      this.style.background='#059669';
      this.style.color='#fff';
      inp.value='';
    }
  });
});
// Contact form
const cf=document.getElementById('contact-form');
if(cf){cf.addEventListener('submit',function(e){
  e.preventDefault();
  const b=this.querySelector('.cf-submit');
  b.textContent='Message Sent ✓';b.style.background='#059669';b.disabled=true;
  setTimeout(()=>{b.textContent='Send Message';b.style.background='';b.disabled=false;this.reset();},4000);
});}
// Share buttons
document.querySelectorAll('.share-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    const type=this.dataset.type;
    const url=encodeURIComponent(location.href);
    const title=encodeURIComponent(document.title);
    if(type==='tw') window.open('https://twitter.com/intent/tweet?url='+url+'&text='+title,'_blank');
    if(type==='fb') window.open('https://www.facebook.com/sharer/sharer.php?u='+url,'_blank');
    if(type==='li') window.open('https://www.linkedin.com/shareArticle?mini=true&url='+url+'&title='+title,'_blank');
    if(type==='cp'){navigator.clipboard.writeText(location.href);this.textContent='Copied!';}
  });
});
