// Identidades editoriales, sin significado estadístico ni relación con banderas.
export const countryColors:Record<string,string>={
 ar:'#72B9EA',br:'#F4B642',uy:'#63CEC4',py:'#E784AD',cl:'#EE785F',bo:'#BB9BDC',pe:'#ED9C61',ec:'#D3C85F',co:'#86B96F',ve:'#B48CDF',gt:'#6BB6AC',hn:'#A3C36C',sv:'#E89A9A',ni:'#B6A4DE',cr:'#7DAFD5',pa:'#E5B872',mx:'#76B991',do:'#D49BC8',pr:'#D48C70',cu:'#90B0A4',ht:'#ACA2CB'
};
export const countryColor=(code:string)=>countryColors[code]||'#C5BAD8';
