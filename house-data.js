// ============================================================
// HOUSE DATA - edit this file to change the house.
// Units: feet. x runs from the back (0, south-west) to the road (60, north-east).
// z runs from the north-west neighbour wall (0) to the south-east wall (24.5).
// Room row: [name, type, x0, x1, z0, z1]
// Types: room, wet (bath/kitchen/utility), shop, stair (common), istair (family),
//        path (corridor), open (open to sky with floor), air/void (no floor), godown
// Levels: 0 = ground, 1 = first floor, 2 = second floor.
// ============================================================

// ---------- What is already built (owner's drawings 03 + 04; 2 Dec 2026: ground floor and the 1st-floor shops are done) ----------
// Front block = 22'9 3/4" from the road, so the wall between the home and the shops sits at x = 60 - 22.75 = 37.25.
// Shop 1 is 12'3" deep from the north-west wall, Shop 2 is 8'11", the corridor along the south-east wall takes the rest.
// The stair box (about 8 x 8.8 ft) sits behind Shop 2, against the home wall. Ground-floor toilet about 8.5 x 8.5 ft on the SE wall.
// The home part (everything behind x = 37.25 on the 1st floor, and the whole 2nd floor) is not built yet: that is what is designed here.
const HX=37.25;                       // built wall between the home and the shops / stair
const STAIR=[37.25,45.25,12.4,21.2];   // built common stair box [x0,x1,z0,z1]
const WELL=[20,30,13.5,17.5];          // light-and-air slot, 10 x 4 ft, between the dining table and the kitchen glass: open in the
                                       // 2nd-floor slab, vented skylight on the roof (owner, 2 Dec 2026: the 10 x 7.5 ft well took too much space)

