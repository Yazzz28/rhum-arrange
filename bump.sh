#!/bin/sh
# Incrémente la version des fichiers CSS/JS dans index.html, pour que les
# navigateurs chargent la nouvelle version sans attendre la fin du cache.
v=$(grep -o '?v=[0-9]*' index.html | head -1 | tr -dc '0-9')
sed -i "s/?v=$v\"/?v=$((v + 1))\"/g" index.html
echo "Version $((v + 1))"
