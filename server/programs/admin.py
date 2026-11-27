from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import ProgramEnquiry


@admin.register(ProgramEnquiry)
class ProgramEnquiryAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "email",
        "phone",
        "program",
        "background",
        "preferred_date",
        "preferred_time",
        "created_at",
    )

    list_filter = (
        "program",
        "background",
        "created_at",
    )

    search_fields = (
        "name",
        "email",
        "phone",
    )

    ordering = ("-created_at",)