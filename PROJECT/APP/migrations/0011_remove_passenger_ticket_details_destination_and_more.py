import django.db.models.deletion
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('APP', '0010_passenger_ticket_details'),
    ]

    operations = [
        migrations.SeparateDatabaseAndState(
            database_operations=[
                migrations.AddField(
                    model_name='passenger_ticket_details',
                    name='flight',
                    field=models.ForeignKey(
                        null=True,
                        on_delete=django.db.models.deletion.CASCADE,
                        to='APP.flights',
                    ),
                ),
                migrations.AlterField(
                    model_name='passenger_ticket_details',
                    name='flight',
                    field=models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        to='APP.flights',
                    ),
                ),
            ],
            state_operations=[
                migrations.RemoveField(
                    model_name='passenger_ticket_details',
                    name='destination',
                ),
                migrations.RemoveField(
                    model_name='passenger_ticket_details',
                    name='duration',
                ),
                migrations.RemoveField(
                    model_name='passenger_ticket_details',
                    name='flight_number',
                ),
                migrations.RemoveField(
                    model_name='passenger_ticket_details',
                    name='price',
                ),
                migrations.RemoveField(
                    model_name='passenger_ticket_details',
                    name='source',
                ),
                migrations.RemoveField(
                    model_name='passenger_ticket_details',
                    name='travel_date',
                ),
                migrations.AddField(
                    model_name='passenger_ticket_details',
                    name='flight',
                    field=models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        to='APP.flights',
                    ),
                ),
            ],
        ),
    ]