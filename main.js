const card = document.querySelector('.card');
const envelope = document.querySelector('.envelope');
const replay = document.querySelector('.replay');
const scene = document.querySelector('.scene');
const choices = [...document.querySelectorAll('.flower-choice')];
const reasonCard = document.querySelector('.reason-card');
const finalButton = document.querySelector('.final-button');
const finalScreen = document.querySelector('.final-screen');
const finalRestart = document.querySelector('.final-restart');
const reasonText = document.querySelector('.reason-text');
const reasons = {
  1: 'You support me and those around you.',
  2: "You are always curious about what I’m doing while letting me learn from it.",
  3: 'You go to AJR with me and are constantly open to my interests.',
  4: 'You shoulder so much but carry it so well, keeping me inspired.',
  5: 'You listen to all my words individually.',
  6: 'You have shown me what it is to be loved. <3',
};

function setOpen(isOpen) {
  card.classList.toggle('is-open', isOpen);
  card.setAttribute('aria-expanded', String(isOpen));
  card.setAttribute('aria-label', isOpen ? 'Close the card' : 'Open the card');
}

function revealCard() {
  scene.classList.add('is-revealed');
  envelope.setAttribute('aria-hidden', 'true');
  envelope.tabIndex = -1;
  window.setTimeout(() => card.focus(), 920);
}

function resetExperience() {
  setOpen(false);
  scene.classList.remove('is-revealed');
  card.classList.remove('bloomed-1', 'bloomed-2', 'bloomed-3', 'bloomed-4', 'bloomed-5', 'bloomed-6', 'has-reason');
  card.classList.remove('bouquet-complete');
  scene.classList.remove('show-final');
  finalScreen.setAttribute('aria-hidden', 'true');
  choices.forEach((choice) => { choice.disabled = false; choice.removeAttribute('aria-pressed'); });
  reasonText.textContent = 'Place holder text';
  envelope.removeAttribute('aria-hidden');
  envelope.tabIndex = 0;
  envelope.focus();
}

envelope.addEventListener('click', revealCard);
card.addEventListener('click', () => setOpen(!card.classList.contains('is-open')));
card.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest('.flower-choice')) {
    event.preventDefault();
    setOpen(!card.classList.contains('is-open'));
  }
});
replay.addEventListener('click', resetExperience);

choices.forEach((choice) => {
  choice.addEventListener('click', (event) => {
    event.stopPropagation();
    if (!card.classList.contains('is-open') || choice.disabled) return;
    const bloom = choice.dataset.bloom;
    card.classList.add(`bloomed-${bloom}`, 'has-reason');
    choice.disabled = true;
    choice.setAttribute('aria-pressed', 'true');
    reasonCard.classList.remove('is-new');
    void reasonCard.offsetWidth;
    reasonCard.classList.add('is-new');
    reasonText.textContent = reasons[bloom];
    if (choices.every((item) => item.disabled)) card.classList.add('bouquet-complete');
  });
});

finalButton.addEventListener('click', (event) => {
  event.stopPropagation();
  scene.classList.add('show-final');
  finalScreen.setAttribute('aria-hidden', 'false');
  finalRestart.focus();
});
finalRestart.addEventListener('click', resetExperience);
