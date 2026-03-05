# Dessert Recipes (Django)

A simple Django website for sharing dessert recipes.

## Features
- Django project with 2 apps: `recipes` and `accounts`
- Homepage with responsive card layout
- Base template with shared header/footer and template inheritance
- Recipe list and recipe detail pages
- User registration/login/logout
- Logged-in username shown in navigation
- Recipe image uploads to `media/recipes/`
- JavaScript form validation (auth + recipe form)
- CSS animation on homepage hero section

## Run locally
1. Install dependencies:
   ```bash
   pip install django pillow
   ```
2. Run migrations:
   ```bash
   python manage.py migrate
   ```
3. Create a superuser (optional):
   ```bash
   python manage.py createsuperuser
   ```
4. Start server:
   ```bash
   python manage.py runserver
   ```

Then open http://127.0.0.1:8000/
