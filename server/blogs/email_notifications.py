from django.conf import settings
from django.core.mail import send_mail

from .models import NewsletterSubscriber


def send_new_blog_notification(blog):
    """
    Send a notification email to all active newsletter subscribers
    when a new blog is published.
    """

    subscribers = NewsletterSubscriber.objects.filter(
        is_active=True
    ).values_list("email", flat=True)

    if not subscribers:
        return

    # Change this to your actual frontend URL in production.
    blog_url = f"http://localhost:3000/blogs/{blog.slug}"

    subject = f"New article from Mind2i: {blog.title}"

    message = f"""Hi,

A new article has been published on Mind2i!

{blog.title}

{blog.description}

Read the full article here:
{blog_url}

You'll continue receiving our latest articles,
career tips and learning resources.

Regards,
Mind2i Team
"""

    for email in subscribers:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[email],
            fail_silently=True,
        )