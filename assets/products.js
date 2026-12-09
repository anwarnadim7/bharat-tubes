var PRODUCTS = [
{
      slug:'gi-ms-erw-pipes', cat:'erw', tag:'ERW / GI', name:'GI & MS ERW Pipes',
      img:'/assets/img-3480982bb8.jpg', alt:'Bundles of black ERW steel pipes in a warehouse',
      short:'Galvanised and mild-steel ERW pipes for water supply, construction, scaffolding, fabrication and general engineering.',
      makes:'Tata Steel, Jindal Star, Jindal Hissar, Jindal India, Surya Pipes',
      intro:[
        'GI and MS ERW pipes are the workhorses of Indian industry — the pipes that carry water into buildings, form scaffolding and structures, and feed utility lines in plants of every size. Bharat Tubes has distributed them since 1974, as authorised dealers for Tata Steel, Jindal and Surya.',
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
      specify:['GI or MS (black)','Nominal bore / size (inches or mm)','Class — light, medium or heavy','Preferred make, if any','Quantity — metres, pieces or tonnes','Delivery city']
    },
,,
{
      slug:'seamless-pipes-tubes', cat:'seamless', tag:'Seamless', name:'Seamless Pipes & Tubes',
      img:'/assets/img-605833b93f.jpg', alt:'Stacked seamless steel tubes against the sky',
      short:'Carbon steel and alloy steel seamless pipes and tubes, including IBR grades, for high-pressure and high-temperature service.',
      makes:'Maharashtra Seamless Ltd (MSL), JR Seamless',
      intro:[
        'Where pressure and temperature rise, welded pipe gives way to seamless. With no weld seam to fail, seamless pipes and tubes are the specified choice for steam, process and hydraulic service — and Bharat Tubes supplies them as authorised dealers for Maharashtra Seamless Ltd and JR Seamless.',
        'Our range covers carbon steel and alloy steel seamless pipes and tubes, including IBR grades for boiler and steam applications. Share your pressure, temperature and medium, and our team will help you land on the correct grade and schedule before you order.'
      ],
      applications:[
        ['Steam & IBR service','IBR-grade seamless tubes for boilers and steam lines.'],
        ['Chemical & pharma plants','Process piping where purity and pressure integrity matter.'],
        ['Power plants','High-temperature, high-pressure lines in thermal power stations.'],
        ['Hydraulics & engineering','Precision tubes for hydraulic and mechanical applications.'],
        ['Sugar & paper mills','Process and utility lines in continuous-operation plants.'],
        ['Oil & gas','Flow lines and process piping in demanding environments.']
      ],
      specify:['Pipe or tube, and size (OD / NB)','Wall thickness or schedule','Grade — carbon steel / alloy steel / IBR','Length required, if specific','Quantity — metres or tonnes','Delivery city']
    },
,,
{
      slug:'boiler-air-heater-tubes', cat:'boiler', tag:'Boiler tubes', name:'Boiler & Air Heater Tubes',
      img:'/assets/img-21862cfb28.jpg', alt:'Large steel tubes stacked in rows',
      short:'ERW boiler tubes and air heater tubes for boiler manufacturers, power plants and process industries.',
      makes:'Tata Steel',
      intro:[
        'A boiler is only as reliable as its tubes. Bharat Tubes supplies Tata ERW boiler tubes and air heater tubes to boiler manufacturers, power plants and process industries that run steam as a way of life.',
        'Whether it is new boiler manufacture, retubing during a shutdown, or air heater replacement, genuine Tata material and correct sizing keep the job on schedule. Send us your tube size and quantity — and your shutdown window, if there is one — and we will respond with availability and pricing.'
      ],
      applications:[
        ['Boiler manufacture','ERW boiler tubes for new industrial boilers.'],
        ['Retubing & shutdowns','Replacement tubes planned around maintenance windows.'],
        ['Air heaters','Air heater tubes for boilers and thermal plants.'],
        ['Power plants','Tubes for utility and captive power installations.'],
        ['Sugar & paper','Boiler house requirements in process industries.'],
        ['Chemical plants','Steam generation and heat-exchange applications.']
      ],
      specify:['Boiler tube or air heater tube','Outside diameter and thickness','Length required','Quantity — pieces, metres or tonnes','New manufacture or replacement','Delivery city and timeline']
    },
,,
{
      slug:'spiral-large-dia-pipes', cat:'large', tag:'Large diameter', name:'Spiral Welded & Large Dia Pipes',
      img:'/assets/img-40d99d0337.jpg', alt:'Large-diameter steel pipes stored in an open yard',
      short:'Large-diameter and spiral welded pipes for water pipelines, infrastructure and industrial projects.',
      makes:'Stockists of SAIL, JCO, Bhushan and Welspun',
      intro:[
        'Big pipelines move cities’ water and industries’ process flows. As stockists of large-diameter pipes from SAIL, JCO, Bhushan and Welspun, Bharat Tubes supplies spiral welded and large-diameter pipes for water pipelines, infrastructure and industrial projects.',
        'Large-diameter requirements are project requirements — diameter, wall thickness, length and delivery schedule all matter, and all interact with price. Share your project specification and delivery location, and we will work the sourcing across our principals to fit both.'
      ],
      applications:[
        ['Water pipelines','Transmission and distribution mains for municipal and industrial supply.'],
        ['Infrastructure projects','Piling, casing and structural applications in large projects.'],
        ['Industrial plants','Large process, cooling-water and utility lines.'],
        ['Irrigation','Canal crossings, lift irrigation and pumping mains.'],
        ['Cement & power','Large-diameter ducting and plant piping requirements.'],
        ['Government projects','Authorised sourcing with documentation for public works.']
      ],
      specify:['Outside diameter','Wall thickness','Pipe length, if specific','End finish / coating, if specified','Quantity — metres or tonnes','Delivery site and schedule']
    },
,,
,,
]
];
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function cardHTML(p){
    return '<article class="card" data-cat="'+p.cat+'">'+
      '<img src="'+p.img+'" alt="'+esc(p.alt)+'">'+
      '<div class="card-body"><span class="tag">'+esc(p.tag)+'</span>'+
      '<h3>'+esc(p.name)+'</h3><p>'+esc(p.short)+'</p>'+
      '<p class="makes"><b>Makes:</b> '+esc(p.makes)+'</p>'+
      '<div class="card-links"><a class="text-link" href="/products/'+p.slug+'">View detailed page →</a>'+
      '<button class="text-link enquire" data-product="'+esc(p.name)+'">Enquire</button></div>'+
      '</div></article>';
  }

var hp = document.getElementById('homeProducts');
if (hp) { hp.innerHTML = PRODUCTS.map(cardHTML).join(''); }
var pg = document.getElementById('productGrid');
if (pg) { pg.innerHTML = PRODUCTS.map(cardHTML).join(''); }
