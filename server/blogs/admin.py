from django.contrib import admin
from .models import Blog, BlogCategory, CareerGoal, NewsletterSubscriber
from .email_notifications import send_new_blog_notification

@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "slug",
        "created_at",
    )

    search_fields = (
        "name",
        "description",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }


@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "category",
        "status",
        "is_featured",
        "is_trending",
        "views",
        "published_at",
        "created_at",
    )

    list_filter = (
        "status",
        "category",
        "is_featured",
        "is_trending",
    )

    search_fields = (
        "title",
        "description",
        "content",
        "author",
    )

    prepopulated_fields = {
        "slug": ("title",)
    }

    ordering = (
        "-published_at",
        "-created_at",
    )

    readonly_fields = (
        "views",
        "created_at",
        "updated_at",
    )

    def save_model(self, request, obj, form, change):
        """
        Send newsletter notification only when
        a blog changes from Draft → Published.
        """

        was_published = False

        if change:
            old_obj = Blog.objects.get(pk=obj.pk)

            was_published = (
                old_obj.status == Blog.Status.PUBLISHED
            )

        # Save the blog using Django's normal admin behavior
        super().save_model(request, obj, form, change)

        is_now_published = (
            obj.status == Blog.Status.PUBLISHED
        )

        # Only notify when:
        # Draft → Published
        if not was_published and is_now_published:
            send_new_blog_notification(obj)


@admin.register(CareerGoal)
class CareerGoalAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "is_active",
        "order",
        "created_at",
    )

    list_filter = (
        "is_active",
    )

    search_fields = (
        "title",
        "description",
    )

    ordering = (
        "order",
    )

@admin.register(NewsletterSubscriber)
class NewsletterSubscriberAdmin(admin.ModelAdmin):
    list_display = ("email", "is_active", "subscribed_at")
    list_filter = ("is_active",)
    search_fields = ("email",)
    ordering = ("-subscribed_at",)