// Planning grid for the home (one bay pattern on both floors so walls, beams and bathrooms stack):
// x 2.5 back-court wall | 14.5 bedroom wall | 20 service spine | 30 | 37.25 built wall
// z 0 NW wall | 10 / 12.25 | 17.5 | 24.5 SE wall
const LV=[
[['Godown','godown',0,37.25,0,24.5],['Toilet','wet',23.4,31.9,16,24.5],
['Shop','shop',37.25,60,0,12.4],['Common stair','stair',37.25,45.25,12.4,21.2],['Shop','shop',45.25,60,12.4,21.2],
['Back entry corridor','path',37.25,60,21.2,24.5]],
[['Back court','open',0,2.5,0,24.5],
['Bedroom 1','room',2.5,14.5,0,12.25],['Bedroom 2','room',2.5,14.5,12.25,24.5],
['Bath 1','wet',14.5,20,0,7],['Lobby','room',14.5,20,7,17.5],['Common bath','wet',14.5,20,17.5,24.5],
['Living','room',20,37.25,0,10],['Dining hall','room',20,37.25,10,17.5],
['Kitchen','wet',20,33,17.5,24.5],['Foyer','room',33,37.25,17.5,24.5],
['Shop','shop',37.25,60,0,12.4],['Common stair','stair',37.25,45.25,12.4,21.2],['Shop','shop',45.25,60,12.4,21.2],
['Passage','path',37.25,60,21.2,24.5]],
[['','air',0,2.5,0,24.5],
['Master bed','room',2.5,14.5,0,12.25],['Bedroom 3','room',2.5,14.5,12.25,24.5],
['Master bath','wet',14.5,20,0,7],['Gallery','room',14.5,20,7,17.5],['Bath 2','wet',14.5,20,17.5,24.5],
['Lounge','room',20,37.25,0,13.5],['Void','void',20,30,13.5,17.5],['Study nook','room',30,37.25,13.5,17.5],
['Store','room',20,25,17.5,24.5],['Laundry','wet',25,30,17.5,24.5],['Landing','room',30,37.25,17.5,24.5],
['Bath 3','wet',37.25,45.25,0,6.5],['Hall','room',37.25,45.25,6.5,12.4],['Stair','stair',37.25,45.25,12.4,21.2],['Upper lobby','room',37.25,45.25,21.2,24.5],
['Bedroom 4','room',45.25,56,0,12.4],['Deck','open',56,60,0,12.4],['Sit-out','open',45.25,60,12.4,24.5]]];
const BASE=[0,10.5,21];
// Door openings: [level, 'x' or 'z' (which coordinate the wall sits on), wall position, from, to]
const gaps=[
// ground floor (as built)
[0,'z',0,37.25,60], // owner, 14 Nov 2026: no wall of our own on the north-west side of the front shop (ground floor)
[0,'x',37.25,21.5,24.3],[0,'z',21.2,38,44.8],[0,'z',16,25,27.5],[0,'x',60,3,9],[0,'x',60,14,19],[0,'z',12.4,45.4,48.6],
// 1st floor: shops + stair (as built), home door at the end of the corridor
[1,'z',21.2,38,44.8],[1,'z',21.2,48,52],[1,'z',12.4,45.4,48.6],[1,'x',37.25,21.5,24.3],
// 1st floor home
[1,'z',17.5,33,37.25],          // foyer opens into the dining hall
[1,'z',10,20,37.25],            // living and dining hall are one open room
[1,'x',20,7,17.5],              // lobby open to the hall
[1,'x',14.5,8.8,11.6],[1,'x',14.5,3.6,6.4],[1,'x',14.5,13,15.8],[1,'z',17.5,16.6,19.2],[1,'z',17.5,29.8,32.6],
[1,'x',2.5,20,22.6],            // Bedroom 2 -> back court (drying)
// 2nd floor
[2,'z',21.2,38,44.8],[2,'x',37.25,21.5,24.3],[2,'x',45.25,21.5,24.2],
[2,'z',17.5,30,37.25],[2,'z',13.5,30,37.25],[2,'x',20,7,13.5],[2,'x',37.25,6.8,9.8],
[2,'x',14.5,8.8,11.6],[2,'x',14.5,3.6,6.4],[2,'x',14.5,13,15.8],[2,'x',14.5,19.8,22.4],[2,'z',17.5,16.6,19.2],
[2,'x',30,19,21.6],[2,'x',25,19.5,22.1],
[2,'z',6.5,39,41.8],[2,'x',45.25,8,11],[2,'x',56,4,7]];
// Walls forced to glass: same format as gaps
const glassE=[[1,'z',17.5,20,29.6]]; // kitchen looks into the skylit dining hall over the front counter (glass above 3 ft)
// Walls forced solid even if they face an open space: [level,'x'|'z',fixed,from,to]
const solidE=[];

// Extra walls not made by a room's edges: [level, 'x' or 'z' (which coordinate the wall sits on), wall position, from, to]
// Owner, 14 Nov 2026: the shop corridor has an outer wall along the south-east side on the ground and 1st floors.
const extraWalls=[[0,'z',24.5,37.25,60],[1,'z',24.5,37.25,60]];

// Walls built only part of their height on site today (shown with "Site today" ticked):
// [level, 'x' or 'z', wall position, from, to, height built so far in ft]
// Owner, 14 Nov 2026: the corridor's outer wall is about half-height on the ground and 1st floors.
const siteHalf=[[0,'z',24.5,37.25,60,5],[1,'z',24.5,37.25,60,5]];

// Wall changes made in the model's Edit mode and made permanent (pasted from "Copy my changes"):
// {op:'del'|'h'|'add', lv:level, ax:'x' (wall runs along x) or 'z', f: fixed coordinate, a0..a1: extent, h: height ft}
const wallEdits=[];

