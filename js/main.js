let bootstrap = null;
try {
  bootstrap = await import('https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js');
} catch (error) {
  // The native HTML fallback supports local previewing without the bundle.
}

const root = document.documentElement;
const frameworkStyle = document.getElementById('bootstrap-css');
if (frameworkStyle && frameworkStyle.sheet) root.classList.add('bootstrap-ready');
const saved = new Set();
try {
  const stored = JSON.parse(localStorage.getItem('trini-kitchen-saved') || '[]');
  if (Array.isArray(stored)) stored.filter(id => recipes.some(recipe => recipe.id === id)).forEach(id => saved.add(id));
} catch (error) { /* Saving is optional when storage is unavailable. */ }

// Save a preference when the browser allows local storage.
function storePreference(key, value) {
  try { localStorage.setItem(key, value); } catch (error) { /* Keep the current page working. */ }
}

// Update the theme and its accessible button state.
function setTheme(theme) {
  root.setAttribute('data-bs-theme', theme);
  const button = document.getElementById('theme-toggle');
  button.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  button.setAttribute('aria-pressed', String(theme === 'dark'));
  storePreference('trini-kitchen-theme', theme);
}

// Synchronize the saved count and every save button.
function updateSaved() {
  document.getElementById('saved-count').textContent = saved.size;
  document.querySelectorAll('[data-save]').forEach(button => {
    const active = saved.has(button.dataset.save);
    button.textContent = active ? 'Saved' : 'Save';
    button.classList.toggle('btn-solid', active);
    button.classList.toggle('btn-outline', !active);
    button.setAttribute('aria-pressed', String(active));
    const recipe = recipes.find(item => item.id === button.dataset.save);
    if (recipe) button.setAttribute('aria-label', `${active ? 'Unsave' : 'Save'} ${recipe.title}`);
  });
  storePreference('trini-kitchen-saved', JSON.stringify([...saved]));
}

// Attach the same saving behaviour to each recipe button.
function bindSaveButtons() {
  document.querySelectorAll('[data-save]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.save;
      if (saved.has(id)) saved.delete(id);
      else saved.add(id);
      updateSaved();
    });
  });
}

// Render the catalogue from the local recipe array.
function renderCards() {
  const list = document.getElementById('recipe-list');
  if (!list) return;
  list.innerHTML = recipes.map(recipe => `
    <div class="col-12 md:col-6 lg:col-3">
      <article class="card recipe-card">
        <img class="card-img-top" src="${recipe.image}" alt="${recipe.alt}" width="560" height="290">
        <div class="card-body">
          <p class="category">${recipe.category}</p><h3>${recipe.title}</h3>
          <p>${recipe.description}</p>
          <div class="card-meta"><span>${recipe.minutes} min</span><span>Est. ${recipe.cost} CAD</span></div>
          <div class="card-actions"><a class="btn-solid theme-primary" href="detail.html?id=${recipe.id}" aria-label="Details for ${recipe.title}">Details</a><button type="button" class="btn-outline theme-primary" data-save="${recipe.id}" aria-pressed="false" aria-label="Save ${recipe.title}">Save</button></div>
        </div>
      </article>
    </div>`).join('');
}

// Use the query parameter to display one recipe and its instructions.
function renderDetail() {
  const panel = document.getElementById('recipe-detail');
  if (!panel) return;
  const id = new URLSearchParams(location.search).get('id');
  const recipe = recipes.find(item => item.id === id) || recipes[0];
  document.title = `${recipe.title} | A Taste of Trinidad`;
  panel.innerHTML = `<section class="page-intro"><p class="eyebrow">${recipe.category}</p><h1>${recipe.title}</h1><p class="lead">${recipe.description}</p></section>
    <div class="row g-3"><section class="col-12 md:col-8"><img class="detail-image" src="${recipe.image}" alt="${recipe.alt}" width="560" height="290"><h2>Ingredients</h2><ul>${recipe.ingredients.map(item => `<li>${item}</li>`).join('')}</ul><h2>Preparation</h2><ol>${recipe.steps.slice(0,2).map(step => `<li>${step}</li>`).join('')}</ol><ol id="extra-steps" start="3" hidden>${recipe.steps.slice(2).map(step => `<li>${step}</li>`).join('')}</ol><button id="read-more" class="btn-outline theme-primary" type="button" aria-expanded="false" aria-controls="extra-steps">Read more</button><h2 class="faq-heading">Frequently asked questions</h2><div class="accordion"><details class="accordion-item" name="recipe-faq"><summary class="accordion-header">Can I change the ingredients?</summary><div class="accordion-body">Yes. Use ingredients you have available and account for any allergies.</div></details><details class="accordion-item" name="recipe-faq"><summary class="accordion-header">Is the price exact?</summary><div class="accordion-body">No. Costs are rough Canadian dollar estimates for the full recipe and depend on the grocery store and portion sizes.</div></details></div></section>
    <aside class="col-12 md:col-4"><div class="side-panel"><h2>At a glance</h2><dl class="recipe-stats"><div><dt>Time</dt><dd>${recipe.minutes} min</dd></div><div><dt>Cost estimate</dt><dd>${recipe.cost} CAD</dd></div><div><dt>Yield</dt><dd>${recipe.servings}</dd></div><div><dt>Difficulty</dt><dd>Easy</dd></div></dl><button type="button" class="btn-outline theme-primary" data-save="${recipe.id}" aria-pressed="false">Save</button></div></aside></div>`;
  const button = document.getElementById('read-more');
  const extra = document.getElementById('extra-steps');
  button.addEventListener('click', () => {
    extra.hidden = !extra.hidden;
    button.textContent = extra.hidden ? 'Read more' : 'Show less';
    button.setAttribute('aria-expanded', String(!extra.hidden));
  });
}

// Update the character count and show a local form confirmation.
function setupContact() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const message = document.getElementById('message');
  const counter = document.getElementById('message-count');
  const confirmation = document.getElementById('confirmation');
  message.addEventListener('input', () => {
    counter.textContent = `${message.value.length} / 300 characters`;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (bootstrap && bootstrap.Dialog) {
      bootstrap.Dialog.getOrCreateInstance(confirmation).show();
    } else { confirmation.showModal(); }
    form.reset();
    counter.textContent = '0 / 300 characters';
  });
}

// Allow native dialogs to work during a preview without the course bundle.
function setupPreviewDialogs() {
  if (bootstrap && bootstrap.Drawer && bootstrap.Dialog) return;
  document.querySelectorAll('[data-bs-toggle="drawer"]').forEach(button => {
    button.addEventListener('click', () => document.querySelector(button.dataset.bsTarget).showModal());
  });
  document.querySelectorAll('[data-bs-dismiss]').forEach(button => {
    button.addEventListener('click', () => button.closest('dialog').close());
  });
}

let initialTheme = 'light';
try { if (localStorage.getItem('trini-kitchen-theme') === 'dark') initialTheme = 'dark'; } catch (error) { /* Use light mode. */ }
setTheme(initialTheme);
document.getElementById('theme-toggle').addEventListener('click', () => {
  setTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
});
renderCards();
renderDetail();
bindSaveButtons();
updateSaved();
setupContact();
setupPreviewDialogs();