from django.contrib import admin
from .models import Recipe


@admin.register(Recipe)
class RecipeAdmin(admin.ModelAdmin):
    list_display = ('title', 'created_by', 'is_featured', 'created_at')
    search_fields = ('title', 'description')
    list_filter = ('is_featured', 'created_at')