// Skylights over 2nd-floor rooms: [room, x0, x1, z0, z1]
// Fixed toughened glass on a raised curb with a steel grille under it (security), a vented gap for hot air.
const skylights=[['Master bath',15.2,18.2,2,5.5],['Bath 2',16.5,19.5,19.2,22.8],['Laundry',25.6,28.2,18.4,22.4],['Store',20.6,24.4,18.6,21.8],
['Landing',30.8,36.4,18.4,22.4],['Lounge',32.5,36.5,2.5,8],['Hall',38,44.5,7.2,11.7],['Bath 3',38.5,43,1.6,5.6]];
// High frosted, louvred ventilators (7 to 8.5 ft up) in solid walls: [level, 'x'|'z', wall position, from, to]
const ventilators=[];

// Look-inside viewpoints: [button name, level, eye x, eye z, look-at x, look-at z, look up/down]
const spots=[['Entrance view',1,36,20.5,22,12,0],['Living',1,35.5,8.5,20,3,0],['Dining hall',1,35,13.5,20,13.5,1.5],['Kitchen',1,32,21,20,21,-0.4],
['Lobby',1,21,16.5,15,8,0],['Bedroom 1',1,13.5,10.8,3,3,0],['Bedroom 2',1,13.5,13.8,3,22,0],
['Master bed',2,13.5,10.8,3,3,0],['Bedroom 3',2,13.5,13.8,3,22,0],['Gallery by the slot',2,15.5,8,25,15.5,-2.5],['Lounge',2,36,11,21,5,0],
['Upper lobby',2,44,23,32,20,0],['Bedroom 4',2,46.5,10.5,60,4,0],['Sit-out',2,46.5,23,60,13,0]];

// ============================================================
// FURNITURE AND FITTINGS
// [level, name, x0, x1, z0, z1, height above floor, item height, material, show label (1/0), span (1 = may cross an open boundary)]
// Materials: wood, fabric, linen, steel, white, black, counter, stone, glass, plant, concrete
// ============================================================
const FURN=[];
const F_=(l,n,x0,x1,z0,z1,y,h,m,lab,span)=>FURN.push([l,n,x0,x1,z0,z1,y,h,m,lab||0,span||0]);
// bed with headboard against the z0 wall (queen ~5 x 6.5 ft)
const bedAt=(l,x0,x1,z0,z1,lab)=>{F_(l,lab||'Bed',x0,x1,z0,z1,0,1.8,'linen',1);F_(l,'Headboard',x0,x1,z0-0.4,z0,0,3.6,'wood');};
// bed with headboard against the z24.5 wall
const bedSE=(l,x0,x1,z0,z1,lab)=>{F_(l,lab||'Bed',x0,x1,z0,z1,0,1.8,'linen',1);F_(l,'Headboard',x0,x1,z1,z1+0.4,0,3.6,'wood');};

