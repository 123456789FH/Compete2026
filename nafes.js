// تحديث شريط التقدّم
(function () {
  const bar = document.querySelector('[data-progress-bar]');
  if (!bar) return;
  const total = Number(bar.getAttribute('data-total') || 1000);
  const done = Number(bar.getAttribute('data-done') || 0);
  const pct = Math.max(0, Math.min(100, Math.round((done / total) * 100)));
  bar.style.width = pct + '%';
  const pctSpan = document.querySelector('[data-progress-percent]');
  const doneSpan = document.querySelector('[data-progress-done]');
  if (pctSpan) pctSpan.textContent = pct + '%';
  if (doneSpan) doneSpan.textContent = String(done);
})();

// نموذج بنك نافس: بطاقة JSON + مشاركة واتساب
(function () {
  const form = document.getElementById('bankForm');
  const shareBtn = document.getElementById('shareWA');
  if (!form) return;

  function collectData() {
    const fd = new FormData(form);
    const obj = {
      author: fd.get('author'),
      org: fd.get('org'),
      type: fd.get('type'),
      url: fd.get('url'),
      desc: fd.get('desc'),
      license: fd.get('license'),
      credit: fd.get('credit'),
      created_at: new Date().toISOString()
    };
    return obj;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = collectData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nafes-resource-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    Swal.fire({
      icon: 'success',
      title: 'تم إنشاء بطاقة المورد',
      text: 'تم حفظ حقوقك في البطاقة. يمكنك الآن مشاركتها عبر واتساب.',
      confirmButtonText: 'تم'
    });
  });

  shareBtn.addEventListener('click', () => {
    const data = collectData();
    const msg = `*بنك نافس - رياضيات سادس*\nالنوع: ${data.type}\nالوصف: ${data.desc}\nالرابط: ${data.url}\nالمرسل: ${data.author} - ${data.org}\nالرخصة: ${data.license}\nذكر الاسم: ${data.credit}`;
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
  });
})();
