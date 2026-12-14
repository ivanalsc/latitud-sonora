import fs from 'node:fs';
const raw=JSON.parse(fs.readFileSync('.private/natural-earth.geojson','utf8'));
const features=raw.features.filter(f=>['North America','South America'].includes(f.properties.CONTINENT)).map(f=>({type:'Feature',properties:{code:f.properties.ISO_A2_EH.toLowerCase(),name:f.properties.ADMIN},geometry:f.geometry}));
if(!features.find(f=>f.properties.code==='pr'))throw Error('Puerto Rico missing');
fs.writeFileSync('public/geo/americas.json',JSON.stringify({type:'FeatureCollection',features}));
console.log(features.length,'territories, Puerto Rico separate');
