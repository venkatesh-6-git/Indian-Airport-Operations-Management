from rest_framework import serializers
from .models import Flights
from .models import Passenger_Ticket_Details,Airport_Staff,Airport_Parking,Runway_Management,Terminal,Airport_Restaurants,Passenger_Luggage

class Flight_Serializer(serializers.ModelSerializer):
    class Meta:
        model=Flights
        fields='__all__'


class Passenger_Serializer(serializers.ModelSerializer):
    flight=Flight_Serializer(read_only=True)
    class Meta:
        model=Passenger_Ticket_Details
        fields ='__all__'


class Airport_Staff_Serializer(serializers.ModelSerializer):
    class Meta:
        model=Airport_Staff
        fields='__all__'

class Airport_Parking_Serializer(serializers.ModelSerializer):
    class Meta:
        model=Airport_Parking
        fields='__all__'


class Runway_Management_Serializer(serializers.ModelSerializer):
    class Meta:
        model=Runway_Management
        fields='__all__'



class Terminal_Serializer(serializers.ModelSerializer):
    class Meta:
        model = Terminal
        fields = '__all__'



class Airport_Restaurants_Serializer(serializers.ModelSerializer):

    class Meta:
        model = Airport_Restaurants
        fields = '__all__'




class Passenger_Luggage_Serializer(serializers.ModelSerializer):
    passenger=Passenger_Serializer(read_only=True)
    # flight=Flight_Serializer(read_only=True)

    class Meta:
        model = Passenger_Luggage
        fields = '__all__'


