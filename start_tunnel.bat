@echo off
title D8 Tour Planner - Tunnel Mobile
color 0b
echo ==========================================
echo       D8 TOUR PLANNER - TUNNEL MOBILE      
echo ==========================================
echo.
echo Ce script cree un lien securise pour ouvrir
echo votre application de tournee sur votre smartphone.
echo.
echo Gardez cette fenetre ouverte pendant votre tournee.
echo.
echo ------------------------------------------
ssh -o StrictHostKeyChecking=no -R 80:localhost:8080 serveo.net
echo ------------------------------------------
echo.
echo Connexion fermee. Appuyez sur une touche pour relancer le tunnel...
pause
cls
%0
