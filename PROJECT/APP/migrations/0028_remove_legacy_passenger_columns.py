from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('APP', '0027_delete_user_registration_alter_airport_parking_id_and_more'),
    ]

    operations = [
        migrations.RunSQL(
            sql="""
                ALTER TABLE "APP_passenger_ticket_details"
                ALTER COLUMN flight_number DROP NOT NULL,
                ALTER COLUMN source DROP NOT NULL,
                ALTER COLUMN destination DROP NOT NULL,
                ALTER COLUMN duration DROP NOT NULL,
                ALTER COLUMN travel_date DROP NOT NULL,
                ALTER COLUMN price DROP NOT NULL;
            """,
            reverse_sql=migrations.RunSQL.noop,
        ),
    ]