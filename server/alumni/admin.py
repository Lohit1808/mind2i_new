from django.contrib import admin
from .models import AlumniReview


@admin.register(AlumniReview)
class AlumniReviewAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "content_type",
        "company_name",
        "rating",
        "published",
        "created_at",
    )

    list_filter = (
        "content_type",
        "published",
        "rating",
    )

    search_fields = (
        "name",
        "email",
        "company_name",
        "designation",
        "review",
    )

    ordering = ("-created_at",)