// ---------- 1st floor ----------
// Bedroom 1 (grandparents, 12 x 12.25 ft): queen bed, bath door right beside the bed (2.8 ft, no step), 7.5 ft sliding wardrobe
bedAt(1,6,11.5,0.6,7.1,'Bed (queen)');F_(1,'Bedside table',4.6,5.8,0.4,1.8,0,1.8,'wood');F_(1,'Bedside table',11.7,12.4,0.4,1.8,0,1.8,'wood');
F_(1,'Sliding wardrobe',3,10.5,10.3,12.1,0,7,'wood',1);F_(1,'Easy chair',2.8,4.6,6.8,8.6,0,2.6,'fabric');F_(1,'Rug',6.3,11.2,7.4,9.8,0,0.03,'fabric');
// Bath 1 (en suite, 5.5 x 7 ft = 38 sq ft): step-free shower with fold-down seat, grab bars
F_(1,'WC',15,16.4,0.3,1.7,0,1.3,'white');F_(1,'Grab bar',14.6,14.65,0.5,2.6,2.6,0.1,'steel',1);F_(1,'Basin',16.8,18.3,0.2,1.2,2.6,0.5,'white');
F_(1,'Shower glass',17.4,17.45,4.4,7,0,6.5,'glass');F_(1,'Fold-down shower seat',19.2,19.9,5.2,6.4,1.5,0.15,'wood',1);F_(1,'Grab bar',19.9,19.95,3.4,5,2.8,0.1,'steel');
// Lobby: inverter + cleaning cupboard (vented) in the corner, clear of all three doors
F_(1,'Inverter & cleaning cupboard',14.6,16.1,16,17.4,0,7,'wood',1);
// Common bath (5.5 x 7 ft): basin, WC, shower
F_(1,'Towel & linen niche',14.6,15.5,19.8,21,0,7,'wood');F_(1,'Basin',18.8,19.8,19.8,21,2.6,0.5,'white');
F_(1,'WC',16.2,17.6,23,24.3,0,1.3,'white');F_(1,'Shower glass',17.9,17.95,21.6,24.5,0,6.5,'glass');
// Bedroom 2 (guest / study, 12 x 12.25 ft): queen bed head on the SE wall, desk at the back-court window, sliding wardrobe
bedSE(1,6,11.5,17.5,24,'Bed (queen)');F_(1,'Bedside table',4.7,5.8,22.8,24.2,0,1.8,'wood');F_(1,'Bedside table',11.7,12.4,22.8,24.2,0,1.8,'wood');
F_(1,'Desk',2.8,4.4,12.8,16.2,0,2.5,'wood',1);F_(1,'Desk chair',4.6,5.8,13.9,15.1,0,2.8,'fabric');
F_(1,'Sliding wardrobe',6.5,12,12.45,14.4,0,7,'wood',1);
// Living (17.25 x 10 ft): TV on the NW wall, 3-seater facing it 7 ft away, two armchairs, puja niche in the NE corner
F_(1,'TV unit',23.5,31.5,0.25,1.7,0,1.5,'wood');F_(1,'TV',25,30,0.25,0.4,2.5,3.2,'black',1);
F_(1,'Sofa',23.5,30.5,6.8,9.7,0,1.5,'fabric',1);F_(1,'Sofa back',23.5,30.5,9.1,9.7,1.5,1.5,'fabric');
F_(1,'Coffee table',25,29,3.8,5.6,0,1.3,'wood');F_(1,'Rug',22.5,31.5,2.5,9.9,0,0.03,'linen');
F_(1,'Armchair',32,34,3.3,5.3,0,2.6,'fabric');F_(1,'Armchair',32,34,5.8,7.8,0,2.6,'fabric');
F_(1,'Puja niche',35.4,37,0.3,2.2,0,4,'wood',1);
// Dining hall (17.25 x 7.5 ft) under the glass skylight: 5.5 x 3 ft table, 3 chairs on the living side, a bench on the kitchen side (seats 6)
F_(1,'Dining table (6)',22.75,28.25,12.4,15.4,0,2.5,'wood',1);
[23.9,25.5,27.1].forEach(x=>F_(1,'Chair',x-0.7,x+0.7,11,12.4,0,1.6,'wood'));
F_(1,'Dining bench (3)',23,28,15.6,16.8,0,1.5,'wood',1);
F_(1,'Crockery sideboard',35.2,37,12,16.5,0,3,'wood',1);
// Foyer (4.25 x 7 ft): shoe bench with a wall cabinet above, home DB beside Duct E
F_(1,'Shoe bench',33.1,34.3,19,22.9,0,1.5,'wood',1);F_(1,'Shoe cabinet (wall-hung)',33.1,34.3,19,22.9,4.5,3,'wood');
// Kitchen (13 x 7 ft) parallel: back counter (hob + chimney by Duct K, microwave, RO), front counter under the glass with the sink
// facing the dining table. 3.2 ft working aisle. Fridge + tall pantry by the door. The kitchen sits over the ground-floor toilet.
F_(1,'Kitchen counter',20.2,28.5,22.5,24.4,0,3,'counter');F_(1,'Hob',26.2,28.3,23,24,3,0.1,'black',1);
F_(1,'Chimney',26.2,28.3,23.3,24.4,5.8,2,'steel',1);F_(1,'Chimney duct to Duct K',28.3,28.55,23.6,24.3,7.8,0.6,'steel');
F_(1,'LPG cabinet (vented)',26.3,27.5,22.44,22.5,0,2.6,'wood',1);F_(1,'Microwave',20.4,21.5,23.3,24.3,3,1,'steel',1);F_(1,'RO purifier',21.8,22.6,23.9,24.3,3.9,1,'white',1);
F_(1,'Wall cabinets',20.2,26,23.4,24.4,5,2.5,'white');
F_(1,'Kitchen counter',20.2,29.4,17.65,19.3,0,3,'counter');F_(1,'Sink',23,24.8,17.9,19,3,0.1,'steel',1);F_(1,'Dishwasher slot',25.2,26.5,19.3,19.36,0,2.6,'steel',1);
F_(1,'Fridge',30.2,32,22.5,24.4,0,6,'steel',1);F_(1,'Tall pantry',30.6,32.8,19.7,22.2,0,7,'wood',1);
// Back court drying rack
F_(1,'Drying rack',0.4,2.1,9,15,5.5,0.1,'steel',1);

