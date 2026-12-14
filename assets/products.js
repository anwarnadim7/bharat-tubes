/* Bharat Tubes Corporation — structured product and manufacturer data.
   SINGLE SOURCE OF TRUTH: every manufacturer name/logo shown anywhere on
   the site (homepage, product pages, principals, about, footer) is
   generated from PRINCIPALS below, and each product's "makes" is a list
   of manufacturer ids from that same table — never a free-text string.
   Each manufacturer carries an internal verification status:
   "confirmed" (named on the company's own website) or
   "subject-to-confirmation" (logo in demo material only; must be labelled
   wherever it appears). Product cards, product pages and enquiry
   pre-selection (by slug) also come from this file. The static pages are generated from this data by
   ../build.py; the rendering below is a no-build fallback only.

   FACT RULES: "makes" lists only manufacturers named on the company's own
   website (Tata Steel, Jindal Star, Jindal Hissar, Maharashtra Seamless,
   Surya Pipes). APL Apollo, JR Seamless and Jindal India appear as logos in
   the demo but are NOT confirmed principals — see
   verification-checklist-14-dec-2026.md. No grades, sizes or standards are
   published until the company confirms them; spec rows therefore read
   "on request" rather than inventing a range. */
var PRODUCTS = [
{
  slug:'gi-ms-erw-pipes', cat:'erw', tag:'ERW / GI', name:'GI & MS ERW Pipes',
  img:'/assets/product-erw-pipes.webp', imgW:1200, imgH:600, imgPos:'center 55%',
  alt:'Bundles of black ERW steel pipes stacked in a warehouse',
  short:'Galvanised and mild-steel ERW pipes for water supply, construction, scaffolding, fabrication and general engineering.',
  cardApps:'Water supply & plumbing, construction & scaffolding, fabrication',
  makes:['tata-steel','jindal-star','jindal-hissar','surya-pipes'],
  intro:[
    'GI and MS ERW pipes are the workhorses of Indian industry — the pipes that carry water into buildings, form scaffolding and structures, and feed utility lines in plants of every size. Bharat Tubes has distributed steel pipes from Secunderabad since 1974.',
    'Choose GI (galvanised) where corrosion resistance matters — water supply, plumbing and outdoor use. Choose MS (mild steel, black) for fabrication, structural work and general engineering where the pipe will be welded, painted or used indoors. If you are unsure which class your application needs, tell us the job and we will recommend it.'
  ],
  applications:[
    ['Water supply & plumbing','GI pipes for building water lines, borewell and distribution work.'],
    ['Construction & scaffolding','MS pipes for scaffolding, formwork supports and site structures.'],
    ['Fabrication','Gates, grills, frames, trolleys and general engineering fabrication.'],
    ['Plant utilities','Air, water and utility lines across cement, sugar, paper and process plants.'],
    ['Agriculture & irrigation','Water conveyance for farms, nurseries and irrigation projects.'],
    ['Fire-fighting lines','MS ERW pipes for hydrant and sprinkler distribution networks.']
  ],
  industries:['Construction & Infrastructure','Cement','Government','Oil, Gas & Water Supply'],
  specs:[
    ['Product type','GI (galvanised) and MS (black) ERW pipes'],
    ['Material grade','Available on request — subject to confirmation'],
    ['Diameter / size range','Nominal bore — available on request — subject to confirmation'],
    ['Wall thickness','By class — available on request — subject to confirmation'],
    ['Schedule or class','Light, medium and heavy classes — availability subject to confirmation'],
    ['Applicable standards','Available on request — subject to confirmation'],
    ['Length','Available on request — subject to confirmation'],
    ['Coating','GI pipes are zinc-coated for corrosion resistance; coating details subject to confirmation'],
    ['End finish','Available on request — subject to confirmation'],
    ['Availability','Available on request — subject to confirmation']
  ],
  specify:['GI or MS (black)','Nominal bore / size (inches or mm)','Class — light, medium or heavy','Preferred make, if any','Quantity — metres, pieces or tonnes','Delivery city']
},
{
  slug:'seamless-pipes-tubes', cat:'seamless', tag:'Seamless', name:'Seamless Pipes & Tubes',
  img:'/assets/product-seamless-tubes.webp', imgW:640, imgH:480, imgPos:'center 65%',
  alt:'Stacked seamless steel tubes against the sky',
  short:'Carbon steel and alloy steel seamless pipes and tubes for high-pressure and high-temperature service.',
  cardApps:'Steam & boiler service, chemical & pharma plants, power plants, hydraulics & engineering',
  makes:['maharashtra-seamless'],
  intro:[
    'Where pressure and temperature rise, welded pipe gives way to seamless. With no weld seam to fail, seamless pipes and tubes are the specified choice for steam, process and hydraulic service.',
    'Bharat Tubes supplies carbon steel and alloy steel seamless pipes and tubes, including grades for boiler and steam applications — grade availability is confirmed against your specification at enquiry stage. Share your pressure, temperature and medium, and our team will help you land on the correct grade and schedule before you order.'
  ],
  applications:[
    ['Steam & boiler service','Seamless tubes for boilers and steam lines; grade confirmed against your specification.'],
    ['Chemical & pharma plants','Process piping where purity and pressure integrity matter.'],
    ['Power plants','High-temperature, high-pressure lines in thermal power stations.'],
    ['Hydraulics & engineering','Precision tubes for hydraulic and mechanical applications.'],
    ['Sugar & paper mills','Process and utility lines in continuous-operation plants.'],
    ['Oil & gas','Flow lines and process piping in demanding environments.']
  ],
  industries:['Power & Boilers','Chemicals & Pharma','Paper Mills','Sugar'],
  specs:[
    ['Product type','Carbon steel and alloy steel seamless pipes and tubes'],
    ['Material grade','Carbon steel and alloy steel, including grades for boiler and steam service — confirmed against your specification'],
    ['Diameter / size range','Outside diameter / nominal bore — available on request — subject to confirmation'],
    ['Wall thickness','Available on request — subject to confirmation'],
    ['Schedule or class','Available on request — subject to confirmation'],
    ['Applicable standards','Available on request — subject to confirmation'],
    ['Length','Available on request — subject to confirmation'],
    ['Coating','Available on request — subject to confirmation'],
    ['End finish','Available on request — subject to confirmation'],
    ['Availability','Available on request — subject to confirmation'],
    ['Documentation','Datasheets available on request; ask about mill test certificates']
  ],
  specify:['Pipe or tube, and size (OD / NB)','Wall thickness or schedule','Grade — carbon steel / alloy steel / boiler service','Length required, if specific','Quantity — metres or tonnes','Delivery city']
},
{
  slug:'boiler-air-heater-tubes', cat:'boiler', tag:'Boiler tubes', name:'Boiler & Air Heater Tubes',
  img:'/assets/product-boiler-tubes.webp', imgW:1200, imgH:800, imgPos:'center 55%',
  alt:'Rows of large steel tubes stacked in a warehouse',
  short:'ERW boiler tubes and air heater tubes for boiler manufacturers, power plants and process industries.',
  cardApps:'Boiler manufacture, retubing & shutdowns, air heaters, chemical & power plants',
  makes:['tata-steel'],
  intro:[
    'A boiler is only as reliable as its tubes. Bharat Tubes supplies ERW boiler tubes and air heater tubes to boiler manufacturers, power plants and process industries that run steam as a way of life.',
    'Whether it is new boiler manufacture, retubing during a shutdown, or air heater replacement, genuine mill material and correct sizing keep the job on schedule. Send us your tube size and quantity — and your shutdown window, if there is one — and we will respond with availability and pricing.'
  ],
  applications:[
    ['Boiler manufacture','ERW boiler tubes for new industrial boilers.'],
    ['Retubing & shutdowns','Replacement tubes planned around maintenance windows.'],
    ['Air heaters','Air heater tubes for boilers and thermal plants.'],
    ['Power plants','Tubes for utility and captive power installations.'],
    ['Sugar & paper','Boiler house requirements in process industries.'],
    ['Chemical plants','Steam generation and heat-exchange applications.']
  ],
  industries:['Power & Boilers','Sugar','Paper Mills','Chemicals & Pharma'],
  specs:[
    ['Product type','ERW boiler tubes and air heater tubes'],
    ['Material grade','Grades for boiler and steam service — confirmed against your specification'],
    ['Diameter / size range','Outside diameter — available on request — subject to confirmation'],
    ['Wall thickness','Available on request — subject to confirmation'],
    ['Schedule or class','Available on request — subject to confirmation'],
    ['Applicable standards','Available on request — subject to confirmation'],
    ['Length','Available on request — subject to confirmation'],
    ['Coating','Available on request — subject to confirmation'],
    ['End finish','Available on request — subject to confirmation'],
    ['Availability','Available on request — subject to confirmation'],
    ['Documentation','Datasheets available on request; ask about mill test certificates']
  ],
  specify:['Boiler tube or air heater tube','Outside diameter and thickness','Length required','Quantity — pieces, metres or tonnes','New manufacture or replacement','Delivery city and timeline']
},
{
  slug:'spiral-large-dia-pipes', cat:'large', tag:'Large diameter', name:'Spiral Welded & Large Diameter Pipes',
  img:'/assets/product-spiral-pipes.webp', imgW:1200, imgH:630, imgPos:'center 55%',
  alt:'Large-diameter steel pipes stored in an open yard',
  short:'Large-diameter and spiral welded pipes for water pipelines, infrastructure and industrial projects.',
  cardApps:'Water pipelines, infrastructure projects, industrial plants',
  makes:[], /* none confirmed — label reads 'Makes: Confirmed on enquiry' */
  intro:[
    'Big pipelines move cities’ water and industries’ process flows. Bharat Tubes supplies spiral welded and large-diameter pipes for water pipelines, infrastructure and industrial projects, sourced against your project specification.',
    'Large-diameter requirements are project requirements — diameter, wall thickness, length and delivery schedule all matter, and all interact with price. Share your project specification and delivery location, and we will work the sourcing to fit both.'
  ],
  applications:[
    ['Water pipelines','Transmission and distribution mains for municipal and industrial supply.'],
    ['Infrastructure projects','Piling, casing and structural applications in large projects.'],
    ['Industrial plants','Large process, cooling-water and utility lines.'],
    ['Irrigation','Canal crossings, lift irrigation and pumping mains.'],
    ['Cement & power','Large-diameter ducting and plant piping requirements.'],
    ['Government projects','Sourcing with documentation for public works; requirements confirmed at enquiry.']
  ],
  industries:['Construction & Infrastructure','Oil, Gas & Water Supply','Government','Cement'],
  specs:[
    ['Product type','Spiral welded and large-diameter steel pipes'],
    ['Material grade','Available on request — subject to confirmation'],
    ['Diameter / size range','Outside diameter — available on request — subject to confirmation'],
    ['Wall thickness','Available on request — subject to confirmation'],
    ['Schedule or class','Available on request — subject to confirmation'],
    ['Applicable standards','Available on request — subject to confirmation'],
    ['Length','Available on request — subject to confirmation'],
    ['Coating','Coating / lining — available on request — subject to confirmation'],
    ['End finish','Plain or bevelled ends — subject to confirmation'],
    ['Availability','Available on request — subject to confirmation']
  ],
  specify:['Outside diameter','Wall thickness','Pipe length, if specific','End finish / coating, if specified','Quantity — metres or tonnes','Delivery site and schedule']
}
];

