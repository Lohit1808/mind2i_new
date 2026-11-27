from django.db import models


class Course(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    short_description = models.TextField(blank=True)
    description = models.TextField(blank=True)

    duration = models.CharField(max_length=100, blank=True)
    mode = models.CharField(max_length=100, blank=True)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["title"]

    def __str__(self):
        return self.title


class CourseEnquiry(models.Model):

    ENQUIRY_TYPES = [
        ("demo", "Free Demo"),
        ("counsellor", "Talk to Counsellor"),
    ]

    name = models.CharField(max_length=100)

    email = models.EmailField()

    phone = models.CharField(max_length=15)

    course = models.ForeignKey(
        Course,
        on_delete=models.CASCADE,
        related_name="enquiries"
    )

    enquiry_type = models.CharField(
        max_length=20,
        choices=ENQUIRY_TYPES
    )

    preferred_date = models.DateField(
        null=True,
        blank=True
    )

    preferred_time = models.TimeField(
        null=True,
        blank=True
    )

    message = models.TextField(
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.course.title}"