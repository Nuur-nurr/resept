document.addEventListener('DOMContentLoaded', () => {
  const authForm = document.getElementById('auth-form');
  const authMessage = document.getElementById('auth-message');
  if (authForm && authMessage) {
    authForm.addEventListener('submit', (event) => {
      const username = authForm.querySelector('input[name="username"]');
      if (username && username.value.trim().length < 3) {
        event.preventDefault();
        authMessage.textContent = 'Username must be at least 3 characters long.';
        authMessage.style.color = 'crimson';
      }
    });
  }

  const recipeForm = document.getElementById('recipe-form');
  const recipeMessage = document.getElementById('form-message');
  if (recipeForm && recipeMessage) {
    recipeForm.addEventListener('submit', (event) => {
      const title = recipeForm.querySelector('input[name="title"]');
      if (title && !title.value.trim()) {
        event.preventDefault();
        recipeMessage.textContent = 'Please add a recipe title.';
        recipeMessage.style.color = 'crimson';
      }
    });
  }
});