/* Manufacturers — the one data source for every manufacturer mention on
   the site. status "confirmed" = named on the company's own website.
   status "subject-to-confirmation" = logo appears in demo material only;
   kept for the concept but must carry the confirmation label wherever it
   appears, and must never be listed as a product make. */
var PRINCIPALS = [
  {id:'tata-steel', name:'Tata Steel', logo:'/assets/img-c1d4327a9c.webp', w:480, h:183, status:'confirmed',
   blurb:'One of India’s most trusted steel names, and a cornerstone of our range for decades.',
   supplies:'GI & MS ERW pipes, ERW boiler tubes, air heater tubes'},
  {id:'jindal-star', name:'Jindal Star', logo:'/assets/img-8589483591.webp', w:369, h:149, status:'confirmed',
   blurb:'Part of the Jindal group’s pipe range for water supply, construction and general engineering.',
   supplies:'GI & MS ERW pipes'},
  {id:'jindal-hissar', name:'Jindal Hissar', logo:null, status:'confirmed',
   blurb:'Named among the manufacturers on the company’s website; logo to be supplied by the company.',
   supplies:'ERW pipes'},
  {id:'maharashtra-seamless', name:'Maharashtra Seamless Ltd', logo:'/assets/img-e1d52f6429.webp', w:480, h:350, status:'confirmed',
   shortName:'Maharashtra Seamless Ltd (MSL)',
   blurb:'MSL — seamless pipes and tubes for high-pressure and high-temperature service.',
   supplies:'Carbon & alloy steel seamless pipes and tubes'},
  {id:'surya-pipes', name:'Surya Pipes', logo:'/assets/img-04e47577da.webp', w:368, h:200, status:'confirmed',
   blurb:'An ERW pipe make serving water supply, construction and general engineering.',
   supplies:'GI & MS ERW pipes'},
  {id:'jindal-india', name:'Jindal India', logo:'/assets/img-b18934f014.webp', w:480, h:404, status:'subject-to-confirmation',
   blurb:'Shown in current demo material; relationship to be confirmed by the company.',
   supplies:'To be confirmed'},
  {id:'apl-apollo', name:'APL Apollo', logo:'/assets/img-4ab18462e6.webp', w:480, h:194, status:'subject-to-confirmation',
   blurb:'Shown in current demo material; relationship to be confirmed by the company.',
   supplies:'To be confirmed'},
  {id:'jr-seamless', name:'JR Seamless', logo:'/assets/img-a39f9ba406.webp', w:478, h:272, status:'subject-to-confirmation',
   blurb:'Shown in current demo material; relationship to be confirmed by the company.',
   supplies:'To be confirmed'}
];

