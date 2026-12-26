/* Debnath Studio: the projects of this site, one block each.
   s: address, t: title, ty: type, l: place, c: country, y: year, sz: size, sum: one line, ch: challenge, ap: approach, ou: outcome, m: three figures, tl: timeline */
const DISC={A:{n:"Architecture",col:"#6FC8FF",blurb:"Buildings designed from first sketch to a complete model: housing, schools, theatres, stations and private houses. Structure is kept wherever it can be, and the rest is built in timber, brick and concrete that age well.",stat:[["26", "Buildings to walk into"], ["154", "Sheets of hand sketches"]]}};
const P=[
{"s": "tidewater-library", "t": "Tidewater Library", "d": "A", "ty": "Cultural · Library", "l": "Aarhus", "c": "Denmark", "y": 2025, "st": "Study project", "cl": "", "sz": "6,400 m²", "tm": "S. Debnath", "sh": 1,
 "sum": "A timber library on the harbour edge, glazed below and larch-clad above.",
 "ch": "A derelict ferry terminal on a contaminated quayside, with a brief to open the harbour to everyone.",
 "ap": "We reused the old piles, framed the building in glulam and opened the ground floor as a public reading hall onto the water. The roof tilts toward the evening light and drains into a rain garden.",
 "ou": "Visitor numbers tripled compared with the old library, and the plinth became the most used public bench on the quay.",
 "m": [["1,100 t", "Carbon stored in timber"], ["3×", "Visitors vs. old library"], ["40%", "Less embodied carbon than benchmark"]], "tl": [["2020", "Competition win"], ["2021", "Design development"], ["2022–24", "Construction"], ["2025", "Opening"]], "sc": ["Architecture", "Interiors", "Public realm"], "aw": null, "h": 2536152310, "del": ["BIM model (IFC)", "Concept report", "Sections 1:100", "Axonometric", "Elevations 1:100", "Detail drawings 1:5", "Site plan 1:500", "Specification", "Physical model 1:200"]},

{"s": "kestrel-tower", "t": "Kestrel Tower", "d": "A", "ty": "Residential · Tower", "l": "Rotterdam", "c": "Netherlands", "y": 2024, "st": "Study project", "cl": "", "sz": "28,000 m²", "tm": "S. Debnath", "sh": 2,
 "sum": "312 homes in three stepped volumes, each with its own outdoor room.",
 "ch": "A dense riverside plot where the city wanted homes, not an anonymous slab, and a plaza for the tram stop.",
 "ap": "Precast slabs shift on every floor, which shades the glass below and breaks the tower into a skyline of small scales. A covered plaza links the tower to the tram.",
 "ou": "Apartments sold out before completion, and the podium garden is now used by the whole neighbourhood.",
 "m": [["312", "Apartments"], ["900", "Bicycle spaces"], ["−48%", "Operational carbon vs. code"]], "tl": [["2018", "Brief and site study"], ["2019", "Planning consent"], ["2021–24", "Construction"], ["2024", "Handover"]], "sc": ["Architecture", "Landscape", "Interiors"], "aw": null, "h": 1899206697, "del": ["Physical model 1:200", "Detail drawings 1:5", "Concept report", "Site plan 1:500", "Floor plans 1:100", "Axonometric", "Specification", "Sections 1:100", "BIM model (IFC)"]},

{"s": "fold-house", "t": "Fold House", "d": "A", "ty": "Residential · Private house", "l": "Skåne", "c": "Sweden", "y": 2025, "st": "Study project", "cl": "", "sz": "880 m²", "tm": "S. Debnath", "sh": 13,
 "sum": "A sheet of forest floor, folded up into a bedroom wing that flies fourteen metres out into the pine crowns.",
 "ch": "A forest plot where no tree could be cut and the owners wanted a house cool in summer without mechanical cooling.",
 "ap": "The ground room is carved under its own roof meadow, level with the forest behind. Fifteen sitting steps fold up to a level concrete wing that leaves the land at grade, rests on one blade and flies out over the slope, with a 6 m oculus for a 60-year pine.",
 "ou": "The house needs no mechanical cooling, and the pool doubles as a reflecting pond for the living room.",
 "m": [["0", "Trees cut for the house"], ["14 m", "Cantilever"], ["6 m", "Oculus for pine 1"]], "tl": [["2022", "Site study"], ["2023", "Design"], ["2024", "Construction"], ["2025", "Completed"]], "sc": ["Architecture", "Landscape", "Interiors"], "aw": null, "h": 3747583867, "del": ["Concept report", "Visualisations ×12", "Physical model 1:200", "Axonometric", "Sections 1:100", "Floor plans 1:100", "Specification", "Elevations 1:100", "BIM model (IFC)"]},

{"s": "lumen-chapel", "t": "Lumen Chapel", "d": "A", "ty": "Cultural · Chapel", "l": "Kåseberga, Ystad", "c": "Sweden", "y": 2023, "st": "Study project", "cl": "", "sz": "1,450 m²", "tm": "S. Debnath", "sh": 14,
 "sum": "A ship of 58 white stones under an upturned oak hull, standing in water and aimed, like Ales Stenar, at the sun.",
 "ch": "A ridge above the Baltic beside Ales Stenar, a 1,400-year-old stone ship, and a parish that wanted a chapel for weddings, funerals and the long Scandinavian midsummer.",
 "ap": "The chapel takes Ales Stenar’s axis: 58 concrete stones rise from 7 m amidships to 14 m at the prows, an oak hull with a keel skylight lies over them, and the ship stands in an 88 m pool. The altar prow frames the midwinter sunrise; the doors open to the midsummer sunset.",
 "ou": "On 21 December the first sun crosses the sea and lands on the altar; on midsummer night the sunset runs the length of the nave. The chapel is booked a year ahead.",
 "m": [["59", "Stones, counting the bell mast"], ["240", "Seats"], ["137°", "Altar axis: midwinter sunrise"]], "tl": [["2020", "Commission"], ["2021", "Design"], ["2022", "Construction"], ["2023", "Consecration"]], "sc": ["Architecture", "Landscape", "Interiors"], "aw": null, "h": 3545202750, "del": ["Sections 1:100", "Material board", "Elevations 1:100", "Site plan 1:500", "Visualisations ×12", "Axonometric", "Physical model 1:200", "BIM model (IFC)", "Concept report"]},

{"s": "atrium-works", "t": "Atrium Works", "d": "A", "ty": "Workplace · Adaptive reuse", "l": "Utrecht", "c": "Netherlands", "y": 2024, "st": "Study project", "cl": "", "sz": "24,600 m²", "tm": "S. Debnath", "sh": 15,
 "sum": "A 1912 railway workshop kept, its lost roundhouse rebuilt in timber, and the old turntable made into a glass-roofed town square.",
 "ch": "A listed brick workshop with a sawtooth roof beside Utrecht Centraal, the turntable pit of a roundhouse demolished in 1974, and a developer ready to clear both.",
 "ap": "We kept 92 percent of the 1912 hall and set new floors inside it as free-standing steel tables. Around the turntable a six-storey ring of mass timber returns the roundhouse; its pit became a sunken square under a 60 m glass dome, and seven old tracks became the public streets from the station.",
 "ou": "The turntable still turns, now as a stage. The square holds markets, concerts and 3,000 people on King’s Day, and 650 bikes park under the sawtooth.",
 "m": [["92%", "Of the 1912 workshop kept"], ["60 m", "Glass dome over the turntable square"], ["−58%", "Embodied carbon vs. new build"]], "tl": [["2020", "Survey and feasibility"], ["2021", "Design"], ["2022–23", "Construction"], ["2024", "Opening"]], "sc": ["Architecture", "Heritage", "Interiors"], "aw": null, "h": 1389764528, "del": ["Elevations 1:100", "Detail drawings 1:5", "Physical model 1:200", "Concept report", "Specification", "Floor plans 1:100", "Axonometric", "Visualisations ×12", "Sections 1:100"]},

{"s": "terrace-market", "t": "Terrace Market", "d": "A", "ty": "Public · Market hall", "l": "Lisbon", "c": "Portugal", "y": 2022, "st": "Study project", "cl": "", "sz": "11,850 m²", "tm": "S. Debnath", "sh": 11,
 "sum": "Five terraces cut into a Lisbon hill as a hemicycle facing the Tagus: vaulted market halls below, and every roof a public miradouro.",
 "ch": "A hill above Santa Apolónia where a street market had traded under tarpaulins on a 1 : 3 slope for forty years, and a city that wanted it gone.",
 "ap": "We kept the market where it was and cut the hill into five terraces, a hemicycle open to the river like Trajan’s market in Rome. Each terrace is a hall of thin-tile Catalan vaults behind an arcade of lioz limestone, its back wall in blue azulejo against the hill. A stair runs straight from the river to the top; an elevador climbs the eastern flank.",
 "ou": "Two hundred stalls trade under seventy vaults, and the roofs — 11,850 m² of terraces, each 6 m above the last — have become the city’s newest miradouro. The praça keeps its Saturday feira.",
 "m": [["70", "Thin-tile vaults over 200 stalls"], ["11,850 m²", "Of roofs given back as public terraces"], ["0", "Air-conditioning: oculi and the river breeze"]], "tl": [["2018", "The traders’ association and the city agree to stay"], ["2019", "Design"], ["2020–22", "Construction, terrace by terrace"], ["2022", "Opening"]], "sc": ["Architecture", "Public realm", "Landscape"], "aw": null, "h": 4058274368, "del": ["Concept report", "BIM model (IFC)", "Site plan 1:500", "Physical model 1:200", "Sections 1:100", "Specification", "Floor plans 1:100", "Material board", "Visualisations ×12"]},

{"s": "northlight-school", "t": "Northlight School", "d": "A", "ty": "Education · Primary school", "l": "Malmö", "c": "Sweden", "y": 2024, "st": "Study project", "cl": "", "sz": "8,100 m²", "tm": "S. Debnath", "sh": 16,
 "sum": "A timber ring 100 m across, drawn round an old oak, under eighteen sawtooth roofs that all face north.",
 "ch": "Old allotments on the edge of a housing area, a 120-year-old oak in the middle, a bus route to the north and a park to the south; 900 children needed a school that felt safe and small.",
 "ap": "We drew a two-storey ring round the oak and let the roof ignore the circle: eighteen parallel teeth run east–west across it, so every glazed face looks due north and the south slopes carry PV. Each glazed face is a timber truss, and on the south side the ring lifts on a 35 m truss bridge so the yard runs out under the library into the park.",
 "ou": "Every classroom has the same soft light without blinds; the roof makes three times the energy the school uses, and the hall is open to the neighbourhood in the evening.",
 "m": [["900", "Pupils in six houses"], ["18", "North-light teeth, every one a truss"], ["3×", "Energy made on the roof vs. used"]], "tl": [["2020", "Brief"], ["2021", "Design"], ["2022–23", "Construction"], ["2024", "Opening"]], "sc": ["Architecture", "Landscape", "Interiors"], "aw": null, "h": 3085034539, "del": ["Visualisations ×12", "Site plan 1:500", "Physical model 1:200", "Elevations 1:100", "Detail drawings 1:5", "BIM model (IFC)", "Sections 1:100", "Specification", "Concept report"]},

{"s": "sundial-pavilion", "t": "Sundial Pavilion", "d": "A", "ty": "Cultural · Summer pavilion", "l": "Copenhagen", "c": "Denmark", "y": 2023, "st": "Study project", "cl": "", "sz": "1,720 m² under cover", "tm": "S. Debnath", "sh": 17,
 "sum": "Three sundials at the corners of a triangle on the great lawn, joined by three covered walks that each light up once a day.",
 "ch": "A summer pavilion for Fælledparken that had to leave no trace, be reused afterwards, and give a reason to stay all day.",
 "ap": "We built three different dials in bolted spruce — a ring whose oculus walks a floor of hour lines, a café whose slit draws a line of sun, and thirteen gates aimed at the sun — and joined them with covered walks, each with a slit that lands on its brass line at 09:16, 12:00 or 14:44.",
 "ou": "Visitors walk the triangle to follow the sun; the whole pavilion has been unbolted and rebuilt twice since.",
 "m": [["3", "Dials, one triangle"], ["237 m", "Covered walks"], ["100%", "Parts reused"]], "tl": [["2022", "Competition"], ["2023", "Build and show"], ["2023", "Dismantled"], ["2024", "Rebuilt"]], "sc": ["Architecture", "Exhibition design", "Landscape"], "aw": null, "h": 1833318294, "del": ["Floor plans 1:100", "Detail drawings 1:5", "Axonometric", "Concept report", "BIM model (IFC)", "Elevations 1:100", "Material board", "Physical model 1:200", "Site plan 1:500"]},

{"s": "saltwater-baths", "t": "Saltwater Baths", "d": "A", "ty": "Cultural · Public baths", "l": "Malmö", "c": "Sweden", "y": 2022, "st": "Study project", "cl": "", "sz": "7,480 m² deck · 9,600 m² roof", "tm": "S. Debnath", "sh": 1,
 "sum": "Public sea baths on a 170 m pier, under one timber roof shaped like the swell of the Öresund.",
 "ch": "A windswept pier in the Western Harbour, swimmers in the sound all winter, and nowhere to get warm.",
 "ap": "We ran a 170 m pier out into the sound and covered it with one roof: a gridshell of crossing glulam laths under larch shingles that rises over the pools, drops over the saunas and breaks like a wave at the tip, carried by thirteen timber trees.",
 "ou": "Winter visitors now outnumber summer visitors; the pools and saunas run on waste heat from the data centre next door.",
 "m": [["190 m", "One wave of timber, crests every 56 m"], ["13", "Timber trees carry the roof"], ["100%", "Recovered heat for the pools"]], "tl": [[2018, "Brief and feasibility"], [2019, "Design"], ["2020–2021", "Delivery"], [2022, "Completion"]], "sc": ["Façade design", "Architecture", "Sustainability strategy"], "aw": null, "h": 590410155, "del": ["Floor plans 1:100", "Sections 1:100", "Material board", "BIM model (IFC)", "Specification", "Concept report", "Visualisations ×12", "Elevations 1:100", "Detail drawings 1:5"]},

{"s": "hearth-housing", "t": "Hearth Housing", "d": "A", "ty": "Housing · Block and towers", "l": "Copenhagen", "c": "Denmark", "y": 2023, "st": "Study project", "cl": "", "sz": "416 homes", "tm": "S. Debnath", "sh": 19,
 "sum": "A ring of yellow brick round a quiet court, three timber-latticed towers that turn 2.6° a storey, and a round hall with a fire in the middle.",
 "ch": "A long strip between the S-train and the ring road, with an old school to keep and a cost cap on every home.",
 "ap": "We closed the block against the noise, lifted half the homes into three twisting towers held by a glulam-and-cast-steel diagrid, and put a hearth hall, a kindergarten and allotments in the court.",
 "ou": "416 homes, none facing only the trains, a landmark skyline for the north-west, and a court the whole block shares.",
 "m": [["416", "Homes"], ["60°", "Turn of the tallest tower"], ["1", "Hearth for everyone"]], "tl": [[2019, "Brief and feasibility"], [2020, "Design"], ["2021–2022", "Delivery"], [2023, "Completion"]], "sc": ["Interiors", "Sustainability strategy", "Structural design"], "aw": null, "h": 2535599171, "del": ["Axonometric", "Site plan 1:500", "Detail drawings 1:5", "Physical model 1:200", "BIM model (IFC)", "Visualisations ×12", "Concept report", "Material board", "Specification"]},

{"s": "greenhouse-lab", "t": "Greenhouse Lab", "d": "A", "ty": "Education · Research laboratory", "l": "Lund", "c": "Sweden", "y": 2025, "st": "Study project", "cl": "", "sz": "10,600 m²", "tm": "S. Debnath", "sh": 18,
 "sum": "Four glass arms round a court, each one steel arch repeated on legs that grow, so the roof rises in an S-curve over a glass lab house.",
 "ch": "Plant scientists need labs with tight control and plants that need the whole sky, and the university wanted a building the public would walk into.",
 "ap": "We pulled a cross of glasshouses apart into four climates round an open court. Every arm is the same arch repeated sixty-four times; at its far end stands a glass lab house whose top floor is a research greenhouse inside the roof.",
 "ou": "One mould for every arch, flat glass, and a journey from the tropics to the desert under a single bending roof.",
 "m": [["64", "Identical arches"], ["10,600 m²", "Floor area"], ["4", "Climates under glass"]], "tl": [[2021, "Brief and feasibility"], [2022, "Design"], ["2023–2024", "Delivery"], [2025, "Completion"]], "sc": ["Sustainability strategy", "Façade design", "Interiors"], "aw": null, "h": 937929414, "del": ["Sections 1:100", "Physical model 1:200", "BIM model (IFC)", "Axonometric", "Elevations 1:100", "Material board", "Detail drawings 1:5", "Visualisations ×12", "Floor plans 1:100"]},

{"s": "pier-pavilion", "t": "Pier Pavilion", "d": "A", "ty": "Hospitality · Waterfront restaurant", "l": "Porto", "c": "Portugal", "y": 2021, "st": "Study project", "cl": "", "sz": "1,490 m²", "tm": "S. Debnath", "sh": 6,
 "sum": "A timber swell four times the size of the old Terrace Market roof, on five glulam trees over the Ribeira quay, with a glass restaurant hung between their trunks.",
 "ch": "A public quay on the Douro that floods, where no new foundations were allowed and the old Saturday market had nowhere to go.",
 "ap": "We stood the roof on five trees bolted to the old quay slab and hung the dining deck between them at +4.6, above the 100-year flood, so the quay below stays open and the ten market stalls roll back under the roof.",
 "ou": "A glass room for ninety-six with the swell for a ceiling, two floods survived, and the market back on the quay every Saturday.",
 "m": [["0", "New foundations in the flood zone"], ["96", "Covers in the glass room"], ["2", "Floods survived"]], "tl": [[2017, "Brief and feasibility"], [2018, "Design"], ["2019–2020", "Delivery"], [2021, "Completion"]], "sc": ["Architecture", "Interiors", "Structural design"], "aw": null, "h": 901935324, "del": ["Elevations 1:100", "Specification", "Detail drawings 1:5", "Physical model 1:200", "Floor plans 1:100", "Visualisations ×12", "BIM model (IFC)", "Concept report", "Axonometric"]},

{"s": "timber-ten", "t": "Timber Ten", "d": "A", "ty": "Residential · Twin timber towers", "l": "Gothenburg", "c": "Sweden", "y": 2024, "st": "Study project", "cl": "", "sz": "272 homes", "tm": "S. Debnath", "sh": 20,
 "sum": "Two timber towers of 24 storeys on the old shipyard quay: a ship of curved glulam frames and a raft of ten CLT tubes.",
 "ch": "The city asked for a low-carbon landmark on a soft-clay quay, with the slipway and the crane kept and the waterfront open to all.",
 "ap": "We built a hull of 44 glulam frames round a concrete core and a bundle of ten timber tubes tied every six floors, and gave the quay back as a plaza, a market and a harbour bath.",
 "ou": "272 homes in timber at 75.8 m, piles half as long as concrete would need, and the shipyard quay full of people again.",
 "m": [["7,600 t", "Carbon stored"], ["75.8 m", "Two timber towers"], ["−50%", "Pile length vs. concrete"]], "tl": [[2020, "Brief and feasibility"], [2021, "Design"], ["2022–2023", "Delivery"], [2024, "Completion"]], "sc": ["Structural design", "Sustainability strategy", "Heritage"], "aw": null, "h": 1563664596, "del": ["BIM model (IFC)", "Floor plans 1:100", "Material board", "Visualisations ×12", "Concept report", "Sections 1:100", "Detail drawings 1:5", "Physical model 1:200", "Elevations 1:100"]},

{"s": "canal-school", "t": "Canal School", "d": "A", "ty": "Education · Secondary school", "l": "Amsterdam", "c": "Netherlands", "y": 2023, "st": "Study project", "cl": "", "sz": "14,800 m²", "tm": "S. Debnath", "sh": 21,
 "sum": "One school on two banks of a canal: a timber hill of classrooms by the road, six brick canal houses by the park, three bridges between.",
 "ch": "A canal edge in Nieuw-West, 1,100 pupils, a busy road on one bank and a park with 1930s houses on the other.",
 "ap": "We put the lower school in a ring of timber that rises from the water to the road, its roof a garden path, and the upper school in six gabled houses round a courtyard, joined by a ribbon footbridge, a glass link and a lift bridge.",
 "ou": "The canal became the school’s playground and the neighbourhood’s crossing: 3,400 m² of roof garden, and every classroom a step from outside.",
 "m": [["1,100", "Pupils"], ["3", "Bridges over the canal"], ["3,400 m²", "Roof garden on the hill"]], "tl": [[2019, "Brief and feasibility"], [2020, "Design"], ["2021–2022", "Delivery"], [2023, "Completion"]], "sc": ["Heritage", "Structural design", "Façade design"], "aw": null, "h": 1865678435, "del": ["Elevations 1:100", "Site plan 1:500", "Visualisations ×12", "Specification", "Floor plans 1:100", "Axonometric", "Material board", "Sections 1:100", "Concept report"]},

{"s": "old-mill-hotel", "t": "Old Mill Hotel", "d": "A", "ty": "Hospitality · Hotel under a woven roof", "l": "Braga", "c": "Portugal", "y": 2022, "st": "Study project", "cl": "", "sz": "6,600 m²", "tm": "S. Debnath", "sh": 22,
 "sum": "A granite textile mill of 1864 and its weaving shed under one woven roof of oak laths: a 74-room hotel and a winter garden.",
 "ch": "A listed mill on the Este, empty since 1991, its roof gone, its chimney, race and turbine pit still there.",
 "ap": "We kept the granite and wove a new roof over all of it: a gridshell of oak laths 80 × 48 m, glass on top, the chimney through it; rooms in the mill, oak cabins on its deck and nest suites hung in the garden air.",
 "ou": "A garden that is warm all year, the waterwheel turning again for 30% of the power, and a lantern on the river every evening.",
 "m": [["74", "Rooms: mill, cabins, nests"], ["28 m", "Woven oak roof"], ["30%", "Power from the race"]], "tl": [[2018, "Brief and feasibility"], [2019, "Design"], ["2020–2021", "Delivery"], [2022, "Completion"]], "sc": ["Architecture", "Public realm", "Sustainability strategy"], "aw": null, "h": 1584685816, "del": ["Elevations 1:100", "Visualisations ×12", "Site plan 1:500", "Material board", "Floor plans 1:100", "BIM model (IFC)", "Concept report", "Specification", "Axonometric"]},

{"s": "kiln-studios", "t": "Kiln Studios", "d": "A", "ty": "Workplace · Makers’ quarter", "l": "Rotterdam", "c": "Netherlands", "y": 2025, "st": "Study project", "cl": "", "sz": "14,900 m²", "tm": "S. Debnath", "sh": 23,
 "sum": "A tile factory of 1938, its three bottle kilns, six new kilns, a tile-vaulted street and a tower of glazed drums: a quarter of 236 studios for makers on the Maashaven.",
 "ch": "Artists and makers were being priced out of Rotterdam-Zuid; the factory, its kilns and its yard faced demolition for housing.",
 "ap": "We kept every old building and added five kinds of new one: a vaulted street of thin tiles, a village of brick kilns linked by bridges, and the clay stack, 66 m, round a light well. The old kilns fire the tiles for the new.",
 "ou": "236 studios at a third of market rent, a market every Saturday under the vault, and the wood kiln firing again.",
 "m": [["236", "Studios for makers"], ["66 m", "The clay stack"], ["86 m", "Tile-vaulted street"]], "tl": [[2021, "Brief and feasibility"], [2022, "Design"], ["2023–2024", "Delivery"], [2025, "Completion"]], "sc": ["Architecture", "Interiors", "Structural design"], "aw": null, "h": 1907402849, "del": ["Visualisations ×12", "BIM model (IFC)", "Site plan 1:500", "Floor plans 1:100", "Sections 1:100", "Physical model 1:200", "Specification", "Concept report", "Elevations 1:100"]},

{"s": "harbour-clinic", "t": "Harbour Clinic", "d": "A", "ty": "Health · Community clinic", "l": "Esbjerg", "c": "Denmark", "y": 2024, "st": "Study project", "cl": "", "sz": "6,000 m²", "tm": "S. Debnath", "sh": 24,
 "sum": "A garden court of red timber and a lighthouse of care on the harbour, joined by a glass link.",
 "ch": "A clinic for a town that distrusts big hospitals, on a corner of the harbour beside the old fishing warehouses.",
 "ap": "We kept a one-storey court of consulting rooms round a healing garden and set beside it a round tower under a net of oak laths, a planted ramp winding twice round it, a lantern whose light turns over the harbour.",
 "ou": "Patients wait in the café at the foot of the tower, walk the spiral garden between visits, and the lantern has become the harbour’s night mark.",
 "m": [["38", "Consulting rooms"], ["32 m", "The lighthouse"], ["2 turns", "The spiral garden"]], "tl": [[2020, "Brief and feasibility"], [2021, "Design"], ["2022–2023", "Delivery"], [2024, "Completion"]], "sc": ["Landscape", "Public realm", "Interiors"], "aw": null, "h": 4204476523, "del": ["Specification", "Sections 1:100", "Physical model 1:200", "Concept report", "Material board", "Detail drawings 1:5", "BIM model (IFC)", "Site plan 1:500", "Visualisations ×12"]},

{"s": "orchard-house", "t": "Orchard House", "d": "A", "ty": "Residential · Private house", "l": "Zealand", "c": "Denmark", "y": 2022, "st": "Study project", "cl": "", "sz": "590 m²", "tm": "S. Debnath", "sh": 25,
 "sum": "A cloister of turf-roofed rooms round ten old apple trees, a tall black barn, and a timber bridge that flies between the crowns.",
 "ch": "An old orchard of 42 heritage trees that the owners refused to lose, with a view south across open fields.",
 "ap": "We wrapped a U of low turf-roofed rooms round ten of the trees, raised its north range into a tall barn of tarred boards with a loft, and from the loft sent a timber truss bridge south between the crowns to a glass prow over the fields.",
 "ou": "Every tree survived; the court under the apples is where the family eats from May to October, and the library on the bridge is the room everyone fights over.",
 "m": [["42", "Orchard trees kept"], ["+5.0 m", "The canopy bridge"], ["590 m²", "Floor area"]], "tl": [[2018, "Brief and feasibility"], [2019, "Design"], ["2020–2021", "Delivery"], [2022, "Completion"]], "sc": ["Façade design", "Heritage", "Interiors"], "aw": null, "h": 4243844061, "del": ["Detail drawings 1:5", "Visualisations ×12", "Specification", "Site plan 1:500", "Physical model 1:200", "Material board", "BIM model (IFC)", "Sections 1:100", "Floor plans 1:100"]},

{"s": "signal-station", "t": "Signal Station", "d": "A", "ty": "Transport · Station building", "l": "Aarhus", "c": "Denmark", "y": 2025, "st": "Study project", "cl": "", "sz": "3,430 m²", "tm": "S. Debnath", "sh": 26,
 "sum": "A red folded roof over the light-rail terminus, rising fold by fold to a timber bridge hall over the tracks.",
 "ch": "A busy terminus on a narrow strip between two listed buildings, with the tracks cutting the shopping street off from the new quarter to the north.",
 "ap": "We folded a roof of red glulam plates over both platforms and lifted a bridge hall over all three tracks, with glass lifts to each platform, station steps from the plaza and a signal lantern whose light follows the trams.",
 "ou": "The bridge has become the short way north for the whole district, and on summer evenings the steps are full long after the last tram.",
 "m": [["+11 m", "The bridge over the tracks"], ["24", "Oak seats on the station steps"], ["3,430 m²", "Station area"]], "tl": [[2021, "Brief and feasibility"], [2022, "Design"], ["2023–2024", "Delivery"], [2025, "Completion"]], "sc": ["Façade design", "Architecture", "Heritage"], "aw": null, "h": 1110539024, "del": ["Physical model 1:200", "Material board", "Sections 1:100", "Site plan 1:500", "Axonometric", "Floor plans 1:100", "Elevations 1:100", "Specification", "BIM model (IFC)"]},

{"s": "quarry-theatre", "t": "Quarry Theatre", "d": "A", "ty": "Cultural · Open-air theatre", "l": "Skåne", "c": "Sweden", "y": 2023, "st": "Study project", "cl": "", "sz": "2,900 m²", "tm": "S. Debnath", "sh": 27,
 "sum": "A bowl of fourteen brick tiers on the floor of a limestone quarry, after the Muktamancha at Jahangirnagar University.",
 "ch": "A disused quarry 24 m deep, with natural acoustics, a pond on its floor and no way down for anyone who cannot climb.",
 "ap": "We set a bowl of red brick on brick vaults round a round orchestra and a stage open on three sides, crowned it with an arcade and two walks, and made two step-free routes down: a brick drum with lifts and the bench walk, ramps on brick arches down the old benches.",
 "ou": "On summer nights 1,250 people sit in the brick, the iron frame glows over the stage and nobody needs a microphone.",
 "m": [["14", "Brick tiers, as at JU"], ["1,250", "Seats"], ["2", "Step-free routes down 24 m"]], "tl": [[2019, "Brief and feasibility"], [2020, "Design"], ["2021–2022", "Delivery"], [2023, "Completion"]], "sc": ["Architecture", "Public realm", "Heritage"], "aw": null, "h": 3004404719, "del": ["Concept report", "Axonometric", "Physical model 1:200", "Elevations 1:100", "BIM model (IFC)", "Sections 1:100", "Site plan 1:500", "Material board", "Detail drawings 1:5"]},

{"s": "hav-arena", "t": "Hav Arena", "d": "A", "ty": "Sport · Football stadium", "l": "Esbjerg", "c": "Denmark", "y": 2027, "st": "Study project", "cl": "", "sz": "41,600 seats", "tm": "S. Debnath", "sh": 28,
 "sum": "A storm dyke on the harbour that opens to hold a stadium, roofed with 96 blades from retired wind turbines.",
 "ch": "A flat harbour site exposed to North Sea gales and storm surges, and a club that wanted a home that belonged to the coast.",
 "ap": "We grew the harbour's new storm dyke into a dune round a bowl in two tiers, set a steel ring on twelve masts over it and hung 96 decommissioned turbine blades from the ring as the roof.",
 "ou": "The dyke guards the harbour, its slopes are a park all week, and on match nights 41,600 people sit under the blades that once turned offshore.",
 "m": [["41,600", "Seats"], ["96", "Re-used turbine blades"], ["12 m", "Storm dyke"]], "tl": [[2024, "Brief and study"], [2025, "Design"], [2027, "First phase"], [2030, "Completion"]], "sc": ["Public realm", "Structural design", "Heritage"], "aw": null, "h": 689326602, "del": ["Floor plans 1:100", "Detail drawings 1:5", "Elevations 1:100", "Concept report", "Sections 1:100", "Site plan 1:500", "Material board", "Visualisations ×12", "BIM model (IFC)"]},

{"s": "cordas-bridge", "t": "Cordas Bridge", "d": "A", "ty": "Infrastructure · Road, tram and foot bridge", "l": "Porto", "c": "Portugal", "y": 2028, "st": "Study project", "cl": "", "sz": "387 m long", "tm": "S. Debnath", "sh": 29,
 "sum": "Three white stones skip across the Douro, carrying a street of trams, buses, bicycles and two promenades.",
 "ch": "Two historic riverbanks, a flood-prone river busy with boats, and a World Heritage skyline of iron bridges that a new crossing must not compete with.",
 "ap": "Three shallow vaults of white concrete skip across the river like a stone thrown from the Ribeira, each skip a little shorter than the last; a deck 40 m wide rests on them on slender struts, and where the stone touches the water the piers are ringed by floating timber ripples.",
 "ou": "The Ribeira and Gaia are joined by a street over the river: a tram every four minutes, a sunset belvedere, and stairs down to the water for the rabelo boats and the swimmers.",
 "m": [["3", "Stones: 110, 86, 66 m"], ["40 m", "Deck: tram, bus, road, bikes, walks"], ["387 m", "Tunnel to tunnel"]], "tl": [[2025, "Brief and study"], [2026, "Design"], [2028, "First phase"], [2031, "Completion"]], "sc": ["Heritage", "Interiors", "Architecture"], "aw": null, "h": 1584056377, "del": ["Visualisations ×12", "Physical model 1:200", "Detail drawings 1:5", "Sections 1:100", "Elevations 1:100", "Concept report", "Axonometric", "Material board", "Site plan 1:500"]},

{"s": "saline-hotel", "t": "Saline Hotel", "d": "A", "ty": "Hospitality · Lagoon hotel", "l": "Aveiro", "c": "Portugal", "y": 2028, "st": "Study project", "cl": "", "sz": "11,200 m²", "tm": "S. Debnath", "sh": 31,
 "sum": "A tower of X-braced white cubes balanced round a white core like a growing crystal of salt, on an island in the salt pans of the Ria de Aveiro.",
 "ch": "Working salt pans on a fragile lagoon, where any building must respect the birds, the water and the harvest, and must stand above a rising sea.",
 "ap": "We put 120 rooms and 12 suites in one tower of X-braced white cubes, balanced tier by tier round a white concrete core like a crystal of salt growing, on a small island in a ring of water; the rest of the 18 ha goes back to the pans. The lobby, the restaurant and a spa in a pool of brine are glass cubes on the island; a sky bar reaches out at the top.",
 "ou": "A footprint of 0.4 ha on 18 ha of working pans, a landmark seen from Aveiro and the sea, and every room with a corner of glass on the pans or the lagoon.",
 "m": [["132", "Rooms and suites"], ["30", "Cubes"], ["93 m", "High"]], "tl": [[2025, "Brief and study"], [2026, "Design"], [2028, "First phase"], [2031, "Completion"]], "sc": ["Architecture", "Public realm", "Heritage"], "aw": null, "h": 2680841052, "del": ["Concept report", "BIM model (IFC)", "Site plan 1:500", "Visualisations ×12", "Elevations 1:100", "Axonometric", "Sections 1:100", "Specification", "Material board"]},

{"s": "falesia-resort", "t": "Falésia Resort · Site 1", "d": "A", "ty": "Hospitality · Cliff resort", "l": "Algarve", "c": "Portugal", "y": 2030, "st": "Study project", "cl": "", "sz": "27,100 m²", "tm": "S. Debnath", "sh": 32,
 "sum": "Seven twisted white towers on a cliff top in the Algarve, every floor turned on the one below, every villa a whole floor looking at the Atlantic.",
 "ch": "A cove of soft ochre sandstone cliffs, a plateau of umbrella pines, and the wish that every villa should see the open sea.",
 "ap": "We set seven identical towers on the cliff top, three in front following the edge and four behind in the gaps, so no villa looks at another. Each tower turns 6° a floor round a fixed core and a ring of columns; every floor is one villa with glass and a deck all round. One road and the car parks stay on the land side; a promenade, a restaurant with an infinity pool and a glass lift to the beach sit on the edge.",
 "ou": "Seventy whole-floor villas, every one on the open Atlantic, on seven small footprints among the pines.",
 "m": [["70", "Whole-floor villas"], ["7", "Twisted towers"], ["37 m", "High"]], "tl": [[2026, "Brief and feasibility"], [2027, "Design"], ["2028–2029", "Delivery"], [2030, "Completion"]], "sc": ["Public realm", "Structural design", "Interiors"], "aw": null, "h": 2069312192, "del": ["Detail drawings 1:5", "Elevations 1:100", "Site plan 1:500", "BIM model (IFC)", "Specification", "Floor plans 1:100", "Physical model 1:200", "Sections 1:100", "Axonometric"]},

{"s": "falesia-headland", "t": "Falésia Headland · Site 2", "d": "A", "ty": "Hospitality · Cliff resort", "l": "Algarve", "c": "Portugal", "y": 2030, "st": "Study project", "cl": "", "sz": "30,800 m²", "tm": "S. Debnath", "sh": 33,
 "sum": "The second site of the Falésia Resort: seven round terraced towers on a headland with the sea on three sides, every villa a whole floor ringed by a garden terrace.",
 "ch": "A headland of ochre sandstone pushing out into the Atlantic, 1.4 km east of the cove, exposed to the wind and open to the sea on three sides.",
 "ap": "On the headland we set seven identical round towers, three in front and four behind in the gaps. Each steps in a little floor by floor like stacked plates, so every whole-floor villa has a deck all round with planted troughs at the step. The road and the car parks stay behind; a promenade, a restaurant with an infinity pool and a lift down to a small beach sit on the edge.",
 "ou": "Seventy whole-floor villas with the open sea on three sides, round towers that shed the wind, and a garden ring on every floor.",
 "m": [["70", "Whole-floor villas"], ["7", "Terraced drums"], ["37 m", "High"]], "tl": [[2026, "Brief and feasibility"], [2027, "Design"], ["2028–2029", "Delivery"], [2030, "Completion"]], "sc": ["Public realm", "Structural design", "Landscape"], "aw": null, "h": 2147642626, "del": ["Floor plans 1:100", "Site plan 1:500", "Visualisations ×12", "Detail drawings 1:5", "Physical model 1:200", "Elevations 1:100", "Axonometric", "Sections 1:100", "BIM model (IFC)"]},

{"s": "lys-station", "t": "Lys Station", "d": "A", "ty": "Transport · Metro station", "l": "Malmö", "c": "Sweden", "y": 2027, "st": "Study project", "cl": "", "sz": "14,400 m² under one roof", "tm": "S. Debnath", "sh": 12,
 "sum": "A metro station under one timber swell, 173 m long, carried by five great trees that rise from the platform.",
 "ch": "A new metro line under a busy street, and a station that would otherwise be a staircase into a tunnel box.",
 "ap": "We cut the street open to the trains and roofed the whole opening with the timber swell of our old market roof, sixteen times bigger. Five glulam trees stand on the island platform and fork to the roof; ten coloured pavilions line the square above.",
 "ou": "Daylight and rain reach the platform, the square is a covered public room, and the trains are part of the city again.",
 "m": [["172.8 m", "Roof length"], ["5 + 8", "Timber trees"], ["10.5 m", "Platform depth"]], "tl": [[2024, "Brief and study"], [2025, "Design"], [2027, "First phase"], [2030, "Completion"]], "sc": ["Interiors", "Façade design", "Architecture"], "aw": null, "h": 1139470778, "del": ["Axonometric", "Site plan 1:500", "Detail drawings 1:5", "Visualisations ×12", "Floor plans 1:100", "Concept report", "BIM model (IFC)", "Sections 1:100", "Specification"]}
];
const BY=Object.fromEntries(P.map(p=>[p.s,p]));
const FEAT=["falesia-resort", "kiln-studios", "lys-station", "hav-arena", "terrace-market", "quarry-theatre"];
const TEAM=[{id:'founder',k:'S. Debnath',i:AL_SITE.founder.name[0],n:AL_SITE.founder.name,r:AL_SITE.founder.role,focus:AL_SITE.founder.focus,bio:AL_SITE.founder.bio}];
const ARTS=[
 {
  "id": "carbon",
  "cat": "Research",
  "date": "12 Nov 2026",
  "min": 6,
  "t": "What 1,100 tonnes of stored carbon looks like in a library",
  "ex": "How we counted the carbon in Tidewater’s glulam frame, and what the number changed in the design.",
  "body": [
   "When we started Tidewater Library we set a carbon budget before we drew a single wall. Timber stores carbon as it grows, so a glulam frame is a carbon store as well as a structure. We counted it tree by tree.",
   "The result, around 1,100 tonnes, changed the design. We moved the stairs to keep spans short, cut a basement level and reused the old harbour piles to avoid new concrete.",
   "The lesson for other projects is simple: measure early and measure often. A number on the wall in week one is worth more than a report in month twelve."
  ],
  "rel": [
   "tidewater-library",
   "northlight-school"
  ]
 },
 {
  "id": "chimney",
  "cat": "Practice",
  "date": "28 Oct 2026",
  "min": 5,
  "t": "Keep the chimney: a case for adaptive reuse",
  "ex": "Why Atrium Works began with a survey of what could stay.",
  "body": [
   "At Atrium Works the first drawing was not a plan but a survey: which walls, floors and roofs were sound enough to keep? The answer was ninety-two percent of the structure.",
   "Keeping the chimney meant keeping a landmark that the district already recognised. It also meant accepting constraints, such as odd floor heights and thick walls, that produced the best rooms in the building.",
   "Reuse is not a compromise. It is the most reliable way we know to get character, speed and a low carbon footprint at once."
  ],
  "rel": [
   "atrium-works"
  ]
 },
 {
  "id": "site",
  "cat": "Site notes",
  "date": "04 Oct 2026",
  "min": 4,
  "t": "A month on the ground before the first sketch",
  "ex": "Our site-first method, and the small observation that decided the plan for Fold House.",
  "body": [
   "We spend a month on every site before designing. We walk it at dawn and dusk, note where water collects, where people cut corners and where the wind turns.",
   "At Fold House the observation that decided the plan was a sun patch that crossed the clearing at eleven.",
   "Those small things are free to notice and expensive to discover late. They are also why a building can seem to belong where it is."
  ],
  "rel": [
   "fold-house"
  ]
 }
];
const PROCESS=[
 [
  "01",
  "Site and brief",
  "A month on the ground: sun, water, wind, walking routes. We set a carbon baseline before the first sketch."
 ],
 [
  "02",
  "Concept and model",
  "Physical models at 1:200, daylight and energy studies. We test five ideas and keep the one that survives."
 ],
 [
  "03",
  "Detail and code",
  "Full-scale mock-ups, material samples and, for plans, a design code that protects the idea after we leave."
 ],
 [
  "04",
  "Build and return",
  "We supervise on site and come back after the first winter to see how the place actually behaves."
 ]
];
