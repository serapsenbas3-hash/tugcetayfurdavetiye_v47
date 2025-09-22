
/* Countdown for page2 */
(function(){
  const cdEl = document.getElementById('countdown');
  const target = new Date('2025-10-04T19:00:00');
  function update(){
    const now = new Date();
    let diff = target - now;
    if(diff <= 0){ cdEl.textContent = 'Düğün Başladı 🎉'; return; }
    const days = Math.floor(diff/86400000);
    diff -= days*86400000;
    const hrs = Math.floor(diff/3600000);
    diff -= hrs*3600000;
    const mins = Math.floor(diff/60000);
    diff -= mins*60000;
    const secs = Math.floor(diff/1000);
    cdEl.textContent = days + 'g ' + hrs + 's ' + mins + 'd ' + secs + 'sn';
  }
  update();
  setInterval(update,1000);
})();

/* Form handling: POST to FormSubmit and show local thank you content inline */
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('katilimForm');
  const thanks = document.getElementById('tesekkurMesaji');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Gönderiliyor...';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
      .then(resp => {
        if(resp.ok){
          // load local thank you and show inline
          fetch('tesekkurler.html').then(r=>r.text()).then(html=>{
            form.style.display = 'none';
            thanks.innerHTML = html;
            thanks.style.display = 'block';
            window.scrollTo({top: document.body.scrollHeight, behavior:'smooth'});
          }).catch(()=>{
            form.style.display = 'none';
            thanks.textContent = 'Teşekkürler. Düğünde görüşürüz 🎉';
            thanks.style.display = 'block';
          });
        } else {
          alert('Bir hata oluştu, lütfen tekrar deneyin.');
        }
      }).catch(()=>{ alert('Gönderim sırasında bir hata oluştu.'); })
      .finally(()=>{ submitBtn.disabled = false; submitBtn.textContent = 'Gönder'; });
  });
});
