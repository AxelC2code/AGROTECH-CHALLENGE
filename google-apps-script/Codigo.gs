/**
 * =========================================================================
 * AGROTECH CHALLENGE 2026 - GOOGLE APPS SCRIPT (CON INTEGRANTES Y WHATSAPP)
 * =========================================================================
 * Columnas: [Grupo, Nombres, Apellidos, Carrera, Telefono, Instagram, Gmail]
 */

const SHEET_NAME = 'BD_Inscripciones';
const HEADERS = ['Grupo', 'Nombres', 'Apellidos', 'Carrera', 'Telefono', 'Instagram', 'Gmail'];
const CACHE_KEY = 'agrotech_teams_cache_v2';
const CACHE_TTL_SECONDS = 300; // 5 minutos de caché rápida

/**
 * Obtiene o crea la hoja 'BD_Inscripciones' con los encabezados requeridos.
 */
function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#10B981')
      .setFontColor('#FFFFFF');
  }
  
  return sheet;
}

/**
 * GET: Devuelve los equipos agrupados con la lista completa de integrantes.
 */
function doGet(e) {
  try {
    const cache = CacheService.getScriptCache();
    const cachedTeams = cache.get(CACHE_KEY);
    
    // Si ya está en la memoria rápida de Google, responder al instante
    if (cachedTeams) {
      return createJsonResponse(JSON.parse(cachedTeams));
    }
    
    const sheet = getOrCreateSheet();
    const lastRow = sheet.getLastRow();
    
    // Si solo están los encabezados o está vacía
    if (lastRow <= 1) {
      cache.put(CACHE_KEY, JSON.stringify([]), CACHE_TTL_SECONDS);
      return createJsonResponse([]);
    }
    
    // Leer las 7 columnas desde la fila 2
    const data = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    const teamsMap = {};
    
    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      const groupName = String(row[0] || '').trim();
      
      if (groupName) {
        if (!teamsMap[groupName]) {
          teamsMap[groupName] = [];
        }
        
        const firstName = String(row[1] || '').trim();
        const lastName = String(row[2] || '').trim();
        const fullName = (firstName + ' ' + lastName).trim() || 'Participante';
        const career = String(row[3] || '').trim() || 'Estudiante';
        const phone = String(row[4] || '').trim();
        const instagram = String(row[5] || '').trim();
        const email = String(row[6] || '').trim();
        
        teamsMap[groupName].push({
          fullName: fullName,
          firstName: firstName,
          lastName: lastName,
          career: career,
          phone: phone,
          instagram: instagram,
          email: email
        });
      }
    }
    
    // Convertir a formato para el Frontend
    const teams = Object.keys(teamsMap).map((name, index) => ({
      id: String(index + 1),
      name: name,
      membersCount: teamsMap[name].length,
      maxMembers: 5,
      members: teamsMap[name]
    }));
    
    // Guardar en caché rápida para las próximas consultas
    cache.put(CACHE_KEY, JSON.stringify(teams), CACHE_TTL_SECONDS);
    
    return createJsonResponse(teams);
  } catch (error) {
    return createJsonResponse({ error: error.message });
  }
}

/**
 * POST: Inserta la nueva fila e invalida la caché para refrescar los datos.
 */
function doPost(e) {
  try {
    const sheet = getOrCreateSheet();
    let body = {};
    
    if (e && e.postData && e.postData.contents) {
      body = JSON.parse(e.postData.contents);
    } else {
      throw new Error('No se recibieron datos en el cuerpo de la solicitud.');
    }
    
    const grupo = String(body.Grupo || body.teamName || '').trim();
    const nombres = String(body.Nombres || body.firstName || '').trim();
    const apellidos = String(body.Apellidos || body.lastName || '').trim();
    const carrera = String(body.Carrera || body.career || '').trim();
    const telefono = String(body.Telefono || body.phone || '').trim();
    const instagram = String(body.Instagram || body.instagram || '').trim();
    const gmail = String(body.Gmail || body.email || '').trim();
    
    if (!grupo || !nombres || !apellidos || !gmail) {
      throw new Error('Faltan campos obligatorios: Grupo, Nombres, Apellidos o Gmail.');
    }
    
    // Orden exacto de columnas
    const newRow = [
      grupo,
      nombres,
      apellidos,
      carrera,
      telefono,
      instagram ? (instagram.startsWith('@') ? instagram : '@' + instagram) : '',
      gmail
    ];
    
    sheet.appendRow(newRow);
    
    // Invalidar la caché para que el siguiente doGet lea el nuevo integrante
    try {
      const cache = CacheService.getScriptCache();
      cache.remove(CACHE_KEY);
    } catch (cErr) {
      // Ignorar si falla el cache
    }
    
    return createJsonResponse({
      success: true,
      message: 'Inscripción registrada con éxito en Google Sheets.',
      data: { grupo, nombres, apellidos, gmail }
    });
  } catch (error) {
    return createJsonResponse({
      success: false,
      error: error.message
    });
  }
}

/**
 * Helper para responder con JSON
 */
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
