from django.db import models


class ProgramEnquiry(models.Model):

    PROGRAM_CHOICES = [
        ("corporate_pro", "Corporate Pro"),
        ("industry_pro", "Industry Pro"),
        ("student_pro", "Student Pro"),
    ]

    BACKGROUND_CHOICES = [
        # Corporate Pro
        ("btech_cs_it", "B.Tech / B.E. — CS / IT"),
        ("btech_other", "B.Tech / B.E. — Other Branch"),
        ("bca", "BCA"),
        ("bsc", "B.Sc (Math / Physics / Stats)"),
        ("bba_bcom_arts", "BBA / B.Com / Arts"),
        ("other_degree", "Other Degree"),

        # Industry Pro
        ("it_support", "IT — Support / Testing / Operations"),
        ("it_developer", "IT — Developer (looking to upskill to AI)"),
        ("non_it", "Non-IT Professional (finance, HR, marketing etc.)"),
        ("career_break", "Career Break / Returning to work"),
        ("other", "Other"),

         # Student Pro
        ("post12th", "Post 12th / Pre-University"),
        ("1st_year", "1st Year — Any Branch"),
        ("2nd_year", "2nd Year — Any Branch"),
        ("3rd_year", "3rd Year — Any Branch"),
        ("final_year", "Final Year"),

    ]

    name = models.CharField(max_length=100)

    email = models.EmailField()

    phone = models.CharField(max_length=20)

    background = models.CharField(
        max_length=50,
        choices=BACKGROUND_CHOICES
    )

    program = models.CharField(
        max_length=50,
        choices=PROGRAM_CHOICES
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
        return f"{self.name} - {self.get_program_display()}"