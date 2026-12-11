from django.shortcuts import render

# Create your views here.


def index(request):
    return render(request,'index.html')
from django.contrib.auth import authenticate
from rest_framework.response import Response
from rest_framework.views import APIView


class LoginView(APIView):

    def post(self, request):
        username = request.data.get("username")
        password1 = request.data.get("password1")
        password2 = request.data.get("password2")
        phone = request.data.get("phone")
        fullname = request.data.get("fullname")

        if password1 == password2 and phone.isdigit() and all(x.isalpha() or x == " " for x in fullname):
            user = authenticate(
                username=username,
                password=password1
        )
        else:
            return Response("Login yoki parol noto'g'ri")

        if user is None:
            return Response(
                {
                    "success": False,
                    "message": "Login yoki parol noto'g'ri"
                },
                status=400
            )

        return Response({
            "success": True,
            "user": {
                "id": user.id,
                "name": user.first_name,
                "username": user.username,
                "role": user.role,
                "phone": user.phone,
                "cabin": user.cabin,
                "trailer": user.trailer,
            }
        })