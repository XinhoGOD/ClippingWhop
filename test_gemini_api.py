#!/usr/bin/env python3
"""
Script de diagnóstico para verificar API Key de Google Gemini
"""

import os
import sys

# Tu API Key
API_KEY = "AIzaSyCjj7ULvqd8rqBUFFj9uKce1XJBJ58Qv4Q"

print("=" * 60)
print("🔍 DIAGNÓSTICO DE API KEY DE GOOGLE GEMINI")
print("=" * 60)
print()

# Verificar que google-generativeai esté instalado
try:
    import google.generativeai as genai
    print("✅ Librería google-generativeai instalada")
except ImportError:
    print("❌ ERROR: google-generativeai no está instalado")
    print("   Instala con: pip install google-generativeai")
    sys.exit(1)

print()
print("-" * 60)
print("📋 INFORMACIÓN DE LA API KEY")
print("-" * 60)
print(f"API Key: {API_KEY[:20]}...{API_KEY[-4:]}")
print(f"Longitud: {len(API_KEY)} caracteres")
print()

# Configurar la API Key
genai.configure(api_key=API_KEY)

print("-" * 60)
print("🧪 TEST 1: Listar modelos disponibles")
print("-" * 60)
try:
    models = genai.list_models()
    available_models = []
    
    for model in models:
        if 'generateContent' in model.supported_generation_methods:
            available_models.append(model.name)
            print(f"  ✓ {model.name}")
            print(f"    - Display: {model.display_name}")
            print(f"    - Description: {model.description[:80]}...")
            print()
    
    if not available_models:
        print("❌ No se encontraron modelos disponibles")
    else:
        print(f"✅ Total de modelos disponibles: {len(available_models)}")
        
except Exception as e:
    print(f"❌ ERROR al listar modelos: {e}")
    print(f"   Tipo: {type(e).__name__}")

print()
print("-" * 60)
print("🧪 TEST 2: Probar texto simple con gemini-1.5-flash")
print("-" * 60)
try:
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content("Hola, di 'API funcionando correctamente'")
    print(f"✅ Respuesta recibida: {response.text}")
except Exception as e:
    print(f"❌ ERROR: {e}")
    print(f"   Tipo: {type(e).__name__}")

print()
print("-" * 60)
print("🧪 TEST 3: Probar con gemini-2.5-pro")
print("-" * 60)
try:
    model = genai.GenerativeModel('gemini-2.5-pro')
    response = model.generate_content("Responde solo: OK")
    print(f"✅ gemini-2.5-pro funciona correctamente!")
    print(f"   Respuesta: {response.text}")
except Exception as e:
    print(f"❌ ERROR con gemini-2.5-pro: {e}")
    print(f"   Tipo: {type(e).__name__}")
    
    # Intentar con modelo alternativo
    print()
    print("   Probando con gemini-1.5-pro como alternativa...")
    try:
        model = genai.GenerativeModel('gemini-1.5-pro')
        response = model.generate_content("Responde solo: OK")
        print(f"   ✅ gemini-1.5-pro funciona como alternativa!")
        print(f"   Respuesta: {response.text}")
    except Exception as e2:
        print(f"   ❌ gemini-1.5-pro también falló: {e2}")

print()
print("-" * 60)
print("📊 RESUMEN")
print("-" * 60)
print("Si ves errores 403 (Forbidden), posibles causas:")
print("  1. API Key no tiene permisos para Generative AI API")
print("  2. Debes habilitar la API en Google Cloud Console")
print("  3. La API Key tiene restricciones de uso")
print()
print("Pasos para solucionar:")
print("  1. Ve a: https://aistudio.google.com/app/apikey")
print("  2. Verifica que la API Key esté activa")
print("  3. Ve a: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com")
print("  4. Asegúrate que 'Generative Language API' esté habilitada")
print()
print("=" * 60)
