// scripts.js - client-side behavior for the static site demo
document.addEventListener('DOMContentLoaded', function () {
  // Contact form localStorage demo
  var form = document.getElementById('contactForm');
  var messagesDiv = document.getElementById('messages');
  var downloadBtn = document.getElementById('downloadBtn');

  function loadMessages() {
    messagesDiv.innerHTML = '';
    var msgs = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
    msgs.forEach(function (m, i) {
      var d = document.createElement('div');
      d.className = 'message';
      d.textContent = (i+1) + '. ' + m.name + ' — ' + m.email + ' — ' + (m.subject || '(no subject)') + ' — ' + m.message;
      messagesDiv.appendChild(d);
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(form);
      var name = formData.get('name').trim();
      var email = formData.get('email').trim();
      var subject = formData.get('subject').trim();
      var message = formData.get('message').trim();

      if (!name || !email || !message) {
        alert('Please fill in required fields.');
        return;
      }

      var msgs = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
      msgs.unshift({name:name, email:email, subject:subject, message:message, created_at: new Date().toISOString()});
      localStorage.setItem('portfolio_messages', JSON.stringify(msgs));
      form.reset();
      loadMessages();
      alert('Saved locally. For a server-side save you need a PHP/Python endpoint or a service like Formspree.');
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      var msgs = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
      if (!msgs.length) { alert('No messages to download.'); return; }
      var txt = msgs.map(function(m,i){ return (i+1)+'. '+m.name+' <'+m.email+'>\nSubject: '+(m.subject||'')+'\nMessage: '+m.message+'\nDate: '+m.created_at+'\n\n'; }).join('');
      var blob = new Blob([txt], {type:'text/plain'});
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'messages.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  loadMessages();
});
