document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatBox = document.getElementById('chat-box');

  if (!chatForm || !chatInput || !chatBox) return;

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const message = chatInput.value.trim();
    if (!message) return; // Cegah pesan kosong atau sekadar spasi

    // 1. Tampilkan pesan user ke UI
    appendMessage('user', message);
    chatInput.value = '';

    // 2. Tampilkan indikator loading
    const loadingId = appendLoading();

    try {
      // 3. Kirim request ke backend POST /api/chat
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });

      const result = await response.json();
      removeLoading(loadingId);

      const replyMessage = result.data?.reply || result.reply;

      if (response.ok && replyMessage) {
        appendMessage('ai', replyMessage);
      } else {
        appendMessage('ai', result.message || 'Maaf, terjadi kesalahan saat memproses pertanyaan Anda.');
      }
    } catch (err) {
      console.error('Chat error:', err);
      removeLoading(loadingId);
      appendMessage('ai', 'Gagal terhubung ke server. Periksa koneksi Anda.');
    }
  });

  function appendMessage(sender, text) {
    const msgDiv = document.createElement('div');
    
    if (sender === 'user') {
      msgDiv.className = 'flex items-start justify-end gap-3';
      msgDiv.innerHTML = `
        <div class="bg-orange-500 text-white p-3.5 rounded-2xl rounded-tr-none max-w-[85%] leading-relaxed font-medium shadow-sm">
          ${escapeHTML(text)}
        </div>
      `;
    } else {
      msgDiv.className = 'flex items-start gap-3';
      msgDiv.innerHTML = `
        <div class="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-md shadow-orange-500/20">
          A
        </div>
        <div class="bg-white text-slate-800 p-4 rounded-2xl rounded-tl-xs border border-slate-200/80 shadow-sm max-w-[85%] leading-relaxed whitespace-pre-line">
          ${escapeHTML(text)}
        </div>
      `;
    }

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function appendLoading() {
    const id = 'loading-' + Date.now();
    const loadDiv = document.createElement('div');
    loadDiv.id = id;
    loadDiv.className = 'flex items-start gap-3';
    loadDiv.innerHTML = `
      <div class="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-md shadow-orange-500/20">
        A
      </div>
      <div class="bg-white text-slate-400 p-3.5 rounded-2xl rounded-tl-xs border border-slate-200/80 shadow-sm italic text-xs">
        Sedang mencari data...
      </div>
    `;
    chatBox.appendChild(loadDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return id;
  }

  function removeLoading(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }
});