var MANUFACTURER_BY_ID = {};
PRINCIPALS.forEach(function(m){ MANUFACTURER_BY_ID[m.id] = m; });
function manufacturerName(id){
  var m = MANUFACTURER_BY_ID[id];
  return m ? (m.shortName || m.name) : id;
}
function makesLabel(p){
  if (!p.makes || !p.makes.length) return 'Confirmed on enquiry';
  return p.makes.map(manufacturerName).join(', ');
}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}
function cardHTML(p){
  return '<article class="card" data-cat="'+p.cat+'">'+
    '<a class="card-media" href="/products/'+p.slug+'" tabindex="-1" aria-hidden="true">'+
    '<img src="'+p.img+'" alt="" width="'+p.imgW+'" height="'+p.imgH+'" loading="lazy"></a>'+
    '<div class="card-body"><span class="tag">'+esc(p.tag)+'</span>'+
    '<h3><a href="/products/'+p.slug+'">'+esc(p.name)+'</a></h3><p>'+esc(p.short)+'</p>'+
    '<p class="card-apps"><b>Applications:</b> '+esc(p.cardApps)+'</p>'+
    '<p class="makes"><b>Makes:</b> '+esc(makesLabel(p))+'</p>'+
    '<div class="card-links"><a class="text-link" href="/products/'+p.slug+'">View product</a>'+
    '<a class="text-link" href="/enquiry?product='+encodeURIComponent(p.slug)+'">Request a quote</a></div>'+
    '</div></article>';
}
/* Fallback rendering only — generated pages already contain the cards. */
if (typeof document !== 'undefined') {
  ['homeProducts','productGrid'].forEach(function(id){
    var el = document.getElementById(id);
    if (el && !el.children.length) el.innerHTML = PRODUCTS.map(cardHTML).join('');
  });
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {PRODUCTS:PRODUCTS, PRINCIPALS:PRINCIPALS};
}
