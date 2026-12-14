/* Bharat Tubes Corporation — structured product data.
   Single source of truth for product cards, product pages and enquiry
   pre-selection. The static pages are generated from this data by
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
  img:'/assets/product-erw-pipes.webp', imgW:1200, imgH:600,
  alt:'Bundles of black ERW steel pipes stacked in a warehouse',
  short:'Galvanised and mild-steel ERW pipes for water supply, construction, scaffolding, fabrication and general engineering.',
  makes:'Tata Steel, Jindal Star, Jindal Hissar, Surya Pipes',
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
    ['Product types','GI (galvanised) and MS (black) ERW pipes'],
    ['Manufacturers supplied','Tata Steel, Jindal Star, Jindal Hissar, Surya Pipes'],
    ['Sizes (nominal bore)','Available on request — subject to confirmation'],
    ['Classes','Light, medium and heavy classes — availability subject to confirmation'],
    ['Grades & standards','Available on request — subject to confirmation'],
    ['Lengths & end finish','Available on request — subject to confirmation']
  ],
  specify:['GI or MS (black)','Nominal bore / size (inches or mm)','Class — light, medium or heavy','Preferred make, if any','Quantity — metres, pieces or tonnes','Delivery city']
},
{
  slug:'seamless-pipes-tubes', cat:'seamless', tag:'Seamless', name:'Seamless Pipes & Tubes',
  img:'/assets/product-seamless-tubes.webp', imgW:640, imgH:480,
  alt:'Stacked seamless steel tubes against the sky',
  short:'Carbon steel and alloy steel seamless pipes and tubes for high-pressure and high-temperature service.',
  makes:'Maharashtra Seamless Ltd (MSL)',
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
    ['Product types','Carbon steel and alloy steel seamless pipes and tubes'],
    ['Manufacturers supplied','Maharashtra Seamless Ltd (MSL)'],
    ['Sizes (OD / nominal bore)','Available on request — subject to confirmation'],
    ['Wall thickness / schedule','Available on request — subject to confirmation'],
    ['Grades & standards','Available on request — subject to confirmation'],
    ['Lengths','Available on request — subject to confirmation']
  ],
  specify:['Pipe or tube, and size (OD / NB)','Wall thickness or schedule','Grade — carbon steel / alloy steel / boiler service','Length required, if specific','Quantity — metres or tonnes','Delivery city']
},
{
  slug:'boiler-air-heater-tubes', cat:'boiler', tag:'Boiler tubes', name:'Boiler & Air Heater Tubes',
  img:'/assets/product-boiler-tubes.webp', imgW:1200, imgH:800,
  alt:'Rows of large steel tubes stacked in a warehouse',
  short:'ERW boiler tubes and air heater tubes for boiler manufacturers, power plants and process industries.',
  makes:'Tata Steel',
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
    ['Product types','ERW boiler tubes and air heater tubes'],
    ['Manufacturers supplied','Tata Steel'],
    ['Outside diameter & thickness','Available on request — subject to confirmation'],
    ['Grades & standards','Available on request — subject to confirmation'],
    ['Lengths','Available on request — subject to confirmation'],
    ['Documentation','Datasheets available on request; ask about mill test certificates']
  ],
  specify:['Boiler tube or air heater tube','Outside diameter and thickness','Length required','Quantity — pieces, metres or tonnes','New manufacture or replacement','Delivery city and timeline']
},
{
  slug:'spiral-large-dia-pipes', cat:'large', tag:'Large diameter', name:'Spiral Welded & Large Dia Pipes',
  img:'/assets/product-spiral-pipes.webp', imgW:1200, imgH:900,
  alt:'Large-diameter steel pipes stored in an open yard',
  short:'Large-diameter and spiral welded pipes for water pipelines, infrastructure and industrial projects.',
  makes:'Makes confirmed on enquiry',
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
    ['Product types','Spiral welded and large-diameter steel pipes'],
    ['Manufacturers supplied','Confirmed on enquiry — subject to company confirmation'],
    ['Outside diameter range','Available on request — subject to confirmation'],
    ['Wall thickness','Available on request — subject to confirmation'],
    ['Grades, standards & coating','Available on request — subject to confirmation'],
    ['Lengths & end finish','Available on request — subject to confirmation']
  ],
  specify:['Outside diameter','Wall thickness','Pipe length, if specific','End finish / coating, if specified','Quantity — metres or tonnes','Delivery site and schedule']
}
];

/* Manufacturer logos shown in the demo. "verified" = named on the company's
   own website. Unverified logos are kept for the concept but must carry the
   confirmation note wherever they appear. */
var PRINCIPALS = [
  {name:'Tata Steel', logo:'/assets/img-c1d4327a9c.webp', w:480, h:183, verified:true,
   blurb:'One of India’s most trusted steel names, and a cornerstone of our range for decades.',
   supplies:'GI & MS ERW pipes, ERW boiler tubes, air heater tubes'},
  {name:'Jindal Star', logo:'/assets/img-8589483591.webp', w:369, h:149, verified:true,
   blurb:'Part of the Jindal group’s pipe range for water supply, construction and general engineering.',
   supplies:'GI & MS ERW pipes'},
  {name:'Jindal Hissar', logo:null, verified:true,
   blurb:'Named among the manufacturers on the company’s website; logo to be supplied by the company.',
   supplies:'ERW pipes'},
  {name:'Maharashtra Seamless Ltd', logo:'/assets/img-e1d52f6429.webp', w:480, h:350, verified:true,
   blurb:'MSL — seamless pipes and tubes for high-pressure and high-temperature service.',
   supplies:'Carbon & alloy steel seamless pipes and tubes'},
  {name:'Surya Pipes', logo:'/assets/img-04e47577da.webp', w:368, h:200, verified:true,
   blurb:'An ERW pipe make serving water supply, construction and general engineering.',
   supplies:'GI & MS ERW pipes'},
  {name:'Jindal India', logo:'/assets/img-b18934f014.webp', w:480, h:404, verified:false,
   blurb:'Shown in current demo material; relationship to be confirmed by the company.',
   supplies:'To be confirmed'},
  {name:'APL Apollo', logo:'/assets/img-4ab18462e6.webp', w:480, h:194, verified:false,
   blurb:'Shown in current demo material; relationship to be confirmed by the company.',
   supplies:'To be confirmed'},
  {name:'JR Seamless', logo:'/assets/img-a39f9ba406.webp', w:478, h:272, verified:false,
   blurb:'Shown in current demo material; relationship to be confirmed by the company.',
   supplies:'To be confirmed'}
];

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}
function cardHTML(p){
  return '<article class="card" data-cat="'+p.cat+'">'+
    '<a class="card-media" href="/products/'+p.slug+'" tabindex="-1" aria-hidden="true">'+
    '<img src="'+p.img+'" alt="" width="'+p.imgW+'" height="'+p.imgH+'" loading="lazy"></a>'+
    '<div class="card-body"><span class="tag">'+esc(p.tag)+'</span>'+
    '<h3><a href="/products/'+p.slug+'">'+esc(p.name)+'</a></h3><p>'+esc(p.short)+'</p>'+
    '<p class="makes"><b>Makes:</b> '+esc(p.makes)+'</p>'+
    '<div class="card-links"><a class="text-link" href="/products/'+p.slug+'">View product</a>'+
    '<a class="text-link" href="/enquiry?product='+encodeURIComponent(p.name)+'">Request a quote</a></div>'+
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
