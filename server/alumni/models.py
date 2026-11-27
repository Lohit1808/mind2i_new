from django.db import models


class AlumniReview(models.Model):

    CONTENT_TYPE_CHOICES = [
        ("linkedin", "LinkedIn Review"),
        ("google", "Google Review"),
        ("youtube", "YouTube Review"),
        ("community", "Community Review"),
        ("course", "Course Review"),
        ("words", "Words from Alumni"),
    ]

    name = models.CharField(max_length=150)

    email = models.EmailField(
        blank=True,
        null=True
    )

    photo = models.ImageField(
        upload_to="alumni/", 
        blank=True,
        null=True
    )

    designation = models.CharField(
        max_length=150,
        blank=True
    )

    company_name = models.CharField(
        max_length=150,
        blank=True
    )

    content_type = models.CharField(
        max_length=20,
        choices=CONTENT_TYPE_CHOICES
    )

    review = models.TextField()

    rating = models.PositiveSmallIntegerField(
        blank=True,
        null=True
    )

    course = models.CharField(
        max_length=150,
        blank=True
    )

    linkedin_url = models.URLField(
        blank=True
    )

    youtube_url = models.URLField(
        blank=True
    )

    published = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return f"{self.name} - {self.get_content_type_display()}"