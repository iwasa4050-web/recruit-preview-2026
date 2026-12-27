/* 採用ページ: 応募フォームの入力チェック
   送信処理（メール送信）はまだつないでいません。
   つなぐときは form の action を送信先に変え、下の「未接続」の分岐を外します。 */
(function () {
  var forms = document.querySelectorAll('[data-recruit-form]');
  if (!forms.length) return;

  function setError(field, show) {
    var cell = field.closest('td, .p-recruit__consent');
    var msg = cell ? cell.querySelector('.p-recruit__error') : null;
    if (msg) msg.classList.toggle('is-show', show);
    if (field.classList.contains('p-recruit__input')) field.classList.toggle('is-error', show);
  }

  function check(field) {
    var value = (field.value || '').trim();
    var ok = true;
    if (field.type === 'checkbox') ok = !field.required || field.checked;
    else if (field.required && !value) ok = false;
    else if (field.type === 'email' && value) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    else if (field.type === 'tel' && value) ok = /^[0-9０-９+\-ー－\s()（）]{10,}$/.test(value);
    setError(field, !ok);
    return ok;
  }

  forms.forEach(function (form) {
    var fields = form.querySelectorAll('input[required], input[type="email"], input[type="tel"]');
    var result = form.querySelector('.p-recruit__result');

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { check(field); });
      field.addEventListener('change', function () { check(field); });
    });

    form.addEventListener('submit', function (event) {
      var firstBad = null;
      fields.forEach(function (field) {
        if (!check(field) && !firstBad) firstBad = field;
      });
      if (firstBad) {
        event.preventDefault();
        firstBad.focus();
        return;
      }
      // 未接続: action が "#" のあいだは送信せず、その旨を表示する
      if (form.getAttribute('action') === '#') {
        event.preventDefault();
        if (result) {
          result.textContent = '入力内容に問題はありません。このページは確認用のため、まだ送信はされません。';
          result.classList.add('is-show');
        }
      }
    });
  });
})();
