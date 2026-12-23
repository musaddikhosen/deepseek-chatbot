const chatEl   = document.getElementById('chat');
const formEl   = document.getElementById('form');
const inputEl  = document.getElementById('input');
const sendBtn  = document.getElementById('send');
const clearBtn = document.getElementById('clear');

let history = [];
let busy = false;

function addMessage(role, text = '') {
  const el = document.createElement('div');
  el.className = `msg ${role}`;
  el.textContent = text;
  chatEl.appendChild(el);
  chatEl.scrollTop = chatEl.scrollHeight;
  return el;
}

function autoResize() {
  inputEl.style.height = 'auto';
  inputEl.style.height = Math.min(inputEl.scrollHeight, 160) + 'px';
}

inputEl.addEventListener('input', autoResize);
inputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    formEl.requestSubmit();
  }
});

clearBtn.addEventListener('click', () => {
  history = [];
  chatEl.innerHTML = '';
});

formEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text || busy) return;

  inputEl.value = '';
  autoResize();
  busy = true;
  sendBtn.disabled = true;

  addMessage('user', text);
  history.push({ role: 'user', content: text });

  const assistantEl = addMessage('assistant', '');
  assistantEl.classList.add('typing');

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(err || `HTTP ${res.status}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let full = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      let nl;
      while ((nl = buffer.indexOf('\n')) !== -1) {
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);

        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (payload === '[DONE]' || !payload) continue;

        try {
          const json = JSON.parse(payload);
          const delta = json.choices?.[0]?.delta?.content ?? '';
          if (delta) {
            full += delta;
            assistantEl.textContent = full;
            chatEl.scrollTop = chatEl.scrollHeight;
          }
        } catch { /* partial chunk, ignore */ }
      }
    }

    assistantEl.classList.remove('typing');
    history.push({ role: 'assistant', content: full });
  } catch (err) {
    assistantEl.classList.remove('typing');
    assistantEl.classList.add('error');
    assistantEl.textContent = `⚠️ Error: ${err.message}`;
  } finally {
    busy = false;
    sendBtn.disabled = false;
    inputEl.focus();
  }
});
