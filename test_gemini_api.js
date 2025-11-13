#!/usr/bin/env node
/**
 * Script de diagnóstico para verificar API Key de Google Gemini
 * Ejecutar con: node test_gemini_api.js
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

// Tu API Key
const API_KEY = 'AIzaSyCjj7ULvqd8rqBUFFj9uKce1XJBJ58Qv4Q';

console.log('='.repeat(60));
console.log('🔍 DIAGNÓSTICO DE API KEY DE GOOGLE GEMINI');
console.log('='.repeat(60));
console.log();

console.log('-'.repeat(60));
console.log('📋 INFORMACIÓN DE LA API KEY');
console.log('-'.repeat(60));
console.log(`API Key: ${API_KEY.substring(0, 20)}...${API_KEY.slice(-4)}`);
console.log(`Longitud: ${API_KEY.length} caracteres`);
console.log();

const genAI = new GoogleGenerativeAI(API_KEY);

async function runTests() {
  console.log('-'.repeat(60));
  console.log('🧪 TEST 1: Probar texto simple con gemini-1.5-flash');
  console.log('-'.repeat(60));
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent("Hola, di 'API funcionando correctamente'");
    const response = await result.response;
    console.log(`✅ Respuesta recibida: ${response.text()}`);
  } catch (error) {
    console.error(`❌ ERROR: ${error.message}`);
    console.error(`   Status: ${error.status || 'N/A'}`);
    console.error(`   Tipo: ${error.constructor.name}`);
  }

  console.log();
  console.log('-'.repeat(60));
  console.log('🧪 TEST 2: Probar con gemini-2.5-pro');
  console.log('-'.repeat(60));
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });
    const result = await model.generateContent("Responde solo: OK");
    const response = await result.response;
    console.log(`✅ gemini-2.5-pro funciona correctamente!`);
    console.log(`   Respuesta: ${response.text()}`);
  } catch (error) {
    console.error(`❌ ERROR con gemini-2.5-pro: ${error.message}`);
    console.error(`   Status: ${error.status || 'N/A'}`);
    console.error(`   StatusText: ${error.statusText || 'N/A'}`);
    
    console.log();
    console.log('   Probando con gemini-1.5-pro como alternativa...');
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
      const result = await model.generateContent("Responde solo: OK");
      const response = await result.response;
      console.log(`   ✅ gemini-1.5-pro funciona como alternativa!`);
      console.log(`   Respuesta: ${response.text()}`);
    } catch (error2) {
      console.error(`   ❌ gemini-1.5-pro también falló: ${error2.message}`);
    }
  }

  console.log();
  console.log('-'.repeat(60));
  console.log('🧪 TEST 3: Probar con gemini-2.0-flash-exp');
  console.log('-'.repeat(60));
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
    const result = await model.generateContent("Responde solo: OK");
    const response = await result.response;
    console.log(`✅ gemini-2.0-flash-exp funciona correctamente!`);
    console.log(`   Respuesta: ${response.text()}`);
  } catch (error) {
    console.error(`❌ ERROR con gemini-2.0-flash-exp: ${error.message}`);
    console.error(`   Status: ${error.status || 'N/A'}`);
  }

  console.log();
  console.log('-'.repeat(60));
  console.log('📊 RESUMEN');
  console.log('-'.repeat(60));
  console.log('Si ves errores 403 (Forbidden), posibles causas:');
  console.log('  1. API Key no tiene permisos para Generative AI API');
  console.log('  2. Debes habilitar la API en Google Cloud Console');
  console.log('  3. La API Key tiene restricciones de uso');
  console.log('  4. El modelo específico no está disponible para tu API Key');
  console.log();
  console.log('Pasos para solucionar:');
  console.log('  1. Ve a: https://aistudio.google.com/app/apikey');
  console.log('  2. Verifica que la API Key esté activa');
  console.log('  3. Ve a: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
  console.log('  4. Asegúrate que "Generative Language API" esté habilitada');
  console.log();
  console.log('=' .repeat(60));
}

runTests().catch(console.error);
