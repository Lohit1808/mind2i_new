# from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Course, CourseEnquiry


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "slug",
        "duration",
        "mode",
        "is_active",
        "created_at",
    )

    search_fields = (
        "title",
        "slug",
    )

    list_filter = (
        "is_active",
        "mode",
    )

    prepopulated_fields = {
        "slug": ("title",)
    }
@admin.register(CourseEnquiry)
class CourseEnquiryAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "email",
        "phone",
        "course",
        "enquiry_type",
        "preferred_date",
        "preferred_time",
        "created_at",
    )

    search_fields = (
        "name",
        "email",
        "phone",
        "course__title",
    )

    list_filter = (
        "enquiry_type",
        "course",
        "created_at",
    )

    readonly_fields = (
        "created_at",
    )