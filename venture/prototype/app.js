(function () {
  'use strict';

  var Flow = window.PrototypeFlow;
  var chatEl = document.getElementById('chat');
  var composerEl = document.getElementById('composer');
  var lightbox = document.getElementById('lightbox');
  var lightboxClose = document.getElementById('lightbox-close');

  if (!Flow) {
    chatEl.textContent = 'Flow load nahi hua.';
    return;
  }

  var nextId = 1;
  var flowState = Flow.createState();
  var editingLineId = null;
  var busy = false;
  var messages = createInitialMessages();

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(number) {
    return number < 10 ? '0' + number : String(number);
  }

  function timeNow() {
    var d = new Date();
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function createInitialMessages() {
    return [
      {
        id: nextId++,
        from: 'bot',
        type: 'text',
        text: 'Assalam-o-Alaikum! Main Namoona Daftar hoon. Neeche "Bill ki tasveer bhejein" dabayein — main bill parh kar list banaunga. Phir aap har line check kar ke sahi ya badal sakte hain.',
        time: timeNow()
      },
      {
        id: nextId++,
        from: 'bot',
        type: 'text',
        text: 'Yeh sirf namoona data hai — koi asli bill, dawai ya dukan ka record nahi.',
        time: timeNow()
      }
    ];
  }

  function bubbleWrap(direction, inner, time) {
    var rowClass = direction === 'me' ? 'out' : 'in';
    var bubbleClass = direction === 'me' ? 'me-bubble' : 'bot-bubble';
    var ticks = direction === 'me' ? '<span class="ticks" aria-hidden="true">✓✓</span>' : '';
    var meta = '<div class="bubble-meta"><span>' + escapeHtml(time) + '</span>' + ticks + '</div>';
    return '<div class="msg-row ' + rowClass + '"><div class="bubble ' + bubbleClass + '">' + inner + meta + '</div></div>';
  }

  function daysLabel(days) {
    if (days < 0) {
      return 'Expiry ho chuki hai';
    }
    if (days === 0) {
      return 'Aaj expiry hai';
    }
    return days + ' din baqi';
  }

  function renderReviewBubble(message) {
    var active = flowState.stage === 'awaiting-confirm';
    var linesHtml = flowState.lines.map(function (line, index) {
      var isEditing = active && editingLineId === line.lineId;
      var body = '';

      if (isEditing) {
        body = '<form class="edit-form" data-line-id="' + escapeHtml(line.lineId) + '">'
          + '<label>Dawa ka naam<input name="medicine" type="text" value="' + escapeHtml(line.medicine) + '" autocomplete="off" required></label>'
          + '<label>Batch<input name="batch" type="text" value="' + escapeHtml(line.batch) + '" autocomplete="off" required></label>'
          + '<div class="form-row">'
          + '<label>Expiry (MM-YYYY)<input name="expiry" type="text" inputmode="numeric" maxlength="7" value="' + escapeHtml(line.expiry) + '" autocomplete="off" required></label>'
          + '<label>Tadad<input name="qty" type="number" inputmode="numeric" min="1" step="1" value="' + escapeHtml(line.qty) + '" required></label>'
          + '</div>'
          + '<p class="form-error" hidden></p>'
          + '<div class="form-actions">'
          + '<button type="submit" class="btn primary">Mehfooz karein</button>'
          + '<button type="button" class="btn ghost" data-action="cancel-edit">Wapas</button>'
          + '</div>'
          + '</form>';
      } else {
        body = '<div class="line-row">'
          + '<div class="line-info"><span class="line-num">' + (index + 1) + '.</span> '
          + '<strong>' + escapeHtml(line.medicine) + '</strong>'
          + '<div class="line-meta">Batch: ' + escapeHtml(line.batch)
          + ' · Expiry: ' + escapeHtml(line.expiry)
          + ' · Tadad: ' + escapeHtml(line.qty) + '</div>'
          + '</div>'
          + (active
            ? '<button type="button" class="btn small" data-action="edit" data-line-id="' + escapeHtml(line.lineId) + '">Badlein</button>'
            : '')
          + '</div>';
      }

      return '<li class="line-item' + (isEditing ? ' is-editing' : '') + '">' + body + '</li>';
    }).join('');

    var footer = '';
    if (active) {
      if (editingLineId) {
        footer = '<p class="review-note">Pehle khuli hui line mehfooz karein ya "Wapas" dabayein.</p>';
      } else {
        footer = '<button type="button" class="btn primary full" data-action="confirm">Sab sahi hai, ledger update karein</button>';
      }
    } else {
      footer = '<p class="review-note done-note">Yeh list manzoor ho gayi.</p>';
    }

    var inner = '<div class="card">'
      + '<div class="card-title">Bill se parhi gayi list</div>'
      + '<p class="card-hint">Har line check karein. Kisi mein ghalti ho to "Badlein" dabayein.</p>'
      + '<ol class="line-list">' + linesHtml + '</ol>'
      + footer
      + '</div>';

    return bubbleWrap('bot', inner, message.time);
  }

  function renderLedgerEntry(entry) {
    var badgeClass = entry.flagged ? 'days-badge warn' : 'days-badge';
    return '<li class="ledger-item' + (entry.flagged ? ' flagged' : '') + '">'
      + '<div class="ledger-main"><strong>' + escapeHtml(entry.medicine) + '</strong>'
      + '<span class="' + badgeClass + '">' + escapeHtml(daysLabel(entry.daysLeft)) + '</span></div>'
      + '<div class="line-meta">Batch: ' + escapeHtml(entry.batch)
      + ' · Expiry: ' + escapeHtml(entry.expiry)
      + ' · Tadad: ' + escapeHtml(entry.qty) + '</div>'
      + '</li>';
  }

  function renderLedgerBubble(message) {
    var groups = Flow.ledgerGroups(message.ledger || []);
    var flaggedHtml = groups.flagged.length
      ? '<ul class="ledger-list">' + groups.flagged.map(renderLedgerEntry).join('') + '</ul>'
      : '<p class="ledger-empty">90 din ke andar koi dawa nahi.</p>';
    var normalHtml = groups.normal.length
      ? '<ul class="ledger-list">' + groups.normal.map(renderLedgerEntry).join('') + '</ul>'
      : '<p class="ledger-empty">Baaki koi stock nahi.</p>';

    var inner = '<div class="card">'
      + '<div class="card-title">Shukriya! Ledger update ho gaya</div>'
      + '<div class="ledger-section flagged-section">'
      + '<div class="section-heading">90 din ke andar khatam hone wali dawaiyan</div>'
      + flaggedHtml
      + '</div>'
      + '<div class="ledger-section">'
      + '<div class="section-heading">Baaki stock</div>'
      + normalHtml
      + '</div>'
      + '<p class="card-hint">Yeh sirf namoona ledger hai — koi asli record nahi.</p>'
      + '</div>';

    return bubbleWrap('bot', inner, message.time);
  }

  function renderMessage(message) {
    if (message.type === 'typing') {
      return bubbleWrap(
        'bot',
        '<div class="typing" aria-label="Daftar likh raha hai"><span></span><span></span><span></span></div>',
        message.time
      );
    }
    if (message.type === 'photo') {
      var photoInner = '<button type="button" class="photo-btn" data-action="zoom" aria-label="Namoona bill ki tasveer bara karein">'
        + '<img src="bill-photo.svg" alt="Namoona bill ki tasveer">'
        + '</button>';
      return bubbleWrap('me', photoInner, message.time);
    }
    if (message.type === 'review') {
      return renderReviewBubble(message);
    }
    if (message.type === 'ledger') {
      return renderLedgerBubble(message);
    }
    return bubbleWrap(message.from, '<p class="msg-text">' + escapeHtml(message.text) + '</p>', message.time);
  }

  function renderComposer() {
    if (flowState.stage === 'start') {
      composerEl.innerHTML = '<button type="button" class="send-btn" data-composer="send"'
        + (busy ? ' disabled' : '')
        + '><span aria-hidden="true">📷</span> Bill ki tasveer bhejein</button>'
        + '<p class="composer-note">Namoona bill — sirf test ke liye</p>';
      return;
    }
    if (flowState.stage === 'awaiting-confirm') {
      var waitText = busy
        ? 'Daftar bill parh raha hai...'
        : 'List upar check karein. Sahi ho to “Sab sahi hai” dabayein, ya kisi line par “Badlein” dabayein.';
      composerEl.innerHTML = '<div class="composer-wait">' + waitText + '</div>';
      return;
    }
    composerEl.innerHTML = '<button type="button" class="send-btn" data-composer="reset">Naya bill shuru karein</button>'
      + '<p class="composer-note">Agla namoona bill — wahi 90 din ka test</p>';
  }

  function render() {
    chatEl.innerHTML = messages.map(renderMessage).join('');
    renderComposer();
    chatEl.scrollTop = chatEl.scrollHeight;
  }

  function sendBill() {
    if (busy || flowState.stage !== 'start') {
      return;
    }
    busy = true;
    flowState = Flow.sendBill(flowState);
    messages.push({ id: nextId++, from: 'me', type: 'photo', time: timeNow() });
    var typingId = nextId++;
    messages.push({ id: typingId, from: 'bot', type: 'typing', time: timeNow() });
    render();

    window.setTimeout(function () {
      messages = messages.filter(function (message) { return message.id !== typingId; });
      messages.push({ id: nextId++, from: 'bot', type: 'review', time: timeNow() });
      busy = false;
      render();
    }, 700);
  }

  function confirmBill() {
    if (flowState.stage !== 'awaiting-confirm' || editingLineId) {
      return;
    }
    flowState = Flow.confirmBill(flowState);
    messages.push({ id: nextId++, from: 'bot', type: 'ledger', ledger: flowState.ledger, time: timeNow() });
    render();
  }

  function resetPrototype() {
    flowState = Flow.reset();
    editingLineId = null;
    busy = false;
    messages = createInitialMessages();
    render();
  }

  function openLightbox() {
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
  }

  composerEl.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-composer]');
    if (!button || button.disabled) {
      return;
    }
    var action = button.getAttribute('data-composer');
    if (action === 'send') {
      sendBill();
    } else if (action === 'reset') {
      resetPrototype();
    }
  });

  chatEl.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-action]');
    if (!trigger) {
      return;
    }
    var action = trigger.getAttribute('data-action');
    if (action === 'zoom') {
      openLightbox();
    } else if (action === 'edit') {
      editingLineId = trigger.getAttribute('data-line-id');
      render();
    } else if (action === 'cancel-edit') {
      editingLineId = null;
      render();
    } else if (action === 'confirm') {
      confirmBill();
    }
  });

  chatEl.addEventListener('submit', function (event) {
    var form = event.target.closest('form.edit-form');
    if (!form) {
      return;
    }
    event.preventDefault();
    if (flowState.stage !== 'awaiting-confirm') {
      return;
    }
    var lineId = form.getAttribute('data-line-id');
    var patch = {
      medicine: form.elements.medicine.value,
      batch: form.elements.batch.value,
      expiry: form.elements.expiry.value,
      qty: form.elements.qty.value
    };
    var error = Flow.validateLine(patch);
    var errorEl = form.querySelector('.form-error');
    if (error) {
      if (errorEl) {
        errorEl.textContent = error;
        errorEl.hidden = false;
      }
      return;
    }
    flowState = Flow.editLine(flowState, lineId, patch);
    editingLineId = null;
    render();
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !lightbox.hidden) {
      closeLightbox();
    }
  });

  render();
})();
