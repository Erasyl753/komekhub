const STATUS_LABELS = {
    new: 'NEW',
    collected: 'COLLECTED',
    on_the_way: 'ON THE WAY',
    delivered: 'DELIVERED',
  };
  
  const board = document.getElementById('board');
  const form = document.getElementById('item-form');
  
  async function loadBoard() {
    const res = await fetch('/api/items');
    const items = await res.json();
    board.innerHTML = '';
  
    if (items.length === 0) {
      board.textContent = 'No requests or offers yet. Add the first one above.';
      return;
    }
    items.forEach((item) => board.appendChild(renderCard(item)));
  }
  
  function renderCard(item) {
    const card = document.createElement('div');
    card.className = 'card';
  
    const tags = document.createElement('div');
    const typeTag = document.createElement('span');
    typeTag.className = 'tag';
    typeTag.textContent = item.type.toUpperCase();
    tags.appendChild(typeTag);
    if (item.urgency === 'urgent') {
      const urgent = document.createElement('span');
      urgent.className = 'tag urgent';
      urgent.textContent = 'URGENT';
      tags.append(' ', urgent);
    }
    const status = document.createElement('span');
    status.className = 'tag';
    status.textContent = STATUS_LABELS[item.status];
    tags.append(' ', status);
  
    const title = document.createElement('h3');
    title.textContent = `${item.title} x${item.quantity}`;
  
    const place = document.createElement('div');
    place.textContent = item.location;
  
    card.append(tags, title, place);
  
    if (item.note) {
      const note = document.createElement('small');
      note.textContent = item.note;
      card.appendChild(note);
    }
  
    const actions = document.createElement('div');
    actions.className = 'actions';
    ['collected', 'on_the_way', 'delivered'].forEach((s) => {
      const btn = document.createElement('button');
      btn.textContent = STATUS_LABELS[s];
      btn.disabled = item.status === s;
      btn.addEventListener('click', () => setStatus(item.id, s));
      actions.appendChild(btn);
    });
    card.appendChild(actions);
    return card;
  }
  
  async function setStatus(id, status) {
    await fetch(`/api/status/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    loadBoard();
  }
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      alert(err.error || 'Something went wrong');
      return;
    }
    form.reset();
    loadBoard();
  });
  
  loadBoard();