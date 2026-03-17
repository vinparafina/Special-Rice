var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_MunicipalityofAsuncion_1 = new ol.format.GeoJSON();
var features_MunicipalityofAsuncion_1 = format_MunicipalityofAsuncion_1.readFeatures(json_MunicipalityofAsuncion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MunicipalityofAsuncion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MunicipalityofAsuncion_1.addFeatures(features_MunicipalityofAsuncion_1);
var lyr_MunicipalityofAsuncion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MunicipalityofAsuncion_1, 
                style: style_MunicipalityofAsuncion_1,
                popuplayertitle: 'Municipality of Asuncion',
                interactive: true,
                title: '<img src="styles/legend/MunicipalityofAsuncion_1.png" /> Municipality of Asuncion'
            });
var format_RiceareaFloodSusceptible_2 = new ol.format.GeoJSON();
var features_RiceareaFloodSusceptible_2 = format_RiceareaFloodSusceptible_2.readFeatures(json_RiceareaFloodSusceptible_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RiceareaFloodSusceptible_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RiceareaFloodSusceptible_2.addFeatures(features_RiceareaFloodSusceptible_2);
var lyr_RiceareaFloodSusceptible_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RiceareaFloodSusceptible_2, 
                style: style_RiceareaFloodSusceptible_2,
                popuplayertitle: 'Rice area Flood Susceptible',
                interactive: true,
    title: 'Rice area Flood Susceptible<br />\
    <img src="styles/legend/RiceareaFloodSusceptible_2_0.png" /> High Flood Susceptibility<br />\
    <img src="styles/legend/RiceareaFloodSusceptible_2_1.png" /> Low Flood Susceptibility<br />\
    <img src="styles/legend/RiceareaFloodSusceptible_2_2.png" /> Moderate Flood Susceptibility<br />\
    <img src="styles/legend/RiceareaFloodSusceptible_2_3.png" /> Not Applicable<br />\
    <img src="styles/legend/RiceareaFloodSusceptible_2_4.png" /> Very High Flood Susceptibility<br />' });
var format_Riceproductionarea_3 = new ol.format.GeoJSON();
var features_Riceproductionarea_3 = format_Riceproductionarea_3.readFeatures(json_Riceproductionarea_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Riceproductionarea_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Riceproductionarea_3.addFeatures(features_Riceproductionarea_3);
var lyr_Riceproductionarea_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Riceproductionarea_3, 
                style: style_Riceproductionarea_3,
                popuplayertitle: 'Rice production area',
                interactive: true,
                title: '<img src="styles/legend/Riceproductionarea_3.png" /> Rice production area'
            });
var format_Waterwaysasuncion_4 = new ol.format.GeoJSON();
var features_Waterwaysasuncion_4 = format_Waterwaysasuncion_4.readFeatures(json_Waterwaysasuncion_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Waterwaysasuncion_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Waterwaysasuncion_4.addFeatures(features_Waterwaysasuncion_4);
var lyr_Waterwaysasuncion_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Waterwaysasuncion_4, 
                style: style_Waterwaysasuncion_4,
                popuplayertitle: 'Waterways asuncion',
                interactive: true,
                title: '<img src="styles/legend/Waterwaysasuncion_4.png" /> Waterways asuncion'
            });
var format_BrgyBoundary_5 = new ol.format.GeoJSON();
var features_BrgyBoundary_5 = format_BrgyBoundary_5.readFeatures(json_BrgyBoundary_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BrgyBoundary_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BrgyBoundary_5.addFeatures(features_BrgyBoundary_5);
var lyr_BrgyBoundary_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BrgyBoundary_5, 
                style: style_BrgyBoundary_5,
                popuplayertitle: 'Brgy Boundary',
                interactive: true,
                title: '<img src="styles/legend/BrgyBoundary_5.png" /> Brgy Boundary'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_MunicipalityofAsuncion_1.setVisible(true);lyr_RiceareaFloodSusceptible_2.setVisible(true);lyr_Riceproductionarea_3.setVisible(true);lyr_Waterwaysasuncion_4.setVisible(true);lyr_BrgyBoundary_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_MunicipalityofAsuncion_1,lyr_RiceareaFloodSusceptible_2,lyr_Riceproductionarea_3,lyr_Waterwaysasuncion_4,lyr_BrgyBoundary_5];
lyr_MunicipalityofAsuncion_1.set('fieldAliases', {'ID': 'ID', 'Municipali': 'Municipali', 'Area_has': 'Area_has', });
lyr_RiceareaFloodSusceptible_2.set('fieldAliases', {'FloodSusc': 'FloodSusc', 'SUSC': 'SUSC', 'BARANGAY': 'BARANGAY', 'Area': 'Area', });
lyr_Riceproductionarea_3.set('fieldAliases', {'DN': 'DN', });
lyr_Waterwaysasuncion_4.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'type': 'type', 'width': 'width', });
lyr_BrgyBoundary_5.set('fieldAliases', {'ID': 'ID', 'BARANGAY': 'BARANGAY', 'Yield': 'Yield', });
lyr_MunicipalityofAsuncion_1.set('fieldImages', {'ID': 'TextEdit', 'Municipali': 'TextEdit', 'Area_has': 'TextEdit', });
lyr_RiceareaFloodSusceptible_2.set('fieldImages', {'FloodSusc': 'TextEdit', 'SUSC': 'TextEdit', 'BARANGAY': 'TextEdit', 'Area': 'TextEdit', });
lyr_Riceproductionarea_3.set('fieldImages', {'DN': 'Range', });
lyr_Waterwaysasuncion_4.set('fieldImages', {'osm_id': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', 'width': 'Range', });
lyr_BrgyBoundary_5.set('fieldImages', {'ID': 'TextEdit', 'BARANGAY': 'TextEdit', 'Yield': 'TextEdit', });
lyr_MunicipalityofAsuncion_1.set('fieldLabels', {'ID': 'header label - visible with data', 'Municipali': 'hidden field', 'Area_has': 'hidden field', });
lyr_RiceareaFloodSusceptible_2.set('fieldLabels', {'FloodSusc': 'hidden field', 'SUSC': 'inline label - visible with data', 'BARANGAY': 'inline label - visible with data', 'Area': 'inline label - visible with data', });
lyr_Riceproductionarea_3.set('fieldLabels', {'DN': 'hidden field', });
lyr_Waterwaysasuncion_4.set('fieldLabels', {'osm_id': 'hidden field', 'name': 'hidden field', 'type': 'hidden field', 'width': 'hidden field', });
lyr_BrgyBoundary_5.set('fieldLabels', {'ID': 'hidden field', 'BARANGAY': 'inline label - visible with data', 'Yield': 'inline label - visible with data', });
lyr_BrgyBoundary_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});