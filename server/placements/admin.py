from django.contrib import admin

from .models import PlacementReview


@admin.register(PlacementReview)
class PlacementReviewAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "designation",
        "company_name",
        "published",
        "created_at",
    )

    list_filter = (
        "published",
    )

    search_fields = (
        "name",
        "designation",
        "company_name",
        "review",
    )

    ordering = (
        "-created_at",
    )