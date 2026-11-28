from django.shortcuts import render
from .serializers import Flight_Serializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view,authentication_classes,permission_classes
from .models import Flights,Passenger_Ticket_Details,Airport_Staff,Airport_Parking,Runway_Management,Terminal,Airport_Restaurants,Passenger_Luggage
from .flights_data import flight_data
# Create your views here.
from rest_framework.permissions import AllowAny
from .serializers import Passenger_Serializer,Airport_Staff_Serializer,Airport_Parking_Serializer,Runway_Management_Serializer,Terminal_Serializer,Airport_Restaurants_Serializer,Passenger_Luggage_Serializer
from django.shortcuts import get_object_or_404
from django.core.mail import send_mail
from django.conf import settings
from django.http import JsonResponse
from django.contrib.auth import authenticate
from django.contrib.auth.models import User

@api_view(['GET','POST','PUT','DELETE'])

def httpoperations(request,id=None):
    if request.method=='GET':
        obj=Flights.objects.all()
        serializer=Flight_Serializer(obj,many=True)
        return Response({'data':serializer.data},status=status.HTTP_200_OK)

    elif request.method=='POST':
        serializer=Flight_Serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({'msg':'data posted succes'},status=status.HTTP_200_OK)
        return Response(serializer.errors,{'msg':'data mismatched'},status=status.HTTP_400_BAD_REQUEST)

    elif request.method=='PUT':
        try:
            particular_id=Flights.objects.get(id=id)
            serializer=Flight_Serializer(particular_id,data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response({'msg':'data updated succes'},status=status.HTTP_200_OK)
            return Response({'msg':'data mismatched'},status=status.HTTP_400_BAD_REQUEST)
        except Flights.DoesNotExist:
            return Response(serializer.errors,{'msg':'not exist'},status=status.HTTP_404_NOT_FOUND)


    elif request.method=='DELETE':
        try:
            particular_id=Flights.objects.get(id=id)
            particular_id.delete()
            return Response({'msg':'data deleted succes'},status=status.HTTP_200_OK)
        except Flights.DoesNotExist:
            return Response({'msg','not exist'},status=status.HTTP_404_NOT_FOUND)

              

# @api_view(['POST'])

# def create_passenger_details(request):
#     id=request.data.get('flight_id')
#     passenger_name=request.data.get('passenger_name')
#     passenger_email=request.data.get('passenger_email')
#     passenger_age=request.data.get('passenger_age')
#     seat_number=request.data.get('seatnumber')
#     departure_date=request.data.get('departure_date')
#     arrival_date=request.data.get('arrival_date')
  
#     flight=Flights.objects.get(id=id)          #getting the particular flight details
#     flight.departure_date=departure_date
#     flight.arrival_date=arrival_date
#     flight.save()

#     Passenger_Ticket_Details.objects.create(
#         flight=flight, 
#         name=passenger_name,
#         email=passenger_email,  
#         age=passenger_age,
#         seat=seat_number)
#     return Response({'msg':'success'})




@api_view(['POST'])
def create_passenger_details(request):

    id = request.data.get('flight_id')
    passenger_name = request.data.get('passenger_name')
    passenger_email = request.data.get('passenger_email')
    passenger_age = request.data.get('passenger_age')
    seat_number = request.data.get('seatnumber')
    departure_date = request.data.get('departure_date')
    arrival_date = request.data.get('arrival_date')

    print(id)
    print(departure_date)

    flight = Flights.objects.get(id=id)

    flight.departure_date = departure_date
    flight.arrival_date = arrival_date
    flight.save()

    # Create passenger booking
    Passenger_Ticket_Details.objects.create(
        flight=flight,
        name=passenger_name,
        email=passenger_email,
        age=passenger_age,
        seat=seat_number
    )

    # Booking confirmation email
    subject = "Booking Successful - Indian Airport"

    message = f"""
        Dear {passenger_name},

        Congratulations! Your flight booking has been successfully confirmed.

        BOOKING DETAILS

        Passenger Name: {passenger_name}
        Flight Number: {flight.flight_number}
        Airline: {flight.airline}
        Source: {flight.source}
        Destination: {flight.destination}
        Departure Date: {flight.departure_date}
        Departure Time: {flight.departure_time}
        Arrival Date: {flight.arrival_date}
        Arrival Time: {flight.arrival_time}
        Seat Number: {seat_number}

        Thank you for choosing Indian Airport.

        We wish you a safe and pleasant journey!

        Regards,
        Indian Airport Operations Management System
        """
    try:
        result = send_mail(subject, message,settings.DEFAULT_FROM_EMAIL,[passenger_email],fail_silently=False)

        print("Email result:", result)

    except Exception as e:
        print("Email sending failed:", str(e))
        return Response({'msg':'success'})

































































    # flight_id=request.data.get('flight_id')
    # passenger_name=request.data.get('passenger_name')
    # passenger_email=request.data.get('passenger_email')
    # passenger_age=request.data.get('passenger_age')
    # seat_number=request.data.get('seatnumber')
    # departure_date=request.data.get('departure_date')
    # arrival_date=request.data.get('departure_date')

    # Passenger_Ticket_Details.objects.create(
    #     flight_id=flight_id,
    #     name=passenger_name,
    #     age=passenger_age,
    #     email=passenger_email,
    #     seat=seat_number,
    #     departure_date=departure_date,
    #     arrival_date=arrival_date
    # )
    # return Response({'msg':'passengers details createed succcess'})



# @api_view(['GET','POST','PUT','DELETE'])                                       #issue is there edit one
# def show_passenger_ticket(request,id=None):
#     # try:
#     #     if request.method=='PUT':
#     #         particular_id=Flights.objects.get(id=id)
#     #         serializer=Flight_Serializer(particular_id,data=request.data)
#     #         if serializer.is_valid():
#     #             serializer.save()
#     #             return Response({'msg':'success','data':serializer.data})
#     #         return Response({'error':serializer.errors,'msg':'not success some issue '})
#     # except Flights.DoesNotExist:
#     #     return Response(serializer.errors,)
@api_view(['GET', 'POST', 'PUT', 'DELETE'])
def show_passenger_ticket(request, id=None):

    if request.method == 'PUT':

        try:
            particular_id = Flights.objects.get(id=id)

        except Flights.DoesNotExist:
            return Response(
                {'msg': 'Flight not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = Flight_Serializer(
            particular_id,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():

            # Save admin's updated flight timings
            serializer.save()

            # Get all passengers booked on this flight
            passengers = Passenger_Ticket_Details.objects.filter(
                flight=particular_id
            )

            for passenger in passengers:

                subject = "Updated Flight Schedule - Indian Airport"

                message = f"""
    Hello {passenger.name},

    Due to unforeseen circumstances, your flight schedule has been updated.

    We sincerely apologize for the inconvenience.

    Your updated flight details are:

    Flight Number: {particular_id.flight_number}
    Airline: {particular_id.airline}

    New Departure Date: {particular_id.departure_date}
    New Departure Time: {particular_id.departure_time}

    New Arrival Date: {particular_id.arrival_date}
    New Arrival Time: {particular_id.arrival_time}

    Please plan your journey according to these updated timings.

    Thank you for your understanding.

    Regards,
    Indian Airport Operations Management System
    """

                try:
                    send_mail(
                        subject,
                        message,
                        settings.DEFAULT_FROM_EMAIL,
                        [passenger.email],
                        fail_silently=False
                    )

                    print("Email sent to:", passenger.email)

                except Exception as e:
                    print("Email sending failed:", repr(e))

            return Response({
                'msg': 'Updated successfully',
                'data': serializer.data
            })

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )





    elif request.method=='GET':

        obj = Passenger_Ticket_Details.objects.select_related('flight').all()

        data = []

        for i in obj:
            data.append({
                'booking_id': i.booking_id,
                'flight_id': i.flight.id,
                'name': i.name,
                'email': i.email,
                'age':i.age,
                'duration':i.flight.duration,
                'price':i.flight.price,
                'departure_date': i.flight.departure_date,
                'departure_time': i.flight.departure_time,
                'arrival_date': i.flight.arrival_date,
                'arrival_time': i.flight.arrival_time,
                'source':i.flight.source,
                'booking_date':i.booking_date,
                'destination':i.flight.destination,
                'airline':i.flight.airline,
                'flight_number':i.flight.flight_number
            })

        return Response(data)

    elif request.method=='DELETE':
        obj=Passenger_Ticket_Details.objects.get(booking_id=id)
        obj.delete()
        return Response({'msg':'deleted success'})



@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def filter_flights(request):
    source=request.data.get('source')
    destination=request.data.get('destination')
    # date=request.data.get('date')
    min_price=request.data.get('minprice')
    max_price=request.data.get('maxprice')
    # Flights.objects.update(departure_date=date,arrival_date=date)

    if not min_price and not max_price:
        flights=Flights.objects.filter(
            source=source,
            destination=destination,
            # departure_date=date,
            # arrival_date=date

        )
    elif not min_price:
        flights=Flights.objects.filter(
                source=source,
                destination=destination,
                # departure_date=date,
                # arrival_date=date
    
            )
    elif not max_price:
         flights=Flights.objects.filter(
                        source=source,
                        destination=destination,
                        # departure_date=date,
                        # arrival_date=date
            
                    )

    else:
        flights=Flights.objects.filter(
            source=source,
            destination=destination,
            # departure_date=date,
            # arrival_date=date,
            price__gte=min_price,
            price__lte=max_price

        )
    serializer=Flight_Serializer(flights,many=True)
    return Response(serializer.data)




@api_view(['POST'])
def admin_add_flight(request):
    airline=request.data.get('airline')  
    flight_number=request.data.get('flight_number')
    source=request.data.get('source')
    destination=request.data.get('destination')
    departure=request.data.get('departure_time')
    arrival=request.data.get('arrival_time')
    duration=request.data.get('duration')
    price=request.data.get('price')
    
    Flights.objects.create(airline=airline,
                           flight_number=flight_number,
                           source=source,
                           destination=destination,
                           departure_time=departure,
                           arrival_time=arrival,
                           duration=duration,
                           price=price)
    return Response({'msg':'successfully created'},status=status.HTTP_201_CREATED)



# admin flight search functionality

@api_view(['POST'])
def admin_flight_search(request):
    source=request.data.get('source')
    destination=request.data.get('destination')
    airline=request.data.get('airline')

    # if not airline:
    #     result=Flights.objects.filter(source=source,destination=destination)
    #     serializer=Flight_Serializer(result,many=True)
    #     return Response(serializer.data)
    # else:
    #     result=Flights.objects.filter(source=source,destination=destination,airline=airline)
    #     serializer=Flight_Serializer(result,many=True)
    #     return Response(serializer.data)
    print(Flights.objects.filter(
    airline__iexact='King Fisher'
    ).values('airline', 'flight_number', 'source', 'destination'))



    if not airline:
        result = Flights.objects.filter(
        source__iexact=source,
        destination__iexact=destination
        )
    else:
        result = Flights.objects.filter(
            source__iexact=source,
            destination__iexact=destination,
            airline__iexact=airline
        )

    serializer = Flight_Serializer(result, many=True)
    return Response(serializer.data)


    # admin retriving passenger details



@api_view(['GET'])
def admin_retriving_passengers_data(request):
    passengers_data=Passenger_Ticket_Details.objects.all()
    serializer=Passenger_Serializer(passengers_data,many=True)
    return Response(serializer.data)




@api_view(['GET','POST','PUT','DELETE'])

def admin_retriving_airport_staff_data(request,id=None):
    if request.method=='GET':
        airport_staff_data=Airport_Staff.objects.all()
        serializer=Airport_Staff_Serializer(airport_staff_data,many=True)
        return Response(serializer.data)

    elif request.method=='POST':
        serializer=Airport_Staff_Serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({'msg':'data stored successfully'})
        return Response({'errrors':serializer.errors,'msg':'data is not matching'})


    elif request.method=='PUT':
        try:
            particular_id=Airport_Staff.objects.get(id=id)
            serializer=Airport_Staff_Serializer(particular_id,data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response({'msg':'data edited successfully '})
            return Response({'msg':'data is invalid'})
        except Airport_Staff.DoesNotExist:
            return Response({'msg':'id not exist'})

    elif request.method=='DELETE':
        try:
            particular_id=Airport_Staff.objects.get(id=id)
            particular_id.delete()
            return Response({'msg':'deleted success'})
        except Airport_Staff.DoesNotExist:
            return Response({'msg':'id not exist'})









    

@api_view(['POST'])

def admin_filtering_employee(request):

    employee_department=request.data.get('employee_department')

    obj=Airport_Staff.objects.filter(employee_department=employee_department)

    serializer=Airport_Staff_Serializer(obj,many=True)
    return Response(serializer.data)



@api_view(['POST'])

def admin_filter_passenger(request):
    passenger_airline=request.data.get('adminsearchpassenger')
    obj=Passenger_Ticket_Details.objects.select_related('flight').filter(
        flight__airline__icontains=passenger_airline
    )
    data=[]
    for i in obj:
        data.append({
           'booking_id':i.booking_id,
                       'flight_id':i.flight.id,
                       'name':i.name,
                       'email':i.email,
                       'age':i.age,
                       'flight_number':i.flight.flight_number,
                       'airline':i.flight.airline,
                       'source':i.flight.source,
                       'destination':i.flight.destination,
                       'price':i.flight.price,
                       'departure_time':i.flight.departure_time,
                       'departure_date':i.flight.departure_date,
                       'arrival_date':i.flight.arrival_date,
                       'arrival_time':i.flight.arrival_time,
                       'duration':i.flight.duration,
                       'booking_date':i.booking_date,
                       'seat':i.seat

        })
        return Response(data)




# airport parking related code 

@api_view(['GET'])
def get_airport_parking(request):

    obj = Airport_Parking.objects.all()

    serializer = Airport_Parking_Serializer(obj, many=True)

    return Response(serializer.data)




@api_view(['POST'])
def search_airport_vehicle(request):

    vehicle_number = request.data['vehicle_number']

    obj = Airport_Parking.objects.filter(vehicle_number=vehicle_number)

    serializer = Airport_Parking_Serializer(obj, many=True)

    return Response(serializer.data)

@api_view(['DELETE'])
def delete_airport_vehicle(request, id):
    print("DELETE VIEW CALLED")
    print("Received ID:", id)

    obj = Airport_Parking.objects.get(id=id)
    obj.delete()

    return Response({'msg': 'Vehicle deleted successfully'})







@api_view(['GET','POST','PUT','DELETE'])

def airport_runway(request,id=None):
    if request.method=='GET':
        obj=Runway_Management.objects.all()
        serializer=Runway_Management_Serializer(obj,many=True)
        return Response(serializer.data)

    elif request.method=='POST':

        serializer=Runway_Management_Serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({'msg':'successfully posted'})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method=='PUT':
        try:
            particular=Runway_Management.objects.get(runway_id=id)
            serializer=Runway_Management_Serializer(particular,data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response({'msg':'success'})
            return Response({'error':serializer.errors})
        except Runway_Management.DoesNotExist:
            return Response(serializer.errors)

    elif request.method=='DELETE':

        particular=Runway_Management.objects.get(runway_id=id)
        particular.delete()
        return Response({'msg':'deleted success'})
    











# terminal code 

@api_view(['GET', 'POST', 'PUT', 'DELETE'])
def terminal_data(request, id=None):

    # GET - Display all terminals
    if request.method == 'GET':
        data = Terminal.objects.all()
        serializer = Terminal_Serializer(data, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


    # POST - Add new terminal
    elif request.method == 'POST':
        serializer = Terminal_Serializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


    # PUT - Update terminal
    elif request.method == 'PUT':
        terminal = get_object_or_404(Terminal, id=id)

        serializer = Terminal_Serializer(
            terminal,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


    # DELETE - Delete terminal
    elif request.method == 'DELETE':
        terminal = get_object_or_404(Terminal, id=id)
        terminal.delete()

        return Response(
            {"message": "Terminal deleted successfully"},
            status=status.HTTP_200_OK
        )



# resturant functionalities


@api_view(['GET', 'POST', 'PUT', 'DELETE'])
def airport_restaurants(request, id=None):

    # DISPLAY RESTAURANTS
    if request.method == 'GET':

        obj = Airport_Restaurants.objects.all()
        serializer = Airport_Restaurants_Serializer(obj, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)


    # ADD RESTAURANT
    elif request.method == 'POST':

        serializer = Airport_Restaurants_Serializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


    # UPDATE RESTAURANT
    elif request.method == 'PUT':

        try:
            obj = Airport_Restaurants.objects.get(id=id)

        except Airport_Restaurants.DoesNotExist:
            return Response(
                {'error': 'Restaurant not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = Airport_Restaurants_Serializer(
            obj,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


    # DELETE RESTAURANT
    elif request.method == 'DELETE':

        try:
            obj = Airport_Restaurants.objects.get(id=id)

        except Airport_Restaurants.DoesNotExist:
            return Response(
                {'error': 'Restaurant not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        obj.delete()

        return Response(
            {'message': 'Restaurant deleted successfully'},
            status=status.HTTP_200_OK
        )



#    obj = Passenger_Ticket_Details.objects.select_related('flight').all()

        # data = []

        # for i in obj:
        #     data.append({
        #         'booking_id': i.booking_id,
        #         'flight_id': i.flight.id,
        #         'name': i.name,
        #         'email': i.email,
        #         'age':i.age,
        #         'duration':i.flight.duration,
        #         'price':i.flight.price,
        #         'departure_date': i.flight.departure_date,
        #         'departure_time': i.flight.departure_time,
        #         'arrival_date': i.flight.arrival_date,
        #         'arrival_time': i.flight.arrival_time,
        #         'source':i.flight.source,
        #         'booking_date':i.booking_date,
        #         'destination':i.flight.destination,
        #         'airline':i.flight.airline,
        #         'flight_number':i.flight.flight_number
        #     })

        # return Response(data)


@api_view(['GET','PUT','POST','DELETE'])
def passenger_luggage_data(request):

    if request.method=='GET':
        obj=Passenger_Luggage.objects.all()
        serializer=Passenger_Luggage_Serializer(obj,many=True)
        return Response(serializer.data)


    elif request.method=='POST':
        booking_id = request.data.get('booking_id')
        luggage_type = request.data.get('luggage_type')
        number_of_bags = request.data.get('number_of_bags')
        total_weight = request.data.get('total_weight')

        passenger = Passenger_Ticket_Details.objects.get(
            booking_id=booking_id
        )

        Passenger_Luggage.objects.create(
            passenger=passenger,
            luggage_type=luggage_type,
            number_of_bags=number_of_bags,
            total_weight=total_weight
        )

        return Response({'msg': 'Luggage added successfully'})

















# admin luggage management

@api_view(['GET', 'PUT', 'DELETE'])
def admin_luggage_management(request, pk=None):

    # DISPLAY AND SEARCH LUGGAGE
    if request.method == 'GET':

        obj = Passenger_Luggage.objects.select_related(
            'passenger',
            'passenger__flight'
        ).all()

        booking_id = request.query_params.get('booking_id')
        passenger_name = request.query_params.get('name')

        if booking_id:
            obj = obj.filter(
                passenger__booking_id=booking_id
            )

        if passenger_name:
            obj = obj.filter(
                passenger_name_icontains=passenger_name
            )

        serializer = Passenger_Luggage_Serializer(
            obj,
            many=True
        )

        return Response(serializer.data)


    # EDIT LUGGAGE
    elif request.method == 'PUT':

        obj = get_object_or_404(
            Passenger_Luggage,
            id=pk
        )

        serializer = Passenger_Luggage_Serializer(
            obj,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()

            return Response({
                'msg': 'Luggage updated successfully'
            })

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


    # DELETE LUGGAGE
    elif request.method == 'DELETE':

        obj = get_object_or_404(
            Passenger_Luggage,
            id=pk
        )

        obj.delete()

        return Response({
            'msg': 'Luggage deleted successfully'
        })


# registration
@api_view(['POST'])
def register_user(request):

    if request.method == 'POST':

        username = request.data.get('username')
        email = request.data.get('email')
        password = request.data.get('password')

        user=User.objects.create_user(username=username,email=email,password=password)
        return JsonResponse({'message': 'Registration successful'})




# login authentication
@api_view(['POST'])
def login_user(request):

    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(
        request,
        username=username,
        password=password
    )

    if user is not None:

        return Response({
            'message': 'Login successful',
            'username': user.username
        })

    else:

        return Response({
            'message': 'Invalid username or password'
        }, status=401)
        
        
        
      



















