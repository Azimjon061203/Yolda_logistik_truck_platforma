from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser
from django.db import models

from core import settings


class User(AbstractUser):
    ROLE_CHOICES = (
        ("driver", "Driver"),
        ("admin", "Admin"),
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default="driver"
    )

    phone = models.CharField(
        max_length=30,
        unique=True
    )

    language = models.CharField(
        max_length=20,
        default="uz_latin"
    )

    cabin = models.CharField(
        max_length=50,
        blank=True
    )

    trailer = models.CharField(
        max_length=50,
        blank=True
    )

class Expense(models.Model):
    CATEGORY_CHOICES = (
        ("food", "Food"),
        ("fuel", "Fuel"),
        ("oils", "Oils"),
        ("phone", "Phone"),
        ("tires", "Tires"),
        ("motor", "Motor"),
    )

    CURRENCY_CHOICES = (
        ("UZS", "UZS"),
        ("RUB", "RUB"),
        ("USD", "USD"),
    )

    driver = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="expenses"
    )

    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES
    )

    currency = models.CharField(
        max_length=3,
        choices=CURRENCY_CHOICES
    )

    amount = models.DecimalField(
        max_digits=15,
        decimal_places=2,
        default=0
    )

    place = models.CharField(
        max_length=255,
        blank=True
    )

    receipt = models.ImageField(
        upload_to="receipts/",
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.driver} - {self.category} - {self.amount}"

class Route(models.Model):
    driver = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="route"
    )

    route_from = models.CharField(
        max_length=255
    )

    route_to = models.CharField(
        max_length=255
    )

    currency = models.CharField(
        max_length=3
    )

    cargo_price = models.DecimalField(
        max_digits=15,
        decimal_places=2
    )

    cargo_type = models.CharField(
        max_length=255,
        blank=True
    )

    cargo_weight = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

class Message(models.Model):
    sender = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="sent_messages"
    )

    receiver = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="received_messages"
    )

    text = models.TextField()

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    is_read = models.BooleanField(
        default=False
    )

    def __str__(self):
        return f"{self.sender} -> {self.receiver}"


class Location(models.Model):
    driver = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="location"
    )

    latitude = models.DecimalField(
        max_digits=10,
        decimal_places=7
    )

    longitude = models.DecimalField(
        max_digits=10,
        decimal_places=7
    )

    is_active = models.BooleanField(
        default=False
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )