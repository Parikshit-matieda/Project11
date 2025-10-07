(function(){
  const listEl = document.getElementById('notes-list');
  const emptyEl = document.getElementById('notes-empty');
  const subjectFilter = document.getElementById('subject');
  const qInput = document.getElementById('q');
  const form = document.getElementById('note-form');
  const statusEl = document.getElementById('note-status');
  let allNotes = [];

  async function fetchNotes() {
    try {
      const params = new URLSearchParams();
      const subj = subjectFilter && subjectFilter.value ? subjectFilter.value : '';
      if (subj) params.set('subject', subj);
      const res = await fetch('php/notes.php' + (params.toString() ? ('?' + params.toString()) : ''));
      if (!res.ok) throw new Error('Failed to load notes');
      const data = await res.json();
      allNotes = Array.isArray(data) ? data : [];
      applyFilter();
    } catch (e) {
      console.error(e);
      listEl.innerHTML = '';
      emptyEl.style.display = 'block';
      emptyEl.textContent = 'Error loading notes.';
    }
  }

  function applyFilter() {
    const q = (qInput && qInput.value ? qInput.value : '').toLowerCase();
    const filtered = !q ? allNotes : allNotes.filter(n => {
      const t = (n.title || '').toLowerCase();
      const c = (n.content || '').toLowerCase();
      const s = (n.subject || '').toLowerCase();
      return t.includes(q) || c.includes(q) || s.includes(q);
    });
    renderNotes(filtered);
  }

  function renderNotes(notes) {
    listEl.innerHTML = '';
    if (!notes.length) {
      emptyEl.style.display = 'block';
      return;
    }
    emptyEl.style.display = 'none';
    for (const note of notes) {
      const li = document.createElement('li');
      li.className = 'course-item';
      li.innerHTML = `
        <div class="course-title">[${escapeHtml(note.subject)}] ${escapeHtml(note.title)}</div>
        <div class="course-desc">${escapeHtml(note.content)}</div>
        <div class="course-meta">Created: ${note.created_at ? new Date(note.created_at).toLocaleString() : '—'}</div>
      `;
      listEl.appendChild(li);
    }
  }

  function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      statusEl.textContent = 'Saving...';
      const subject = document.getElementById('note-subject').value;
      const title = document.getElementById('note-title').value.trim();
      const content = document.getElementById('note-content').value.trim();
      if (!title || !content) {
        statusEl.textContent = 'Title and content are required';
        return;
      }
      try {
        const res = await fetch('php/add_note.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subject, title, content })
        });
        const out = await res.json();
        if (res.ok && out && out.success) {
          statusEl.textContent = 'Saved!';
          form.reset();
          await fetchNotes();
        } else {
          statusEl.textContent = out.error || 'Error saving note';
        }
      } catch (_) {
        statusEl.textContent = 'Network or server error';
      }
    });
  }

  if (subjectFilter) subjectFilter.addEventListener('change', fetchNotes);
  if (qInput) qInput.addEventListener('input', applyFilter);

  fetchNotes();
})();



