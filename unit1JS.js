// FLASHCARDS
let currentIndex = 0;
let showDef = false;
shuffle(items);

function renderCard() {
  const inner = document.getElementById('flashcard-inner');
  const frontDiv = document.getElementById('flashcard-front');
  const backDiv = document.getElementById('flashcard-back');

  if (!items.length) {
    frontDiv.innerHTML = "<div class='small'>No items yet.</div>";
    backDiv.innerHTML = "";
    inner.classList.remove('flipped');
    return;
  }

  const item = items[currentIndex];

  frontDiv.innerHTML = `
    <div class="front">${item.word} (${item.pos})</div>
    <div class="small">Say the meaning and your own example before you show the answer.</div>
  `;

  backDiv.innerHTML = `
    <div class="front">${item.word} (${item.pos})</div>
    <div><strong>Meaning:</strong> ${item.definition}</div>
    <div><strong>Example:</strong> ${item.example}</div>
  `;

  if (showDef) {
    inner.classList.add('flipped');
  } else {
    inner.classList.remove('flipped');
  }
}

function showAnswer() {
  showDef = true;
  renderCard();
}

function nextCard() {
  if (!items.length) return;
  currentIndex = (currentIndex + 1) % items.length;
  showDef = false;
  renderCard();
}

renderCard();