// ---------- 2nd floor ----------
// Master bedroom (12 x 12.25 ft, SW): king bed, 9 ft sliding wardrobe, easy chair at the back-court window, bath beside the bed
bedAt(2,5.5,11.5,0.6,7.1,'Master bed (king)');F_(2,'Bedside table',4.2,5.3,0.4,1.8,0,1.8,'wood');F_(2,'Bedside table',11.7,12.4,0.4,1.8,0,1.8,'wood');
F_(2,'Sliding wardrobe',3,12.2,10.3,12.1,0,7,'wood',1);F_(2,'Easy chair',2.8,4.6,7.4,9.2,0,2.6,'fabric');F_(2,'Rug',5.5,11.5,7.4,9.8,0,0.03,'fabric');
// Master bath (5.5 x 7 ft, over Bath 1)
F_(2,'WC',15,16.4,0.3,1.7,0,1.3,'white');F_(2,'Basin',16.8,18.3,0.2,1.2,2.6,0.5,'white');F_(2,'Shower glass',17.4,17.45,4.4,7,0,6.5,'glass');
// Gallery: bookshelf; the rest stays clear, looking down into the dining hall through the glass balustrade
F_(2,'Bookshelf',14.6,15.4,16,17.4,0,7,'wood',1);
// Bath 2 (5.5 x 7 ft, over the common bath): en suite to Bedroom 3 and open to the gallery
F_(2,'Basin',18.8,19.8,19.8,21,2.6,0.5,'white');F_(2,'WC',16.4,17.8,23,24.3,0,1.3,'white');F_(2,'Shower glass',18.2,18.25,21.6,24.5,0,6.5,'glass');
// Bedroom 3 (son, 12 x 12.25 ft): queen bed, study desk at the window, sliding wardrobe
bedSE(2,6,11.5,17.5,24,'Bed (queen)');F_(2,'Bedside table',4.7,5.8,22.8,24.2,0,1.8,'wood');F_(2,'Bedside table',11.7,12.4,22.8,24.2,0,1.8,'wood');
F_(2,'Desk',2.8,4.4,12.8,16.2,0,2.5,'wood',1);F_(2,'Desk chair',4.6,5.8,13.9,15.1,0,2.8,'fabric');F_(2,'Sliding wardrobe',6.5,12,12.45,14.4,0,7,'wood',1);
// Family lounge (17.25 x 13.5 ft, over the living room and part of the old well): TV, sofa, bookshelves, reading corner by the slot
F_(2,'TV unit',24,30,0.25,1.7,0,1.5,'wood');F_(2,'TV',24.5,29.5,0.25,0.4,2.6,3.2,'black',1);
F_(2,'Sofa',23.5,30,6.8,9.7,0,1.5,'fabric',1);F_(2,'Sofa back',23.5,30,9.1,9.7,1.5,1.5,'fabric');F_(2,'Coffee table',25,28.5,3.8,5.4,0,1.3,'wood');
F_(2,'Bookshelves',32,36.9,0.25,1.4,0,7,'wood',1);F_(2,'Easy chair',33,34.8,3.4,5.2,0,2.6,'fabric');
F_(2,'Easy chair',23,24.8,11,12.8,0,2.6,'fabric');F_(2,'Easy chair',26,27.8,11,12.8,0,2.6,'fabric');F_(2,'Side table',25,25.8,11.5,12.3,0,2,'wood');
// Study nook (7.25 x 4 ft, open to the lounge): desk along the built wall, looking across the slot
F_(2,'Desk',35.3,37,13.7,17.3,0,2.5,'wood',1);F_(2,'Desk chair',33.8,35,14.9,16.1,0,2.8,'fabric');
// Store (5 x 7 ft) off the laundry: suitcases, linen, seasonal clothes
F_(2,'Store shelves',20.2,24.8,22.6,24.3,0,7,'wood',1);F_(2,'Store shelves',20.2,21.6,17.8,22.4,0,7,'wood');
// Laundry (5 x 7 ft, over the kitchen)
F_(2,'Washing machine',25.2,26.9,22.7,24.3,0,3,'white',1);F_(2,'Dryer (stacked)',25.2,26.9,22.7,24.3,3,2.8,'white');
F_(2,'Utility sink',27.1,28.4,23.4,24.3,0,3,'counter');F_(2,'Pulley drying rack',25.6,27.8,17.7,19.3,7.2,0.1,'steel',1);
// Bath 3 (8 x 6.5 ft, over Shop 1: sunken slab, double waterproofing)
F_(2,'WC',37.6,39,0.4,1.8,0,1.3,'white');F_(2,'Basin',40.5,42,0.3,1.4,2.6,0.5,'white');F_(2,'Shower glass',42.6,42.65,2.5,6.5,0,6.5,'glass');
// Bedroom 4 (10.75 x 12.4 ft, road side): queen bed, sliding wardrobe, door to the deck
bedAt(2,48.5,54,0.6,7.2,'Bed (queen)');F_(2,'Sliding wardrobe',45.45,47.1,0.4,6.8,0,7,'wood',1);F_(2,'Bedside table',47.3,48.3,0.5,1.8,0,1.8,'wood');F_(2,'Bedside table',54.2,55.4,0.5,1.8,0,1.8,'wood');F_(2,'Rug',48.5,54,7.6,10.2,0,0.03,'fabric');
// Sit-out
F_(2,'Planter',47.5,58,23,24.2,0,1.5,'concrete');F_(2,'Pulley drying rack',53,59,17,21,7,0.1,'steel',1);
F_(2,'Chair',47.2,48.8,14.2,15.8,0,1.6,'wood');F_(2,'Chair',51.2,52.8,14.2,15.8,0,1.6,'wood');F_(2,'Side table',49.3,50.7,14.3,15.7,0,2,'wood');

// ============================================================
// SERVICE DUCTS: run from the ground floor to above the terrace
// [name, x0, x1, z0, z1, what runs inside]
// ============================================================
const SHAFTS=[
['Duct A',18.6,20,0,1.4,'Bath 1 + Master bath: soil/waste stack, vent, exhaust'],
['Duct B',14.5,15.9,23.1,24.5,'Common bath + Bath 2: soil/waste stack, vent, exhaust'],
['Duct K',28.6,30,23.1,24.5,'Kitchen chimney duct, kitchen + laundry waste, AC drains (beside the ground-floor toilet stack)'],
['Duct C',43.85,45.25,0,1.4,'Bath 3: soil/waste stack, vent, exhaust (boxed through the shop below)'],
['Duct E',33,34.4,23.1,24.5,'Electrical riser: meters to floor boards, inverter, solar, CCTV, data']];
