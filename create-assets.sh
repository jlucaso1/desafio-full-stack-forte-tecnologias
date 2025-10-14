#!/bin/bash

# Script para criar ativos de teste no sistema Forte Asset Manager
API_URL="http://localhost:3000/assets"

# NOTEBOOKS 
echo "📱 Criando Notebooks..."
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "MacBook Pro 14\" M3", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "MacBook Air 13\" M2", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Dell XPS 13 Plus", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Dell Inspiron 15 3000", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Lenovo ThinkPad X1 Carbon", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Lenovo IdeaPad 3", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "ASUS ZenBook 14", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "ASUS ROG Strix G15", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "HP Pavilion 15", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "HP EliteBook 840", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Acer Aspire 5", "type": "NOTEBOOK"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Surface Laptop 5", "type": "NOTEBOOK"}' -s > /dev/null

# MONITORES 
echo "🖥️ Criando Monitores..."
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Dell UltraSharp 27\" 4K", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "LG 24\" Full HD IPS", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Samsung Odyssey 32\" Curved", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "ASUS ProArt 27\" 4K", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "AOC 22\" LED", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "BenQ 24\" Gaming", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "HP 25\" Full HD", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Philips 27\" QHD", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "ViewSonic 24\" Professional", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "MSI 27\" Gaming Curved", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "LG UltraWide 34\"", "type": "MONITOR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Apple Studio Display 27\"", "type": "MONITOR"}' -s > /dev/null

# CELULARES
echo "📱 Criando Celulares..."
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "iPhone 15 Pro Max", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "iPhone 14", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Samsung Galaxy S24 Ultra", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Samsung Galaxy A54", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Google Pixel 8 Pro", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Xiaomi 13T Pro", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "OnePlus 11", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Motorola Edge 40", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Huawei P60 Pro", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Sony Xperia 1 V", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Oppo Find X6", "type": "CELULAR"}' -s > /dev/null
curl -X POST $API_URL -H "Content-Type: application/json" -d '{"name": "Realme GT 3", "type": "CELULAR"}' -s > /dev/null
