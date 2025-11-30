const XLSX = require('xlsx');
const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔄 Ejecutando el archivo index.js para obtener los datos...');

try {
    // Ejecutar el archivo index.js y capturar la salida JSON
    const output = execSync('node index.js', { encoding: 'utf8' });
    
    // Parsear el JSON de la salida
    const result = JSON.parse(output);
    
    console.log(`✅ Se obtuvieron ${result.length} registros de videos`);
    
    // Crear un nuevo libro de trabajo
    const wb = XLSX.utils.book_new();
    
    // Crear la hoja de trabajo con los datos
    const ws = XLSX.utils.json_to_sheet(result);
    
    // Ajustar el ancho de las columnas
    const colWidths = [
        { wch: 50 }, // description
        { wch: 20 }, // post_time
        { wch: 20 }, // create_time
        { wch: 15 }, // duration_seconds
        { wch: 10 }, // likes
        { wch: 10 }  // views
    ];
    ws['!cols'] = colWidths;
    
    // Agregar la hoja al libro
    XLSX.utils.book_append_sheet(wb, ws, 'Videos');
    
    // Crear también una hoja con datos resumidos
    const totalLikes = result.reduce((sum, v) => sum + (v.likes || 0), 0);
    const totalViews = result.reduce((sum, v) => sum + (v.views || 0), 0);
    const avgDuration = result.reduce((sum, v) => sum + (v.duration_seconds || 0), 0) / result.length;
    const videosWithLikes = result.filter(v => v.likes > 0).length;
    const videosWithViews = result.filter(v => v.views > 0).length;
    
    const summaryData = [
        { 'Métrica': 'Total de Videos', 'Valor': result.length },
        { 'Métrica': 'Videos con Likes', 'Valor': videosWithLikes },
        { 'Métrica': 'Videos con Views', 'Valor': videosWithViews },
        { 'Métrica': 'Total de Likes', 'Valor': totalLikes },
        { 'Métrica': 'Total de Views', 'Valor': totalViews },
        { 'Métrica': 'Promedio de Likes por Video', 'Valor': Math.round(totalLikes / result.length * 100) / 100 },
        { 'Métrica': 'Promedio de Views por Video', 'Valor': Math.round(totalViews / result.length * 100) / 100 },
        { 'Métrica': 'Duración Promedio (segundos)', 'Valor': Math.round(avgDuration) },
        { 'Métrica': 'Duración Promedio (minutos)', 'Valor': Math.round(avgDuration / 60 * 100) / 100 }
    ];
    
    const summaryWs = XLSX.utils.json_to_sheet(summaryData);
    summaryWs['!cols'] = [{ wch: 30 }, { wch: 20 }];
    XLSX.utils.book_append_sheet(wb, summaryWs, 'Resumen');
    
    // Escribir el archivo Excel
    const fileName = 'videos_data.xlsx';
    XLSX.writeFile(wb, fileName);
    
    console.log(`✅ Archivo Excel creado exitosamente: ${fileName}`);
    console.log(`📊 Se procesaron ${result.length} videos`);
    console.log(`📋 El archivo contiene 2 hojas:`);
    console.log(`   - Videos: Datos de todos los videos (descripción, fechas, duración, likes, views)`);
    console.log(`   - Resumen: Estadísticas generales`);
    console.log(`\n📈 Estadísticas principales:`);
    console.log(`   - Total de likes: ${totalLikes.toLocaleString()}`);
    console.log(`   - Total de views: ${totalViews.toLocaleString()}`);
    console.log(`   - Duración promedio: ${Math.round(avgDuration / 60 * 100) / 100} minutos`);
    
} catch (error) {
    console.error('❌ Error al procesar los datos:', error.message);
    process.exit(1);
}
