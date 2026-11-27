from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta
from APP.models import Flights


class Command(BaseCommand):

    def handle(self, *args, **kwargs):

        today = timezone.localdate()

        dates = [
            (today + timedelta(days=i)).isoformat()
            for i in range(360)
        ]

        Flights.objects.update(
            departure_date=dates,
            arrival_date=dates
        )

        print("Flight dates updated successfully!")