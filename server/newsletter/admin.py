
from django.contrib import admin
from .models import (
    Article,
    ArticleSource,
    Category,
    NewsletterSubscriber,
    Tag,
)


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "is_active", "created_at")
    list_filter = ("is_active",)
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}


class ArticleSourceInline(admin.TabularInline):
    model = ArticleSource
    extra = 1


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "category",
        "author",
        "status",
        "is_featured",
        "published_at",
    )

    list_filter = (
        "status",
        "category",
        "is_featured",
        "created_at",
    )

    search_fields = ("title", "summary", "content")
    prepopulated_fields = {"slug": ("title",)}
    filter_horizontal = ("tags",)
    readonly_fields = ("created_at", "updated_at")
    inlines = [ArticleSourceInline]

    fieldsets = (
        ("Article Content", {
            "fields": (
                "title",
                "slug",
                "summary",
                "content",
                "cover_image",
            )
        }),
        ("Classification", {
            "fields": ("category", "tags", "author")
        }),
        ("Publishing", {
            "fields": (
                "status",
                "is_featured",
                "scheduled_at",
                "published_at",
            )
        }),
        ("Timestamps", {
            "fields": ("created_at", "updated_at"),
        }),
    )


@admin.register(NewsletterSubscriber)
class NewsletterSubscriberAdmin(admin.ModelAdmin):
    list_display = ("email", "is_active", "subscribed_at")
    list_filter = ("is_active", "subscribed_at")
    search_fields = ("email",)
    readonly_fields = ("subscribed_at", "updated_at")
