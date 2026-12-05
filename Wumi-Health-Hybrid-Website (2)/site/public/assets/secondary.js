/* Contact prepares an email. Walkthrough requests use the existing public intake
   function only on the canonical production hosts. Previews prepare drafts. */
(() => {
  'use strict';
  const inbox = 'hello@wumihealth.com';
  const demoEndpoint = 'https://gqztkqgqqcboykoimwqv.supabase.co/functions/v1/submit-demo-request';
  const production = ['wumihealth.com', 'www.wumihealth.com'].includes(location.hostname);

  function setupForm(form) {
    const demo = form.dataset.inquiry === 'demo';
    const submit = form.querySelector('[data-submit]');
    const initialLabel = submit.firstChild;
    const idleLabel = initialLabel.textContent;
    const feedback = form.querySelector('[data-feedback]');
    const draftPanel = form.querySelector('[data-draft]');
    const draftText = draftPanel.querySelector('textarea');
    const emailLink = draftPanel.querySelector('[data-open-email]');
    const copy = draftPanel.querySelector('[data-copy]');
    const fields = form.querySelector('.sec-fields');
    let busy = false;
    let received = false;

    function refreshLabel() {
      initialLabel.textContent = demo && (!production || !navigator.onLine) ? 'Prepare walkthrough email' : idleLabel;
    }
    refreshLabel();
    if (demo) {
      const onConnectivityChange = () => { if (!busy && !received) refreshLabel(); };
      window.addEventListener('online', onConnectivityChange);
      window.addEventListener('offline', onConnectivityChange);
    }

    function announce(message, focus = true) {
      feedback.textContent = message;
      if (focus) feedback.focus();
    }

    function prepareDraft(data, message) {
      const subject = demo ? 'Wumi clinic walkthrough request' : 'Question for Wumi Health';
      const lines = [
        'Hello Wumi,', '',
        demo ? 'I’d like to arrange a clinic walkthrough.' : data.notes,
        '', 'Name: ' + data.name, 'Email: ' + data.email
      ];
      if (data.org) lines.push('Organization: ' + data.org);
      if (data.role) lines.push('My work: ' + data.role);
      if (demo && data.notes) lines.push('', 'What I’d like to see:', data.notes);
      const body = lines.join('\n');
      draftText.value = 'To: ' + inbox + '\nSubject: ' + subject + '\n\n' + body;
      const link = 'mailto:' + inbox + '?subject=' + encodeURIComponent(subject);
      const full = link + '&body=' + encodeURIComponent(body);
      // Some mail apps cut or refuse a link past about 2,000 characters. The draft box still holds the whole message.
      const long = full.length > 1900;
      emailLink.href = long ? link : full;
      draftPanel.hidden = false;
      announce(message + (long ? ' Your message is long, so copy the draft into the email.' : ''));
    }

    function resetFeedback(event) {
      event.target.setCustomValidity?.('');
      feedback.textContent = '';
      draftPanel.hidden = true;
      if (received) {
        received = false;
        submit.disabled = false;
        refreshLabel();
      }
    }
    fields.addEventListener('input', resetFeedback);

    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(draftText.value);
        announce('Draft copied. Paste it into your email app to send.', false);
      } catch {
        draftText.focus();
        draftText.select();
        announce('The draft is selected. Use your device’s Copy command.', false);
      }
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (busy || received) return;
      const data = Object.fromEntries(new FormData(form));
      for (const field of fields.querySelectorAll('input,textarea,select')) {
        data[field.name] = field.value.trim();
        if (field.required && !data[field.name]) {
          field.setCustomValidity('Please complete this field.');
          field.reportValidity();
          return;
        }
      }
      if (!form.reportValidity()) return;
      if (!demo) {
        prepareDraft(data, 'Your draft is ready. Open your email app to review and send it.');
        return;
      }
      if (!production || !navigator.onLine) {
        const context = !production ? 'This preview prepares an email draft.' : 'You’re offline. Your draft is ready.';
        prepareDraft(data, context + ' Open your email app to send the request.');
        return;
      }

      busy = true;
      submit.disabled = true;
      initialLabel.textContent = 'Sending request';
      // Keep the request snapshot and displayed fields consistent until the server responds.
      for (const field of fields.querySelectorAll('input,textarea,select')) field.readOnly = true;
      draftPanel.hidden = true;
      announce('Sending your walkthrough request…', false);
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 12000);
      try {
        const response = await fetch(demoEndpoint, {
          method:'POST',
          headers:{ 'Content-Type':'application/json' },
          body:JSON.stringify({ name:data.name, email:data.email, org:data.org, notes:data.notes }),
          signal:controller.signal,
          credentials:'omit'
        });
        const result = await response.json();
        if (!response.ok || result.ok !== true || !result.request_id) throw new Error('Unconfirmed response');
        received = true;
        initialLabel.textContent = 'Request received';
        announce('Wumi received your request. The team can now contact you at ' + data.email + ' to arrange a time.');
      } catch {
        prepareDraft(data, 'We couldn’t confirm receipt. Your details are still here. You can retry or email the draft to Wumi.');
      } finally {
        window.clearTimeout(timeout);
        busy = false;
        for (const field of fields.querySelectorAll('input,textarea,select')) field.readOnly = false;
        submit.disabled = received;
        if (!received) refreshLabel();
      }
    });
  }
  document.querySelectorAll('form[data-inquiry]').forEach(setupForm);
  const sample = document.querySelector('#sample [data-product-demo]');
  document.querySelectorAll('.sec-agenda [data-workspace]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const tab = sample?.querySelector('[data-wd-view="' + link.dataset.workspace + '"]');
      if (tab) {
        tab.click();
        requestAnimationFrame(() => tab.focus({preventScroll:true}));
      }
    });
  });
})();
