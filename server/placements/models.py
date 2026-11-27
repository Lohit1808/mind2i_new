from django.db import models


class PlacementReview(models.Model):

    name = models.CharField(
        max_length=150
    )

    photo = models.ImageField(
        upload_to="placements/reviews/",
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

    review = models.TextField()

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
        return f"{self.name} - {self.company_name}"