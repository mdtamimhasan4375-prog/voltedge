/* VoltEdge — electronics megastore */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const img=id=>`images/${id}.jpg`;
const money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const store={get(k,d){try{const v=localStorage.getItem('voltedge_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('voltedge_'+k,JSON.stringify(v))}};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const stars=r=>'★★★★★'.slice(0,Math.round(r))+'☆☆☆☆☆'.slice(0,5-Math.round(r));

const CATS=[
{name:'Phones',img:1092644,icon:'📱'},{name:'Laptops & Tablets',img:303383,icon:'💻'},
{name:'TVs & Home Theatre',img:1201996,icon:'📺'},{name:'Audio',img:1649771,icon:'🎧'},
{name:'Gaming',img:3165335,icon:'🎮'},{name:'Wearables',img:437037,icon:'⌚'},
{name:'Cameras & Drones',img:90946,icon:'📷'},{name:'Smart Home & Appliances',img:1080721,icon:'🏠'}];

const PRODUCTS=[
{id:1,name:'Nexa X14 Pro 5G',brand:'Nexa',cat:'Phones',price:899,was:1049,rating:4.8,reviews:2314,img:1092644,stock:42,tag:'Best Seller',desc:'A 6.7-inch 120Hz AMOLED flagship with a 200MP main camera, all-day 5,400mAh battery and 80W fast charging that refills in 38 minutes.',specs:{Display:'6.7" AMOLED, 120Hz, 2600 nits',Processor:'Nexa N3 octa-core 3.2GHz',Camera:'200MP + 50MP ultra-wide + 12MP telephoto',Battery:'5,400mAh, 80W wired, 50W wireless','Water resistance':'IP68',Warranty:'2 years included'},variants:[{label:'256GB',add:0},{label:'512GB',add:120},{label:'1TB',add:260}]},
{id:2,name:'Orbitron A9',brand:'Orbitron',cat:'Phones',price:649,was:749,rating:4.7,reviews:1688,img:699122,stock:67,tag:'',desc:'Slim aluminium body, a bright 6.5-inch display and a camera tuned for night streets — the everyday phone that punches far above its price.',specs:{Display:'6.5" OLED, 120Hz',Processor:'Orbitron O7',Camera:'108MP main, 8MP ultra-wide',Battery:'5,000mAh, 65W fast charge','Water resistance':'IP67',Warranty:'2 years included'},variants:[{label:'128GB',add:0},{label:'256GB',add:80},{label:'512GB',add:190}]},
{id:3,name:'Nexa Lite 5G',brand:'Nexa',cat:'Phones',price:349,was:429,rating:4.6,reviews:942,img:404280,stock:8,tag:'Almost Gone',desc:'5G speed, a 5,000mAh battery and a clean, bloat-free interface at a price that leaves room in the budget for everything else.',specs:{Display:'6.4" LCD, 90Hz',Processor:'Nexa N1',Camera:'64MP main',Battery:'5,000mAh, 33W charge','Water resistance':'IP54',Warranty:'2 years included'},variants:[{label:'128GB',add:0},{label:'256GB',add:60}]},
{id:4,name:'AeroBook 14 Ultra',brand:'AeroBook',cat:'Laptops & Tablets',price:1199,was:1399,rating:4.9,reviews:1276,img:303383,stock:29,tag:'Best Seller',desc:'1.19kg of aluminium, a colour-accurate 2.8K display and 18 hours of battery. The laptop our own buyers carry between stores.',specs:{Display:'14" 2.8K IPS, 100% sRGB',Processor:'12-core 4.8GHz',Memory:'16GB LPDDR5',Storage:'512GB NVMe SSD',Battery:'Up to 18 hours',Warranty:'2 years included'},variants:[{label:'16GB / 512GB',add:0},{label:'32GB / 1TB',add:300},{label:'32GB / 2TB',add:520}]},
{id:5,name:'Vortex Blade 16 Gaming Laptop',brand:'Vortex',cat:'Laptops & Tablets',price:1799,was:2099,rating:4.8,reviews:864,img:1229861,stock:17,tag:'Gaming Pick',desc:'A 240Hz QHD panel, vapour-chamber cooling and a graphics chip that holds 120+ fps in the titles that matter.',specs:{Display:'16" QHD, 240Hz',Processor:'16-core 5.4GHz',Graphics:'Vortex G9 12GB',Memory:'32GB DDR5',Storage:'1TB NVMe SSD',Warranty:'2 years included'},variants:[{label:'32GB / 1TB',add:0},{label:'64GB / 2TB',add:450}]},
{id:6,name:'SlimBook Air 13',brand:'AeroBook',cat:'Laptops & Tablets',price:799,was:0,rating:4.7,reviews:1103,img:1181244,stock:54,tag:'',desc:'Silent, fanless and light enough to forget in your bag — built for lectures, cafes and long train rides.',specs:{Display:'13.3" IPS, 400 nits',Processor:'8-core 4.2GHz',Memory:'16GB',Storage:'256GB SSD',Battery:'Up to 15 hours',Warranty:'2 years included'},variants:[{label:'256GB',add:0},{label:'512GB',add:150},{label:'1TB',add:300}]},
{id:7,name:'Orbitron Tab S11',brand:'Orbitron',cat:'Laptops & Tablets',price:549,was:649,rating:4.8,reviews:731,img:1334597,stock:38,tag:'',desc:'An 11-inch 120Hz tablet with a pressure-sensitive pen in the box — sketch, stream and split-screen without slowing down.',specs:{Display:'11" LCD, 120Hz',Processor:'Orbitron O8',Battery:'8,400mAh',Pen:'VoltPen included',Audio:'Quad speakers',Warranty:'2 years included'},variants:[{label:'128GB Wi-Fi',add:0},{label:'256GB Wi-Fi',add:90},{label:'256GB 5G',add:220}]},
{id:8,name:'Nexa Tab Family Bundle',brand:'Nexa',cat:'Laptops & Tablets',price:699,was:899,rating:4.6,reviews:412,img:341523,stock:21,tag:'Bundle & Save',desc:'Two tablets and a phone-sized reader for the whole household, with parental controls and a shared charging dock.',specs:{Includes:'2 x 10.4" tablets, 1 x reader, dock',Display:'10.4" IPS',Storage:'128GB each, expandable',Battery:'7,000mAh each',Warranty:'2 years included'},variants:[{label:'Standard bundle',add:0},{label:'+ Keyboard cases',add:110}]},
{id:9,name:'VisionMax 55" QLED 4K TV',brand:'VisionMax',cat:'TVs & Home Theatre',price:749,was:999,rating:4.8,reviews:1957,img:1201996,stock:33,tag:'Best Seller',desc:'Quantum-dot colour, 120Hz for sport and games, and a matchday mode that keeps the ball sharp at full sprint.',specs:{Display:'55" QLED 4K, 120Hz',HDR:'Dolby Vision, HDR10+',Audio:'40W, Dolby Atmos',Smart:'VoltOS with all major apps',HDMI:'4 x HDMI 2.1',Warranty:'3 years included'},variants:[{label:'55 inch',add:0},{label:'65 inch',add:300},{label:'75 inch',add:650}]},
{id:10,name:'CineView 65" OLED Cinema TV',brand:'CineView',cat:'TVs & Home Theatre',price:1499,was:1899,rating:4.9,reviews:688,img:4009409,stock:12,tag:'Premium',desc:'Perfect blacks, a filmmaker mode calibrated in-store, and an anti-glare finish for bright living rooms.',specs:{Display:'65" OLED 4K, 120Hz',HDR:'Dolby Vision IQ',Audio:'60W 3.1.2 Atmos',Smart:'VoltOS, hands-free voice',HDMI:'4 x HDMI 2.1',Warranty:'3 years included'},variants:[{label:'65 inch',add:0},{label:'77 inch',add:700}]},
{id:11,name:'SonicPro ANC Headphones',brand:'SonicPro',cat:'Audio',price:299,was:399,rating:4.9,reviews:3412,img:1649771,stock:88,tag:'Best Seller',desc:'Adaptive noise cancelling that erases train rumble, 60 hours of battery and earcups you can wear through a whole workday.',specs:{Battery:'60 hours (ANC on)',ANC:'Adaptive, -42dB',Bluetooth:'5.3 multipoint',Charging:'USB-C, 10 min = 5 hours',Weight:'248g',Warranty:'2 years included'},variants:[{label:'Standard',add:0},{label:'+ Travel hard case',add:29}]},
{id:12,name:'CloudSoft Wireless Headphones',brand:'SonicPro',cat:'Audio',price:149,was:199,rating:4.7,reviews:1520,img:3394650,stock:64,tag:'',desc:'Feather-light on-ear comfort with warm, balanced sound and a fold-flat design for your bag.',specs:{Battery:'45 hours',Bluetooth:'5.3',Charging:'USB-C fast charge',Weight:'190g',Warranty:'2 years included'},variants:[{label:'Standard',add:0},{label:'+ Carry pouch',add:15}]},
{id:13,name:'BassLine Studio Headphones',brand:'BassLine',cat:'Audio',price:199,was:0,rating:4.6,reviews:893,img:3945667,stock:47,tag:'',desc:'40mm drivers tuned by working producers — deep, controlled bass without muddying vocals.',specs:{Driver:'40mm dynamic',Battery:'50 hours',Codecs:'AAC, LDAC',Cable:'Detachable 3.5mm included',Warranty:'2 years included'},variants:[{label:'Wireless',add:0},{label:'Wired studio edition',add:-30}]},
{id:14,name:'PulseBuds Pro Earbuds',brand:'Pulse',cat:'Audio',price:129,was:179,rating:4.7,reviews:2210,img:3780681,stock:120,tag:'Deal',desc:'Tiny buds, serious sound: ANC, wireless charging and an IPX5 build that shrugs off workouts and rain.',specs:{Battery:'8h buds, 32h with case',ANC:'Hybrid ANC','Water resistance':'IPX5',Charging:'USB-C + wireless',Warranty:'2 years included'},variants:[{label:'Standard case',add:0},{label:'Wireless-charge case',add:20}]},
{id:15,name:'RoseBeat Colour Edition Headphones',brand:'BassLine',cat:'Audio',price:119,was:159,rating:4.5,reviews:664,img:1037999,stock:39,tag:'',desc:'The CloudSoft comfort fit in a limited rose finish, with the same 45-hour battery and plush memory-foam cushions.',specs:{Battery:'45 hours',Bluetooth:'5.3',Weight:'195g',Charging:'USB-C',Warranty:'2 years included'},variants:[{label:'Rose',add:0},{label:'Rose + pouch',add:15}]},
{id:16,name:'StudioMonitor Pair + Interface',brand:'SonicPro',cat:'Audio',price:649,was:799,rating:4.8,reviews:377,img:164938,stock:9,tag:'Pro Audio',desc:'A matched pair of nearfield monitors with a USB audio interface — the exact setup in our in-store listening room.',specs:{Monitors:'2 x 5.25" bi-amped',Interface:'2-in / 2-out USB-C',Response:'45Hz – 24kHz',Includes:'Cables, isolation pads',Warranty:'3 years included'},variants:[{label:'5.25 inch pair',add:0},{label:'7 inch pair',add:200}]},
{id:17,name:'StrikePad Pro Controller',brand:'Vortex',cat:'Gaming',price:79,was:99,rating:4.8,reviews:2874,img:275033,stock:140,tag:'Best Seller',desc:'Hall-effect sticks that never drift, remappable back buttons and 40 hours per charge.',specs:{Sticks:'Hall-effect, anti-drift',Battery:'40 hours',Connection:'Bluetooth, 2.4GHz, USB-C',Extras:'4 remappable back buttons',Warranty:'2 years included'},variants:[{label:'Controller only',add:0},{label:'+ Charging dock',add:25}]},
{id:18,name:'StrikePad Classic Controller',brand:'Vortex',cat:'Gaming',price:59,was:79,rating:4.6,reviews:1930,img:1298601,stock:96,tag:'',desc:'The familiar layout, upgraded internals: clicky triggers, textured grips and instant pairing.',specs:{Battery:'30 hours',Connection:'Bluetooth, USB-C',Triggers:'Hall-effect analogue',Warranty:'2 years included'},variants:[{label:'Controller only',add:0},{label:'Twin pack',add:49}]},
{id:19,name:'Vortex VR One Headset',brand:'Vortex',cat:'Gaming',price:499,was:599,rating:4.7,reviews:845,img:3945683,stock:26,tag:'New',desc:'4K-per-eye clarity, pancake lenses and controllers that track without base stations. Try it in any VoltEdge store.',specs:{Display:'4K per eye, 120Hz',Tracking:'Inside-out, 6DoF',Storage:'256GB',Battery:'2.5 hours, hot-swap strap',Warranty:'2 years included'},variants:[{label:'256GB',add:0},{label:'512GB',add:100}]},
{id:20,name:'BattleStation RGB Desk Bundle',brand:'Vortex',cat:'Gaming',price:1299,was:1549,rating:4.8,reviews:529,img:3937174,stock:7,tag:'Bundle & Save',desc:'Gaming PC, 27-inch 180Hz monitor, mechanical keyboard and headset — one box, one evening, fully set up.',specs:{PC:'12-core CPU, Vortex G8 GPU',Monitor:'27" QHD 180Hz',Memory:'32GB DDR5',Storage:'1TB NVMe',Includes:'Keyboard, mouse, headset',Warranty:'3 years included'},variants:[{label:'Standard bundle',add:0},{label:'+ Streaming kit',add:180}]},
{id:21,name:'Vortex Console + Game Night Bundle',brand:'Vortex',cat:'Gaming',price:549,was:649,rating:4.9,reviews:1742,img:442576,stock:31,tag:'',desc:'The Vortex home console with two controllers and a year of VoltPlay online — game night, sorted.',specs:{Storage:'1TB SSD',Output:'4K 120Hz',Includes:'2 controllers, 12 months VoltPlay',Audio:'3D spatial audio',Warranty:'2 years included'},variants:[{label:'1TB',add:0},{label:'2TB',add:120}]},
{id:22,name:'PulseWatch S2',brand:'Pulse',cat:'Wearables',price:279,was:349,rating:4.8,reviews:1618,img:437037,stock:73,tag:'Best Seller',desc:'ECG, sleep coaching and a bright always-on display that still lasts ten days between charges.',specs:{Display:'1.43" AMOLED always-on',Health:'ECG, SpO2, sleep, HRV',Battery:'Up to 10 days','Water resistance':'5ATM',GPS:'Dual-band',Warranty:'2 years included'},variants:[{label:'41mm',add:0},{label:'46mm',add:30}]},
{id:23,name:'PulseFit Active Watch',brand:'Pulse',cat:'Wearables',price:179,was:229,rating:4.6,reviews:987,img:267394,stock:58,tag:'',desc:'Built for training: 120+ sport modes, offline maps and a strap that stays put through intervals.',specs:{Display:'1.32" AMOLED',Sports:'120+ modes',Battery:'Up to 14 days',GPS:'Built-in, offline maps',Warranty:'2 years included'},variants:[{label:'Standard strap',add:0},{label:'+ Extra sport strap',add:19}]},
{id:24,name:'ChronoSteel Hybrid Watch',brand:'ChronoSteel',cat:'Wearables',price:329,was:0,rating:4.7,reviews:431,img:2113994,stock:19,tag:'Premium',desc:'Real hands, hidden smarts: notifications, activity and sleep tracking in a brushed-steel chronograph.',specs:{Case:'44mm brushed steel',Battery:'Up to 30 days',Health:'Activity, sleep, heart rate','Water resistance':'10ATM',Warranty:'3 years included'},variants:[{label:'Steel strap',add:0},{label:'Leather strap',add:40}]},
{id:25,name:'Optix M50 Mirrorless Camera',brand:'Optix',cat:'Cameras & Drones',price:1099,was:1299,rating:4.9,reviews:762,img:90946,stock:15,tag:'Creator Pick',desc:'33MP sensor, 4K60 video and in-body stabilisation — the camera our photography desk recommends first.',specs:{Sensor:'33MP APS-C',Video:'4K60 10-bit',Stabilisation:'5-axis IBIS',Lens:'15-45mm kit included',Warranty:'3 years included'},variants:[{label:'Body + kit lens',add:0},{label:'+ 56mm f/1.4 portrait lens',add:349}]},
{id:26,name:'RetroCam Instant Film Camera',brand:'Optix',cat:'Cameras & Drones',price:149,was:189,rating:4.5,reviews:1105,img:1203803,stock:84,tag:'',desc:'Point, shoot, print — credit-card prints in 90 seconds with a selfie mirror and auto exposure.',specs:{Print:'Instant film, 90 seconds',Modes:'Auto, selfie, double exposure',Battery:'Rechargeable, 100 prints',Includes:'20-print starter pack',Warranty:'2 years included'},variants:[{label:'Camera + 20 prints',add:0},{label:'Camera + 60 prints',add:35}]},
{id:27,name:'SkyHawk 4K Drone',brand:'SkyHawk',cat:'Cameras & Drones',price:799,was:949,rating:4.7,reviews:538,img:442587,stock:22,tag:'',desc:'Under 249g, 34 minutes in the air and a 3-axis gimbal that makes every sunset look like a film still.',specs:{Camera:'4K60, 48MP stills','Flight time':'34 minutes',Range:'10km transmission',Weight:'249g',Warranty:'2 years included'},variants:[{label:'Standard',add:0},{label:'Fly More combo (3 batteries)',add:220}]},
{id:28,name:'UltraView 27" 4K Monitor',brand:'VisionMax',cat:'Laptops & Tablets',price:429,was:549,rating:4.8,reviews:1345,img:1029757,stock:44,tag:'',desc:'Factory-calibrated 4K IPS with USB-C 90W charging — one cable from laptop to a full desk setup.',specs:{Display:'27" 4K IPS, 98% DCI-P3','USB-C':'90W power delivery',Stand:'Height, tilt, pivot',Ports:'HDMI, DP, USB hub',Warranty:'3 years included'},variants:[{label:'27 inch 4K',add:0},{label:'32 inch 4K',add:180}]},
{id:29,name:'MechKeys Pro Keyboard',brand:'Vortex',cat:'Gaming',price:129,was:169,rating:4.7,reviews:1760,img:4792728,stock:92,tag:'',desc:'Hot-swappable switches, PBT keycaps and a satisfying thock — wired, wireless or Bluetooth.',specs:{Switches:'Hot-swappable linear',Keycaps:'PBT double-shot',Connection:'2.4GHz, Bluetooth, USB-C',Battery:'80 hours',Warranty:'2 years included'},variants:[{label:'75% layout',add:0},{label:'Full-size',add:20}]},
{id:30,name:'WashPro 9kg Smart Washer',brand:'HomeLine',cat:'Smart Home & Appliances',price:649,was:849,rating:4.7,reviews:823,img:5591581,stock:18,tag:'Free Installation',desc:'Auto-dosing, steam hygiene cycle and app alerts when the wash is done. Free installation and old-machine removal.',specs:{Capacity:'9kg',Spin:'1400rpm',Energy:'A-rated',Smart:'App control, auto-dose',Warranty:'5 years motor included'},variants:[{label:'9kg',add:0},{label:'11kg',add:150}]},
{id:31,name:'ChefLine Smart Kitchen Suite',brand:'HomeLine',cat:'Smart Home & Appliances',price:2499,was:2999,rating:4.8,reviews:296,img:1080721,stock:6,tag:'Premium',desc:'Fridge-freezer, induction hob and pyrolytic oven that talk to each other — and to your phone. Survey and fitting included.',specs:{Includes:'Fridge-freezer, hob, oven',Energy:'A-rated suite',Smart:'App, voice, recipe sync',Fitting:'Free survey + installation',Warranty:'5 years included'},variants:[{label:'Standard suite',add:0},{label:'+ Dishwasher',add:549}]},
{id:32,name:'ChefLine Induction Range',brand:'HomeLine',cat:'Smart Home & Appliances',price:899,was:1099,rating:4.6,reviews:467,img:2062426,stock:14,tag:'',desc:'Five induction zones, a 71-litre oven and a hob that boils a litre in under three minutes.',specs:{Hob:'5-zone induction',Oven:'71L fan, pyrolytic clean',Energy:'A-rated',Smart:'Timer app, pan detection',Warranty:'5 years included'},variants:[{label:'90cm',add:0},{label:'100cm',add:200}]},
{id:33,name:'CineView Home Theatre System',brand:'CineView',cat:'TVs & Home Theatre',price:999,was:1299,rating:4.8,reviews:611,img:276724,stock:11,tag:'Bundle & Save',desc:'5.1.2 Dolby Atmos soundbar system with wireless sub and rear speakers — cinema sound without the cable runs.',specs:{Audio:'5.1.2 Dolby Atmos',Power:'720W total',Wireless:'Sub + rears included',HDMI:'eARC, 4K passthrough',Warranty:'3 years included'},variants:[{label:'Soundbar system',add:0},{label:'+ Wall-mount kit',add:49}]},
{id:34,name:'Heritage Collector Camera',brand:'Optix',cat:'Cameras & Drones',price:449,was:0,rating:4.6,reviews:238,img:1983037,stock:0,tag:'',desc:'A limited-run rangefinder-style body with modern metering — for photographers who love the ritual.',specs:{Sensor:'26MP',Lens:'Fixed 35mm f/2',Body:'Magnesium, leatherette',Battery:'400 shots',Warranty:'3 years included'},variants:[{label:'Standard',add:0}]},
{id:35,name:'StrikePad Elite Controller',brand:'Vortex',cat:'Gaming',price:129,was:159,rating:4.9,reviews:1240,img:194511,stock:36,tag:'Pro',desc:'Metal thumbsticks, trigger stops and a weighted grip — the controller our esports regulars swear by.',specs:{Sticks:'Hall-effect, metal caps',Battery:'45 hours',Connection:'2.4GHz, Bluetooth, USB-C',Extras:'Trigger stops, carry case',Warranty:'2 years included'},variants:[{label:'Controller + case',add:0},{label:'+ Charging dock',add:25}]},
{id:36,name:'AeroBook 16 Creator',brand:'AeroBook',cat:'Laptops & Tablets',price:1599,was:1849,rating:4.8,reviews:692,img:2047905,stock:13,tag:'Creator Pick',desc:'A 16-inch 3.2K colour-accurate display and dedicated graphics for editing timelines that never stutter.',specs:{Display:'16" 3.2K IPS, 100% DCI-P3',Processor:'14-core 5.0GHz',Graphics:'Vortex G7 8GB',Memory:'32GB',Storage:'1TB NVMe SSD',Warranty:'2 years included'},variants:[{label:'32GB / 1TB',add:0},{label:'64GB / 2TB',add:500}]},
{id:37,name:'HomeOffice Desk Bundle',brand:'AeroBook',cat:'Laptops & Tablets',price:899,was:1149,rating:4.7,reviews:845,img:2058128,stock:27,tag:'Bundle & Save',desc:'Laptop, 24-inch monitor, keyboard and mouse in one box — a proper desk setup by this evening.',specs:{Includes:'SlimBook 14, 24" monitor, keyboard, mouse',Memory:'16GB',Storage:'512GB SSD',Warranty:'2 years included'},variants:[{label:'Standard bundle',add:0},{label:'+ Ergonomic chair',add:249}]},
{id:38,name:'MechKeys Slim Wireless Keyboard',brand:'Vortex',cat:'Gaming',price:89,was:119,rating:4.6,reviews:1518,img:1772123,stock:77,tag:'',desc:'Low-profile mechanical switches in a clean white frame — quiet enough for the office, fast enough for ranked.',specs:{Switches:'Low-profile linear',Connection:'Bluetooth, 2.4GHz, USB-C',Battery:'60 hours',Warranty:'2 years included'},variants:[{label:'Keyboard only',add:0},{label:'+ Wrist rest',add:19}]}];
const byId=id=>PRODUCTS.find(p=>p.id===Number(id));
const COLOURS=[{name:'Midnight',c:'#141a2e'},{name:'Arctic White',c:'#eef1f6'},{name:'Volt Yellow',c:'#ffd60a'},{name:'Ocean Blue',c:'#0057ff'}];
const PROMOS={VOLT10:{off:.10,label:'10% off applied'},TECH15:{off:.15,min:500,label:'15% off applied'},FIRSTVOLT:{off:.12,min:200,label:'12% first-order off applied'}};
const STORES=[
{name:'VoltEdge Flagship — Central Mall',addr:'Level 2, Central Mall, 400 Circuit Avenue',hours:'9:00 – 22:00 daily',phone:'+1 (555) 019-4400',img:264507,services:'Full range, VR try-out zone, repair bar, trade-in desk'},
{name:'VoltEdge Neon District',addr:'88 Neon Row, Downtown',hours:'9:00 – 23:00 daily',phone:'+1 (555) 019-4401',img:2506923,services:'Gaming arena, audio listening room, same-day repair'},
{name:'VoltEdge Northgate',addr:'Unit 14, Northgate Retail Park',hours:'9:00 – 21:00 daily',phone:'+1 (555) 019-4402',img:3937174,services:'Appliance showroom, installation booking, pickup point'}];
const REVIEWS=[
{name:'Maya R.',stars:5,text:'Ordered the Nexa X14 Pro at lunch, picked it up after work. Staff moved everything from my old phone for free and the trade-in knocked $210 off.',item:'Nexa X14 Pro 5G'},
{name:'Daniel K.',stars:5,text:'The compare tool sold me the AeroBook over a pricier rival — specs side by side, no fluff. Battery genuinely lasts my whole workday.',item:'AeroBook 14 Ultra'},
{name:'Priya S.',stars:5,text:'TV installation crew wall-mounted our VisionMax, hid the cables and set up the soundbar. Living room looks like a cinema now.',item:'VisionMax 55" QLED'},
{name:'Tom H.',stars:4,text:'Cracked my tablet screen on a Friday, repair bar had it back Sunday with a genuine part and a 12-month repair warranty.',item:'Repair service'},
{name:'Lena M.',stars:5,text:'VoltPoints paid for my earbuds case and then some. Prices match anywhere I check, and returns took four minutes.',item:'PulseBuds Pro'},
{name:'Omar F.',stars:5,text:'Bought the BattleStation bundle for my son. One delivery, everything worked out of the box, and the 3-year warranty is peace of mind.',item:'BattleStation RGB Bundle'}];
const FAQS=[
['How fast is delivery?','Standard delivery is free on orders over $99 (otherwise $6.95) and arrives in 2–4 working days. Express next-day is $12.95 on orders placed before 8pm. Large appliances include a booked 2-hour slot.'],
['What is your returns policy?','Change your mind within 45 days for a full refund — opened or not, as long as accessories are included. Faulty items are collected free within the warranty period.'],
['How does trade-in work?','Use the estimator on our Services page, then bring your device to any store or post it with our prepaid label. We verify condition within 48 hours and credit your account or refund your card.'],
['What warranty do I get?','Every product includes at least 2 years of warranty (TVs and monitors 3 years, appliances 5 years on motors). VoltEdge Protect extends cover to accidental damage.'],
['Can I pay in instalments?','Yes — 0% instalments over 12 or 24 months on orders over $299, subject to a quick eligibility check at checkout. The monthly figure is shown on every product.'],
['Do you repair devices you did not sell?','Absolutely. Our repair bars fix phones, tablets, laptops and consoles from any retailer, with genuine parts and a 12-month repair warranty.'],
['How do VoltPoints work?','Earn 1 point per $1 spent. Every 100 points is $1 off a future order, and points never expire while your account is active.'],
['Can I reserve and collect in store?','Yes — choose store pickup at checkout and we will have your order ready within 2 hours during opening times. You will get a pickup code by email and in your account.']];

/* account — passwords are salted-hashed in this browser only, never sent anywhere */
async function hashPw(pw,salt){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pw));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const users=()=>store.get('users',[]);
function saveUser(u){const a=users();const i=a.findIndex(x=>x.email===u.email);i>=0?a[i]=u:a.push(u);store.set('users',a)}
function currentUser(){const e=store.get('session',null);return e?users().find(u=>u.email===e)||null:null}
function logout(){store.set('session',null);toast('Signed out — see you soon');setTimeout(()=>location.href='index.html',600)}

/* cart / wishlist / compare */
const cart=()=>store.get('cart',[]), favs=()=>store.get('favs',[]), compare=()=>store.get('compare',[]);
const cartCount=()=>cart().reduce((a,c)=>a+c.qty,0), cartSubtotal=()=>cart().reduce((a,c)=>a+c.price*c.qty,0);
function setCart(c){store.set('cart',c);renderDrawer();renderHeaderCounts()}
function toggleFav(id,btn){let f=favs();const on=f.includes(id);f=on?f.filter(x=>x!==id):[...f,id];store.set('favs',f);toast(on?'Removed from wishlist':'Saved to wishlist ♥');if(btn)btn.classList.toggle('on',!on);renderHeaderCounts();return !on}
function toggleCompare(id){let c=compare();if(c.includes(id)){c=c.filter(x=>x!==id);toast('Removed from compare')}else{if(c.length>=3){toast('Compare holds up to 3 products — remove one first');return}c.push(id);toast('Added to compare ('+c.length+'/3)')}store.set('compare',c);renderCmpBar();if(document.body.dataset.page==='shop.html')renderShop()}
function addToCart(item){const c=cart();const ex=c.find(x=>x.key===item.key);ex?ex.qty+=item.qty:c.push(item);setCart(c);toast('Added to cart: '+item.name);openDrawer()}
function quickAdd(id){const p=byId(id);if(!p||p.stock===0)return;addToCart({key:p.id+'|'+p.variants[0].label+'|Midnight',id:p.id,name:p.name,detail:p.variants[0].label+' · Midnight',price:p.price,img:img(p.img),qty:1})}

let toastTimer;
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3400)}
function openModal(h,wide){let w=$('#modalwrap');if(!w){w=document.createElement('div');w.id='modalwrap';w.className='modalwrap';w.innerHTML='<div class="modal" id="modalbox"></div>';document.body.appendChild(w);w.addEventListener('click',e=>{if(e.target===w)closeModal()})}$('#modalbox').className='modal'+(wide?' wide':'');$('#modalbox').innerHTML='<button class="x" onclick="closeModal()" aria-label="Close">✕</button>'+h;w.classList.add('open')}
function closeModal(){const w=$('#modalwrap');if(w)w.classList.remove('open')}
function openDrawer(){renderDrawer();$('#drawer').classList.add('open');$('#scrim').classList.add('open')}
function closeDrawer(){$('#drawer').classList.remove('open');$('#scrim').classList.remove('open')}
function drawerQty(i,d){const c=cart();c[i].qty+=d;if(c[i].qty<1)c.splice(i,1);setCart(c)}
function drawerRemove(i){const c=cart();c.splice(i,1);setCart(c);toast('Removed from cart')}
function renderDrawer(){const d=$('#drawer');if(!d)return;const c=cart(),sub=cartSubtotal(),left=Math.max(0,99-sub);
$('#draweritems').innerHTML=c.length?c.map((it,i)=>`<div class="citem"><img src="${it.img}" alt=""><div style="flex:1"><b>${esc(it.name)}</b><div style="color:var(--muted);font-size:.86rem">${esc(it.detail||'')}</div>
<div class="row" style="margin-top:6px"><span class="qty"><button onclick="drawerQty(${i},-1)">−</button>${it.qty}<button onclick="drawerQty(${i},1)">+</button></span><b>${money(it.price*it.qty)}</b>
<button class="btn ghost small" onclick="drawerRemove(${i})">Remove</button></div></div></div>`).join(''):'<div class="empty">🛒<br>Your cart is empty.<br><a href="shop.html">Browse the megastore</a></div>';
$('#drawerft').innerHTML=c.length?`<div>${left>0?`Add <b>${money(left)}</b> more for <b>free delivery</b>`:'🎉 <b>Free delivery</b> unlocked!'}</div><div class="freebar"><i style="width:${Math.min(100,sub/99*100)}%"></i></div>
<div class="sumrow"><span>Subtotal</span><b>${money(sub)}</b></div><div class="sumrow"><span>VoltPoints you will earn</span><b>${Math.floor(sub)} pts</b></div>
<a class="btn volt" style="display:block;text-align:center;margin-top:10px" href="checkout.html">Go to checkout</a>
<button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeDrawer()">Keep shopping</button>`:'';
renderHeaderCounts()}
function renderCmpBar(){let b=$('#cmpbar');if(!b){b=document.createElement('div');b.id='cmpbar';b.className='cmpbar';document.body.appendChild(b)}
const c=compare();b.className='cmpbar'+(c.length?' open':'');
b.innerHTML=c.length?`<div class="wrap"><b>Compare (${c.length}/3)</b>${c.map(id=>{const p=byId(id);return `<span class="row" style="gap:7px"><img src="${img(p.img)}" alt=""><span>${esc(p.name)}</span><button class="chip" onclick="toggleCompare(${p.id})">✕</button></span>`}).join('')}
<button class="btn volt small" onclick="showCompare()" ${c.length<2?'disabled':''}>Compare side by side</button>
<button class="btn ghost small" style="color:#fff!important;border-color:#445" onclick="store.set('compare',[]);renderCmpBar();if(document.body.dataset.page==='shop.html')renderShop()">Clear</button></div>`:''}
function showCompare(){const c=compare().map(byId);if(c.length<2)return;
const keys=[...new Set(c.flatMap(p=>Object.keys(p.specs)))];
openModal(`<h2 style="margin-top:0">Side-by-side comparison</h2><div style="overflow:auto"><table class="cmp"><tr><th></th>${c.map(p=>`<th><img src="${img(p.img)}" style="height:110px;width:100%;object-fit:cover;border-radius:10px" alt=""><br>${esc(p.name)}<br><span class="price">${money(p.price)}</span><br><span class="stars">${stars(p.rating)}</span> ${p.rating} (${p.reviews.toLocaleString()})<br><button class="btn small" style="margin-top:8px" onclick="quickAdd(${p.id})" ${p.stock===0?'disabled':''}>${p.stock===0?'Out of stock':'Add to cart'}</button></th>`).join('')}</tr>
<tr><td><b>Brand</b></td>${c.map(p=>`<td>${esc(p.brand)}</td>`).join('')}</tr>
<tr><td><b>Availability</b></td>${c.map(p=>`<td>${p.stock===0?'Out of stock':p.stock<10?'Only '+p.stock+' left':'In stock'}</td>`).join('')}</tr>
${keys.map(k=>`<tr><td><b>${esc(k)}</b></td>${c.map(p=>`<td>${esc(p.specs[k]||'—')}</td>`).join('')}</tr>`).join('')}</table></div>`,true)}

/* header / footer */
function renderHeaderCounts(){const cc=$('#cartbadge');if(cc){cc.textContent=cartCount();cc.style.display=cartCount()?'':'none'}
const fc=$('#favbadge');if(fc){fc.textContent=favs().length;fc.style.display=favs().length?'':'none'}}
function toggleTheme(){const dark=document.body.classList.toggle('dark');store.set('theme',dark?'dark':'light');const b=$('#themebtn');if(b)b.textContent=dark?'☀️ Light':'🌙 Dark'}
function headerSearch(e){e.preventDefault();const q=$('#hsearch').value.trim();location.href='shop.html'+(q?'?q='+encodeURIComponent(q):'')}
function renderChrome(){const page=document.body.dataset.page,u=currentUser();
if(store.get('theme','light')==='dark')document.body.classList.add('dark');
const nav=[['index.html','Home'],['shop.html','Shop'],['deals.html','⚡ Deals','deal'],['services.html','Services & Repair'],['stores.html','Stores'],['about.html','About'],['faq.html','Help'],['contact.html','Contact']];
$('#header').innerHTML=`<div class="topbar">⚡ Tech Week: up to 40% off + free delivery over $99 + 0% instalments — ends Sunday midnight</div>
<div class="wrap"><div class="hrow">
<a class="logo" href="index.html">Volt<i>Edge</i><span>.</span></a>
<form class="hsearch" onsubmit="headerSearch(event)"><input id="hsearch" type="search" aria-label="Search products"><button type="submit">Search</button></form>
<div class="hicons">
<button id="themebtn" onclick="toggleTheme()">${document.body.classList.contains('dark')?'☀️ Light':'🌙 Dark'}</button>
<a href="dashboard.html?tab=wishlist">♥ Wishlist<span class="badge" id="favbadge"></span></a>
<button onclick="openDrawer()">🛒 Cart<span class="badge" id="cartbadge"></span></button>
${u?`<a href="dashboard.html">👤 ${esc(u.name.split(' ')[0])}</a><button onclick="logout()">Sign out</button>`:'<a href="login.html">Sign in</a><a href="signup.html">Join</a>'}
</div></div>
<nav class="main">${nav.map(([h,l,c])=>`<a href="${h}" class="${c||''} ${page===h?'on':''}">${l}</a>`).join('')}</nav></div>`;
$('#footer').innerHTML=`<div class="wrap"><div class="fgrid">
<div><a class="logo" href="index.html">Volt<i>Edge</i><span>.</span></a>
<p>Phones, laptops, TVs, gaming and smart home — honest prices, expert help and repairs that last. 14 stores, 2.1 million happy customers.</p>
<p><b style="color:#fff">Get the good deals first</b></p>
<form class="news" onsubmit="return subscribeNews(event)"><input id="newsemail" type="email" aria-label="Email for newsletter"><button type="submit">Join</button></form></div>
<div><h4>Shop</h4>${CATS.map(c=>`<a href="shop.html?cat=${encodeURIComponent(c.name)}">${c.icon} ${c.name}</a>`).join('')}<a href="deals.html">⚡ All deals</a></div>
<div><h4>Services</h4><a href="services.html#repair">Repair booking</a><a href="services.html#tradein">Trade-in estimator</a><a href="services.html#install">Installation</a><a href="services.html#protect">VoltEdge Protect</a><a href="stores.html">Find a store</a></div>
<div><h4>Help</h4><a href="faq.html">FAQ</a><a href="dashboard.html">Track my order</a><a href="contact.html">Contact us</a><a href="about.html">About VoltEdge</a><a href="login.html">My account</a></div>
<div><h4>Contact</h4><p>📞 <a href="tel:+15550194400" style="display:inline">+1 (555) 019-4400</a><br>✉️ <a href="mailto:hello@voltedge.example" style="display:inline">hello@voltedge.example</a><br>📍 400 Circuit Avenue, Central Mall</p><p>Open 7 days, 9:00 – 22:00</p></div>
</div><div class="copy"><span>© ${new Date().getFullYear()} VoltEdge Electronics. All prices include tax.</span><span>Price-match promise · 45-day returns · 2-year warranty minimum</span></div></div>`;
document.body.insertAdjacentHTML('beforeend',`<div class="scrim" id="scrim" onclick="closeDrawer()"></div>
<aside class="drawer" id="drawer" aria-label="Shopping cart"><header><b style="font-size:1.15rem">🛒 Your cart</b><button class="x" style="position:static" onclick="closeDrawer()">✕</button></header>
<div class="items" id="draweritems"></div><footer id="drawerft"></footer></aside>`);
renderDrawer();renderCmpBar()}
function subscribeNews(e){e.preventDefault();const v=$('#newsemail').value.trim();
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){toast('Please enter a valid email address');return false}
const list=store.get('newsletter',[]);if(!list.includes(v)){list.push(v);store.set('newsletter',list)}
toast('🎉 Welcome aboard — your 10% code VOLT10 is ready at checkout');e.target.reset();return false}

function pcard(p){const off=p.was?Math.round((1-p.price/p.was)*100):0;const f=favs().includes(p.id),c=compare().includes(p.id);
return `<article class="pcard"><div class="ph"><a href="product.html?id=${p.id}"><img src="${img(p.img)}" alt="${esc(p.name)}" loading="lazy"></a>
${off?`<span class="off">-${off}%</span>`:''}${p.tag?`<span class="tagchip">${esc(p.tag)}</span>`:''}
<button class="favbtn ${f?'on':''}" aria-label="Wishlist" onclick="toggleFav(${p.id},this)">♥</button></div>
<div class="pbody"><span class="brand">${esc(p.brand)} · ${esc(p.cat)}</span>
<a class="pname" href="product.html?id=${p.id}">${esc(p.name)}</a>
<span class="stars">${stars(p.rating)} <span>${p.rating} (${p.reviews.toLocaleString()} reviews)</span></span>
<div><span class="price">${money(p.price)}</span>${p.was?`<span class="was">${money(p.was)}</span>`:''}</div>
<span class="monthly">or ${money(Math.round(p.price/12))}/mo × 12 · 0% instalments</span>
<span class="stock ${p.stock===0?'out':p.stock<10?'low':'ok'}">${p.stock===0?'● Out of stock — notify me':p.stock<10?'● Only '+p.stock+' left':'● In stock, ships today'}</span>
<div class="prow"><button class="btn small" onclick="quickAdd(${p.id})" ${p.stock===0?'disabled':''}>${p.stock===0?'Out of stock':'🛒 Add to cart'}</button>
<button class="cmpbtn ${c?'on':''}" onclick="toggleCompare(${p.id})">${c?'✓ Compare':'⇄ Compare'}</button></div></div></article>`}

/* ---------- HOME ---------- */
function dealEnd(){let e=store.get('dealEnd',0);if(!e||e<Date.now()){const d=new Date();d.setDate(d.getDate()+((7-d.getDay())%7||7));d.setHours(23,59,59,0);e=d.getTime();store.set('dealEnd',e)}return e}
function tickCountdown(){const el=$('#countdown');if(!el)return;let ms=Math.max(0,dealEnd()-Date.now());
const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60;
el.textContent=`${d}d ${String(h).padStart(2,'0')}h ${String(m).padStart(2,'0')}m ${String(s).padStart(2,'0')}s`}
function pageHome(){const deals=[...PRODUCTS].filter(p=>p.was).sort((a,b)=>(1-b.price/b.was)-(1-a.price/a.was)).slice(0,4);
const best=[...PRODUCTS].sort((a,b)=>b.reviews-a.reviews).slice(0,8);
$('#app').innerHTML=`
<div class="hero"><div class="wrap"><div>
<span class="eyebrow">⚡ Tech Week is live</span>
<h1>Big tech. Honest prices. <em>Zero guesswork.</em></h1>
<p>Compare full specifications side by side, read 48,000+ verified reviews, and get expert setup, repair and trade-in under one roof — online and in 14 megastores.</p>
<div class="row"><a class="btn volt" href="deals.html">Shop Tech Week deals</a><a class="btn ghost" style="color:#fff!important;border-color:#5a6f9e" href="shop.html">Browse all ${PRODUCTS.length} products</a></div>
<div class="stats"><div><b>2.1M</b><span>happy customers</span></div><div><b>4.8★</b><span>48,000+ reviews</span></div><div><b>45 days</b><span>free returns</span></div><div><b>14</b><span>megastores</span></div></div>
</div><img src="${img(3165335)}" alt="Neon-lit gaming setup at VoltEdge"></div></div>
<section><div class="wrap"><h2 class="sec">Shop by category</h2><p class="sub">Every aisle of the megastore, one tap away.</p>
<div class="catgrid">${CATS.map(c=>`<a class="catcard" href="shop.html?cat=${encodeURIComponent(c.name)}"><img src="${img(c.img)}" alt="${esc(c.name)}"><div>${c.icon} ${esc(c.name)}<br><span style="color:var(--muted);font-weight:600;font-size:.84rem">${PRODUCTS.filter(p=>p.cat===c.name).length} products</span></div></a>`).join('')}</div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="banner"><img src="${img(442576)}" alt="Gaming on a big TV"><div class="in">
<span class="eyebrow">Ends Sunday midnight</span><h2 style="margin:.2em 0">Tech Week: up to 40% off gaming, TVs & audio</h2>
<p>Countdown: <span class="count" id="countdown">…</span></p><a class="btn volt" href="deals.html">See all deals</a></div></div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="between"><div><h2 class="sec">🔥 Biggest price drops</h2><p class="sub">The steepest discounts in the store right now.</p></div><a class="btn ghost" href="deals.html">All deals →</a></div>
<div class="grid">${deals.map(pcard).join('')}</div></div></section>
<section class="strip"><div class="wrap"><h2 class="sec" style="color:#fff">Why shoppers choose VoltEdge</h2><p class="sub" style="color:#9fb0d8">The megastore services that come with every order.</p>
<div class="perks">
<div class="perk"><div class="ic">🚚</div><h3>Free delivery over $99</h3><p>Next-day express available, 2-hour store pickup, and booked slots for big appliances.</p></div>
<div class="perk"><div class="ic">🛡️</div><h3>2-year warranty minimum</h3><p>TVs and monitors get 3 years, appliance motors 5. Add VoltEdge Protect for accidental damage.</p></div>
<div class="perk"><div class="ic">🔧</div><h3>Repair bars in every store</h3><p>Screens, batteries and boards fixed with genuine parts — most phones back the same day.</p></div>
<div class="perk"><div class="ic">♻️</div><h3>Trade-in & save</h3><p>Your old phone, tablet or console is worth real money. Get an instant estimate online.</p></div>
</div></div></section>
<section><div class="wrap"><div class="between"><div><h2 class="sec">Best sellers</h2><p class="sub">Ranked by verified customer reviews.</p></div><a class="btn ghost" href="shop.html">Shop everything →</a></div>
<div class="grid">${best.map(pcard).join('')}</div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="twocol">
<div class="banner"><img src="${img(175039)}" alt="Repair tools on a workbench"><div class="in"><h2 style="margin:.2em 0">Cracked screen? Dead battery?</h2><p>Book a repair in 60 seconds. Genuine parts, 12-month repair warranty.</p><a class="btn volt" href="services.html#repair">Book a repair</a></div></div>
<div class="banner"><img src="${img(1040158)}" alt="Movie night at home"><div class="in"><h2 style="margin:.2em 0">Cinema night, installed for you</h2><p>TV wall-mounting, soundbar setup and cable hiding from $79.</p><a class="btn volt" href="services.html#install">Book installation</a></div></div>
</div></div></section>
<section style="padding-top:0"><div class="wrap"><h2 class="sec">What customers say</h2><p class="sub">4.8 out of 5 from 48,000+ verified reviews.</p>
<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">${REVIEWS.map(r=>`<div class="review"><span class="stars">${stars(r.stars)}</span><p>“${esc(r.text)}”</p><b>${esc(r.name)}</b> <span style="color:var(--muted)">· verified buyer · ${esc(r.item)}</span></div>`).join('')}</div></div></section>`;
tickCountdown();setInterval(tickCountdown,1000)}

/* ---------- SHOP ---------- */
let shopState={q:'',cats:[],brands:[],max:3000,minRating:0,inStock:false,sort:'featured'};
function pageShop(){const qs=new URLSearchParams(location.search);
shopState.q=qs.get('q')||'';const c=qs.get('cat');shopState.cats=c?[c]:[];
const brands=[...new Set(PRODUCTS.map(p=>p.brand))].sort();
$('#app').innerHTML=`<section><div class="wrap">
<h2 class="sec">Shop the megastore</h2><p class="sub">${PRODUCTS.length} products · full specs on every item · compare up to 3 side by side</p>
<div class="shopwrap"><aside class="filters">
<h3>Search</h3><input type="text" id="fq" value="${esc(shopState.q)}" oninput="shopState.q=this.value;renderShop()" aria-label="Search products">
<h3>Category</h3>${CATS.map(c=>`<label><input type="checkbox" ${shopState.cats.includes(c.name)?'checked':''} onchange="toggleFilter('cats','${esc(c.name)}',this.checked)"> ${c.icon} ${esc(c.name)} <span style="color:var(--muted)">(${PRODUCTS.filter(p=>p.cat===c.name).length})</span></label>`).join('')}
<h3>Brand</h3>${brands.map(b=>`<label><input type="checkbox" onchange="toggleFilter('brands','${esc(b)}',this.checked)"> ${esc(b)}</label>`).join('')}
<h3>Max price: <span id="maxlabel">${money(shopState.max)}</span></h3>
<input type="range" min="50" max="3000" step="50" value="${shopState.max}" style="width:100%" oninput="shopState.max=+this.value;$('#maxlabel').textContent=money(shopState.max);renderShop()">
<h3>Rating</h3><select onchange="shopState.minRating=+this.value;renderShop()"><option value="0">Any rating</option><option value="4.5">4.5★ & up</option><option value="4.7">4.7★ & up</option><option value="4.8">4.8★ & up</option></select>
<h3>Availability</h3><label><input type="checkbox" onchange="shopState.inStock=this.checked;renderShop()"> In stock only</label>
<button class="btn ghost small" style="width:100%;margin-top:16px" onclick="clearFilters()">Clear all filters</button>
</aside>
<div><div class="toolbar"><b id="shopcount"></b><span style="flex:1"></span>
<label style="font-weight:700">Sort <select onchange="shopState.sort=this.value;renderShop()">
<option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
<option value="rating">Highest rated</option><option value="reviews">Most reviewed</option><option value="discount">Biggest discount</option></select></label></div>
<div id="shopchips" class="row" style="margin-bottom:14px"></div>
<div class="grid" id="shopgrid"></div></div></div></div></section>`;
renderShop()}
function toggleFilter(k,v,on){shopState[k]=on?[...shopState[k],v]:shopState[k].filter(x=>x!==v);renderShop()}
function clearFilters(){shopState={q:'',cats:[],brands:[],max:3000,minRating:0,inStock:false,sort:'featured'};pageShop()}
function renderShop(){const s=shopState;let list=PRODUCTS.filter(p=>
(!s.q||(p.name+' '+p.brand+' '+p.cat+' '+p.desc).toLowerCase().includes(s.q.toLowerCase()))&&
(!s.cats.length||s.cats.includes(p.cat))&&(!s.brands.length||s.brands.includes(p.brand))&&
p.price<=s.max&&p.rating>=s.minRating&&(!s.inStock||p.stock>0));
const sorters={'price-asc':(a,b)=>a.price-b.price,'price-desc':(a,b)=>b.price-a.price,rating:(a,b)=>b.rating-a.rating,reviews:(a,b)=>b.reviews-a.reviews,discount:(a,b)=>(b.was?1-b.price/b.was:0)-(a.was?1-a.price/a.was:0),featured:(a,b)=>b.reviews*b.rating-a.reviews*a.rating};
list.sort(sorters[s.sort]||sorters.featured);
$('#shopcount').textContent=list.length+' product'+(list.length===1?'':'s')+' found';
const chips=[...s.cats.map(c=>['cats',c]),...s.brands.map(b=>['brands',b])];
$('#shopchips').innerHTML=chips.map(([k,v])=>`<span class="chip">${esc(v)} <button onclick="toggleFilter('${k}','${esc(v)}',false);pageShopKeep()">✕</button></span>`).join('');
$('#shopgrid').innerHTML=list.length?list.map(pcard).join(''):'<div class="empty" style="grid-column:1/-1">🔍<br>No products match those filters.<br><button class="btn small" style="margin-top:12px" onclick="clearFilters()">Clear filters</button></div>'}
function pageShopKeep(){const st={...shopState};pageShop();shopState=st;
$$('.filters input[type=checkbox]').forEach(cb=>{});renderShop()}

/* ---------- PRODUCT ---------- */
let pdState={variant:0,colour:0,qty:1,protect:false};
function pageProduct(){const p=byId(new URLSearchParams(location.search).get('id'))||PRODUCTS[0];
pdState={variant:0,colour:0,qty:1,protect:false};document.title=p.name+' — VoltEdge';
const gallery=[p.img,...PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,3).map(x=>x.img)];
const related=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
$('#app').innerHTML=`<section><div class="wrap">
<p style="color:var(--muted)"><a href="index.html">Home</a> › <a href="shop.html?cat=${encodeURIComponent(p.cat)}">${esc(p.cat)}</a> › <b>${esc(p.name)}</b></p>
<div class="pd"><div><img class="mainimg" id="pdimg" src="${img(p.img)}" alt="${esc(p.name)}">
<div class="thumbs">${gallery.map((g,i)=>`<img src="${img(g)}" class="${i===0?'on':''}" onclick="$$('.thumbs img').forEach(t=>t.classList.remove('on'));this.classList.add('on');$('#pdimg').src=this.src" alt="Product view ${i+1}">`).join('')}</div>
<div class="card" style="margin-top:22px"><h3 style="margin-top:0">Full specifications</h3>
<table class="spec">${Object.entries(p.specs).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table></div></div>
<div><span class="brand">${esc(p.brand)} · ${esc(p.cat)}</span>
<h1 style="margin:.15em 0;font-size:2.1rem">${esc(p.name)}</h1>
<span class="stars">${stars(p.rating)}</span> <b>${p.rating}</b> <span style="color:var(--muted)">(${p.reviews.toLocaleString()} verified reviews)</span>
<p style="font-size:1.05rem">${esc(p.desc)}</p>
<div id="pdprice"></div>
<h4 style="margin:18px 0 4px">Configuration</h4>
<div class="optrow">${p.variants.map((v,i)=>`<button class="opt ${i===0?'on':''}" onclick="pdVariant(${i},this)">${esc(v.label)}${v.add?' · '+(v.add>0?'+':'−')+money(Math.abs(v.add)):''}</button>`).join('')}</div>
<h4 style="margin:6px 0 4px">Colour: <span id="pdcolourname">${COLOURS[0].name}</span></h4>
<div class="optrow">${COLOURS.map((c,i)=>`<button class="swatch ${i===0?'on':''}" style="background:${c.c}" title="${c.name}" aria-label="${c.name}" onclick="pdColour(${i},this)"></button>`).join('')}</div>
<label class="card" style="display:flex;gap:12px;align-items:center;padding:15px;cursor:pointer">
<input type="checkbox" id="pdprotect" onchange="pdState.protect=this.checked;pdPrice(${p.id})" style="width:20px;height:20px">
<span><b>Add VoltEdge Protect</b> — accidental damage cover for 3 years<br><span style="color:var(--muted)">Cracked screens, spills and drops. ${money(Math.round(p.price*.12))} one-off.</span></span></label>
<p class="stock ${p.stock===0?'out':p.stock<10?'low':'ok'}" style="font-size:1rem">${p.stock===0?'● Out of stock online — check store availability below':p.stock<10?'● Only '+p.stock+' left — order soon':'● In stock — order by 8pm for next-day delivery'}</p>
<div class="row"><span class="qty"><button onclick="pdQty(-1)">−</button><span id="pdqty">1</span><button onclick="pdQty(1)">+</button></span>
<button class="btn volt" style="flex:1" onclick="pdAdd(${p.id})" ${p.stock===0?'disabled':''}>🛒 Add to cart</button>
<button class="btn" onclick="pdAdd(${p.id},true)" ${p.stock===0?'disabled':''}>Buy now</button></div>
<div class="row" style="margin-top:12px">
<button class="cmpbtn" onclick="toggleFav(${p.id},this)">♥ Wishlist</button>
<button class="cmpbtn" onclick="toggleCompare(${p.id})">⇄ Compare</button>
<button class="cmpbtn" onclick="notifyStock(${p.id})">🔔 ${p.stock===0?'Notify me when back':'Price-drop alert'}</button></div>
<div class="card" style="margin-top:20px;padding:18px">
<div class="sumrow"><span>🚚 Delivery</span><b>${p.price>=99?'FREE':'$6.95'} · 2–4 days, express next-day $12.95</b></div>
<div class="sumrow"><span>🏬 Store pickup</span><b>Ready in 2 hours — <a href="stores.html">check stores</a></b></div>
<div class="sumrow"><span>↩️ Returns</span><b>45 days, free</b></div>
<div class="sumrow"><span>🛡️ Warranty</span><b>${esc(p.specs.Warranty||'2 years included')}</b></div>
<div class="sumrow"><span>♻️ Trade-in</span><b><a href="services.html#tradein">Estimate your old device</a></b></div></div>
</div></div>
<section style="padding-bottom:0"><h2 class="sec">Customer reviews</h2><p class="sub">Verified purchases of ${esc(p.cat.toLowerCase())} at VoltEdge.</p>
<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">${REVIEWS.slice(0,3).map(r=>`<div class="review"><span class="stars">${stars(r.stars)}</span><p>“${esc(r.text)}”</p><b>${esc(r.name)}</b> <span style="color:var(--muted)">· verified buyer</span></div>`).join('')}</div></section>
${related.length?`<section style="padding-bottom:0"><h2 class="sec">You may also like</h2><p class="sub">More in ${esc(p.cat)}.</p><div class="grid">${related.map(pcard).join('')}</div></section>`:''}
</div></section>`;
pdPrice(p.id)}
function pdPrice(id){const p=byId(id),v=p.variants[pdState.variant];
const unit=p.price+v.add+(pdState.protect?Math.round(p.price*.12):0);
$('#pdprice').innerHTML=`<span class="price" style="font-size:2.2rem">${money(unit)}</span>${p.was?`<span class="was" style="font-size:1.15rem">${money(p.was+v.add)}</span> <span class="pill" style="background:rgba(224,49,49,.12);color:var(--red)">Save ${money(p.was-p.price)}</span>`:''}
<div class="monthly" style="font-size:.95rem">or ${money(Math.round(unit/12))}/month × 12 · 0% instalments · earn ${Math.floor(unit)} VoltPoints</div>`}
function pdVariant(i,btn){pdState.variant=i;$$('.optrow .opt').forEach(o=>o.classList.remove('on'));btn.classList.add('on');
pdPrice(byId(new URLSearchParams(location.search).get('id')).id)}
function pdColour(i,btn){pdState.colour=i;$$('.swatch').forEach(o=>o.classList.remove('on'));btn.classList.add('on');$('#pdcolourname').textContent=COLOURS[i].name}
function pdQty(d){pdState.qty=Math.max(1,Math.min(9,pdState.qty+d));$('#pdqty').textContent=pdState.qty}
function pdAdd(id,buyNow){const p=byId(id),v=p.variants[pdState.variant];
const unit=p.price+v.add+(pdState.protect?Math.round(p.price*.12):0);
addToCart({key:p.id+'|'+v.label+'|'+COLOURS[pdState.colour].name+(pdState.protect?'|Protect':''),id:p.id,name:p.name,
detail:v.label+' · '+COLOURS[pdState.colour].name+(pdState.protect?' · + VoltEdge Protect':''),price:unit,img:img(p.img),qty:pdState.qty});
if(buyNow)setTimeout(()=>location.href='checkout.html',350)}
function notifyStock(id){const p=byId(id);const list=store.get('alerts',[]);
if(!list.includes(id)){list.push(id);store.set('alerts',list)}
toast(p.stock===0?'🔔 We will email you the moment '+p.name+' is back':'🔔 Price-drop alert set for '+p.name)}

/* ---------- DEALS ---------- */
function pageDeals(){const deals=PRODUCTS.filter(p=>p.was).sort((a,b)=>(1-b.price/b.was)-(1-a.price/a.was));
$('#app').innerHTML=`<section><div class="wrap">
<div class="banner" style="margin-bottom:30px"><img src="${img(2506923)}" alt="Neon city at night"><div class="in">
<span class="eyebrow">Tech Week</span><h1 style="margin:.15em 0">Deals & clearance</h1>
<p>${deals.length} products on offer · ends in <span class="count" id="countdown">…</span></p>
<p>Extra savings with codes: <b style="color:var(--volt)">VOLT10</b> 10% off · <b style="color:var(--volt)">TECH15</b> 15% off orders $500+ · <b style="color:var(--volt)">FIRSTVOLT</b> 12% off first orders $200+</p>
</div></div>
<h2 class="sec">All current offers</h2><p class="sub">Sorted by biggest percentage saving. When they are gone, they are gone.</p>
<div class="grid">${deals.map(pcard).join('')}</div>
<section style="padding-bottom:0"><div class="card" style="text-align:center;padding:34px">
<h2 style="margin-top:0">🎁 Bundle & save an extra 10%</h2>
<p style="color:var(--muted)">Add any phone + case + earbuds, or a TV + soundbar, and VOLT10 stacks on top of Tech Week prices at checkout.</p>
<a class="btn volt" href="shop.html">Start a bundle</a></div></section>
</div></section>`;tickCountdown();setInterval(tickCountdown,1000)}

/* ---------- SERVICES ---------- */
const REPAIRS=[['Phone screen replacement',89,'Same day'],['Phone battery replacement',49,'Same day'],['Tablet screen replacement',119,'1–2 days'],['Laptop battery & service',79,'2–3 days'],['Laptop screen replacement',179,'2–3 days'],['Console HDMI / fan repair',99,'3–5 days'],['Charging port repair',59,'Same day'],['Data recovery & transfer',39,'Same day']];
function pageServices(){const u=currentUser();
$('#app').innerHTML=`<section><div class="wrap">
<h2 class="sec">Services & repair</h2><p class="sub">The help desk behind the megastore — genuine parts, honest quotes, 12-month repair warranty.</p>
<div class="perks" style="margin-bottom:34px">
<div class="perk"><div class="ic">🔧</div><h3>Repair bars</h3><p>Most phone repairs finished the same day, in every store.</p></div>
<div class="perk"><div class="ic">♻️</div><h3>Trade-in</h3><p>Instant estimate, credit in 48 hours, devices refurbished or recycled responsibly.</p></div>
<div class="perk"><div class="ic">📺</div><h3>Installation</h3><p>TV mounting, appliance fitting and smart-home setup from $79.</p></div>
<div class="perk"><div class="ic">🛡️</div><h3>VoltEdge Protect</h3><p>Accidental damage cover from 12% of the product price, for 3 years.</p></div></div>

<div class="twocol" id="repair"><div class="card"><h2 style="margin-top:0">🔧 Book a repair</h2>
<p style="color:var(--muted)">Pick a repair, choose a store and time — we confirm by email and in your account.</p>
<form onsubmit="return bookRepair(event)">
<div class="field"><label>Repair needed</label><select id="rep-type">${REPAIRS.map(r=>`<option value="${esc(r[0])}|${r[1]}">${esc(r[0])} — from ${money(r[1])} · ${r[2]}</option>`).join('')}</select></div>
<div class="field"><label>Device make & model</label><input id="rep-device" required></div>
<div class="field"><label>Store</label><select id="rep-store">${STORES.map(s=>`<option>${esc(s.name)}</option>`).join('')}</select></div>
<div class="twocol" style="gap:14px"><div class="field"><label>Preferred date</label><input id="rep-date" type="date" required></div>
<div class="field"><label>Time</label><select id="rep-time"><option>10:00</option><option>12:00</option><option>14:00</option><option>16:00</option><option>18:00</option></select></div></div>
<div class="field"><label>Your name</label><input id="rep-name" value="${u?esc(u.name):''}" required></div>
<div class="field"><label>Email</label><input id="rep-email" type="email" value="${u?esc(u.email):''}" required></div>
<button class="btn volt" style="width:100%">Book repair — pay nothing today</button></form></div>
<div><img src="${img(175039)}" style="border-radius:20px;aspect-ratio:4/3;object-fit:cover;width:100%" alt="Repair tools">
<div class="card" style="margin-top:18px"><h3 style="margin-top:0">Repair price list</h3>
<table class="spec">${REPAIRS.map(r=>`<tr><td>${esc(r[0])}</td><td><b>from ${money(r[1])}</b> · ${r[2]}</td></tr>`).join('')}</table>
<p style="color:var(--muted);font-size:.92rem">Final quote confirmed before we start. No fix, no fee.</p></div></div></div>

<section id="tradein" style="padding-bottom:0"><div class="twocol">
<div><img src="${img(699122)}" style="border-radius:20px;aspect-ratio:4/3;object-fit:cover;width:100%" alt="Smartphone trade-in">
<div class="card" style="margin-top:18px"><h3 style="margin-top:0">How trade-in works</h3>
<p>1️⃣ Get your instant estimate &nbsp; 2️⃣ Bring or post your device &nbsp; 3️⃣ Credit within 48 hours of verification. Devices are refurbished for resale or recycled — nothing goes to landfill.</p></div></div>
<div class="card"><h2 style="margin-top:0">♻️ Trade-in estimator</h2>
<form onsubmit="return estimateTradeIn(event)">
<div class="field"><label>Device type</label><select id="ti-type" onchange="estimateTradeIn()"><option value="420">Smartphone</option><option value="260">Tablet</option><option value="520">Laptop</option><option value="300">Games console</option><option value="140">Smartwatch</option></select></div>
<div class="field"><label>Age</label><select id="ti-age" onchange="estimateTradeIn()"><option value="1">Under 1 year</option><option value="0.75">1–2 years</option><option value="0.5">2–3 years</option><option value="0.3">Over 3 years</option></select></div>
<div class="field"><label>Condition</label><select id="ti-cond" onchange="estimateTradeIn()"><option value="1">Like new</option><option value="0.8">Good — light marks</option><option value="0.55">Fair — visible wear</option><option value="0.3">Cracked screen / faulty</option></select></div>
<div class="field"><label>Storage</label><select id="ti-storage" onchange="estimateTradeIn()"><option value="0">64GB or less</option><option value="30">128GB</option><option value="70">256GB</option><option value="140">512GB+</option></select></div>
<div id="ti-result" style="text-align:center;padding:16px;background:rgba(0,183,255,.08);border-radius:14px;margin-bottom:14px"></div>
<button class="btn volt" style="width:100%">Lock in this estimate</button></form></div>
</div></section>

<section id="install" style="padding-bottom:0"><h2 class="sec">📺 Installation & setup</h2><p class="sub">Booked in 2-hour slots, 7 days a week. Old appliance removal included with appliance fitting.</p>
<div class="grid">${[['TV wall-mounting & setup',79,4009409,'Bracket fitting, cable hiding, channel and app setup.'],['Appliance installation',99,2062426,'Washer, range or fridge fitting, levelling and testing.'],['Smart-home setup',129,1080721,'Lights, speakers, doorbell and routines configured for you.'],['Home-theatre calibration',149,276724,'Speaker placement, Atmos tuning and picture calibration.']].map(([t,pr,im,d])=>`
<div class="pcard"><div class="ph"><img src="${img(im)}" alt="${esc(t)}"></div><div class="pbody">
<span class="pname">${esc(t)}</span><span style="color:var(--muted)">${esc(d)}</span>
<div><span class="price">${money(pr)}</span></div>
<button class="btn small" onclick="bookInstall('${esc(t)}',${pr})">Book installation</button></div></div>`).join('')}</div></section>

<section id="protect" style="padding-bottom:0"><div class="card" style="text-align:center;padding:36px">
<h2 style="margin-top:0">🛡️ VoltEdge Protect</h2>
<p style="color:var(--muted);max-width:44em;margin:0 auto 18px">Accidental damage, cracked screens, spills and breakdowns covered for 3 years, with a replacement if we cannot repair. Add it on any product page — it is 12% of the product price, one-off, no monthly bills.</p>
<a class="btn volt" href="shop.html">Shop with Protect</a></div></section>
</div></section>`;
estimateTradeIn();
const d=new Date();d.setDate(d.getDate()+1);const rd=$('#rep-date');if(rd){rd.min=d.toISOString().slice(0,10);rd.value=rd.min}}
function bookRepair(e){e.preventDefault();const [type,price]=$('#rep-type').value.split('|');
const booking={ref:'REP-'+Math.random().toString(36).slice(2,8).toUpperCase(),type,price:+price,device:$('#rep-device').value.trim(),
store:$('#rep-store').value,date:$('#rep-date').value,time:$('#rep-time').value,name:$('#rep-name').value.trim(),email:$('#rep-email').value.trim(),status:'Booked'};
const list=store.get('repairs',[]);list.unshift(booking);store.set('repairs',list);
openModal(`<div style="text-align:center"><div style="font-size:3rem">🔧</div><h2>Repair booked!</h2>
<p>Reference <b>${booking.ref}</b><br>${esc(booking.type)} for your ${esc(booking.device)}<br>
${esc(booking.store)} · ${booking.date} at ${booking.time}<br>Estimated from <b>${money(booking.price)}</b> — final quote confirmed before we start.</p>
<p style="color:var(--muted)">Confirmation sent to ${esc(booking.email)}. Track it anytime in your account.</p>
<a class="btn volt" href="dashboard.html?tab=repairs">View my bookings</a></div>`);e.target.reset();return false}
function estimateTradeIn(e){if(e)e.preventDefault();
const base=+$('#ti-type').value,age=+$('#ti-age').value,cond=+$('#ti-cond').value,stor=+$('#ti-storage').value;
const val=Math.max(15,Math.round((base*age*cond+stor)/5)*5);
$('#ti-result').innerHTML=`<span style="color:var(--muted)">Estimated trade-in credit</span><br><span class="price" style="font-size:2.3rem">${money(val)}</span><br><span style="color:var(--muted)">plus an extra $25 bonus during Tech Week</span>`;
if(e){const list=store.get('tradeins',[]);list.unshift({value:val,bonus:25,date:new Date().toISOString(),status:'Estimate locked'});store.set('tradeins',list);
openModal(`<div style="text-align:center"><div style="font-size:3rem">♻️</div><h2>${money(val+25)} locked in</h2>
<p>Your estimate of <b>${money(val)}</b> plus the <b>$25 Tech Week bonus</b> is held for 14 days. Bring your device to any store, or post it with the prepaid label we email you.</p>
<a class="btn volt" href="stores.html">Find a store</a></div>`)}
return false}
function bookInstall(title,price){const u=currentUser();
openModal(`<h2 style="margin-top:0">Book: ${esc(title)}</h2><p style="color:var(--muted)">${money(price)} · 2-hour arrival slot · pay on the day or add to an order.</p>
<form onsubmit="return confirmInstall(event,'${esc(title)}',${price})">
<div class="field"><label>Preferred date</label><input id="ins-date" type="date" required></div>
<div class="field"><label>Time slot</label><select id="ins-time"><option>9:00 – 11:00</option><option>11:00 – 13:00</option><option>13:00 – 15:00</option><option>15:00 – 17:00</option><option>17:00 – 19:00</option></select></div>
<div class="field"><label>Address</label><input id="ins-addr" required></div>
<div class="field"><label>Email</label><input id="ins-email" type="email" value="${u?esc(u.email):''}" required></div>
<button class="btn volt" style="width:100%">Confirm booking</button></form>`);
const d=new Date();d.setDate(d.getDate()+1);const el=$('#ins-date');el.min=d.toISOString().slice(0,10);el.value=el.min}
function confirmInstall(e,title,price){e.preventDefault();
const b={ref:'INS-'+Math.random().toString(36).slice(2,8).toUpperCase(),type:title,price,device:'Installation',
store:'Your address: '+$('#ins-addr').value.trim(),date:$('#ins-date').value,time:$('#ins-time').value,email:$('#ins-email').value.trim(),status:'Booked'};
const list=store.get('repairs',[]);list.unshift(b);store.set('repairs',list);
openModal(`<div style="text-align:center"><div style="font-size:3rem">📺</div><h2>Installation booked!</h2>
<p>Reference <b>${b.ref}</b><br>${esc(title)} · ${b.date}, ${esc(b.time)}<br>${esc(b.store)}</p>
<a class="btn volt" href="dashboard.html?tab=repairs">View my bookings</a></div>`);return false}

/* ---------- STORES ---------- */
function pageStores(){$('#app').innerHTML=`<section><div class="wrap">
<h2 class="sec">Our megastores</h2><p class="sub">Hands-on try-out zones, repair bars, trade-in desks and 2-hour pickup at every location.</p>
<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(340px,1fr))">${STORES.map(s=>`
<div class="pcard"><div class="ph"><img src="${img(s.img)}" alt="${esc(s.name)}" style="height:220px"></div><div class="pbody">
<span class="pname" style="font-size:1.15rem">${esc(s.name)}</span>
<span>📍 ${esc(s.addr)}</span><span>🕘 ${esc(s.hours)}</span>
<span>📞 <a href="tel:${s.phone.replace(/[^+\d]/g,'')}">${esc(s.phone)}</a></span>
<span style="color:var(--muted)">✨ ${esc(s.services)}</span>
<div class="prow"><a class="btn small" href="services.html#repair">Book a repair here</a>
<button class="cmpbtn" onclick="toast('📍 Directions to ${esc(s.name)} sent to your account email')">Directions</button></div>
</div></div>`).join('')}</div>
<section style="padding-bottom:0"><div class="banner"><img src="${img(164938)}" alt="Audio listening room"><div class="in">
<h2 style="margin:.2em 0">Try before you buy</h2><p>VR try-out zones, an audio listening room and a gaming arena — free, no booking needed.</p>
<a class="btn volt" href="shop.html?cat=Gaming">Shop gaming</a></div></div></section>
</div></section>`}

/* ---------- CHECKOUT ---------- */
let coState={promo:null,delivery:'standard',pay:'card',points:0};
function pageCheckout(){const c=cart(),u=currentUser();
if(!c.length){$('#app').innerHTML=`<section><div class="wrap"><div class="empty">🛒<br><h2>Your cart is empty</h2><p>Add some tech first — Tech Week prices end Sunday.</p><a class="btn volt" href="deals.html">Shop deals</a></div></div></section>`;return}
coState={promo:store.get('promo',null),delivery:'standard',pay:'card',points:0};
$('#app').innerHTML=`<section><div class="wrap"><h2 class="sec">Checkout</h2><p class="sub">Secure checkout · 45-day returns · price-match promise</p>
<div class="co-grid"><form id="coform" onsubmit="return placeOrder(event)">
<div class="card" style="margin-bottom:20px"><h3 style="margin-top:0">1 · Your details</h3>
<div class="twocol" style="gap:14px"><div class="field"><label>Full name</label><input id="co-name" value="${u?esc(u.name):''}" required></div>
<div class="field"><label>Email</label><input id="co-email" type="email" value="${u?esc(u.email):''}" required></div></div>
<div class="field"><label>Phone</label><input id="co-phone" type="tel" value="${u?esc(u.phone||''):''}" required></div></div>
<div class="card" style="margin-bottom:20px"><h3 style="margin-top:0">2 · Delivery</h3>
<label class="row" style="padding:8px 0"><input type="radio" name="del" value="standard" checked onchange="coState.delivery=this.value;coSummary();coAddr()"> <span><b>Standard delivery</b> — 2–4 working days · free over $99, otherwise $6.95</span></label>
<label class="row" style="padding:8px 0"><input type="radio" name="del" value="express" onchange="coState.delivery=this.value;coSummary();coAddr()"> <span><b>Express next-day</b> — order by 8pm · $12.95</span></label>
<label class="row" style="padding:8px 0"><input type="radio" name="del" value="pickup" onchange="coState.delivery=this.value;coSummary();coAddr()"> <span><b>Store pickup</b> — ready in 2 hours · free</span></label>
<div id="co-addr"><div class="field" style="margin-top:12px"><label>Delivery address</label><input id="co-address" required></div>
<div class="twocol" style="gap:14px"><div class="field"><label>City</label><input id="co-city" required></div>
<div class="field"><label>Postcode</label><input id="co-post" required></div></div></div>
<div id="co-store" style="display:none"><div class="field" style="margin-top:12px"><label>Pickup store</label><select id="co-pickstore">${STORES.map(s=>`<option>${esc(s.name)}</option>`).join('')}</select></div></div></div>
<div class="card"><h3 style="margin-top:0">3 · Payment</h3>
<label class="row" style="padding:8px 0"><input type="radio" name="pay" value="card" checked onchange="coState.pay=this.value;coPay()"> <span><b>💳 Card</b> — Visa, Mastercard, Amex</span></label>
<label class="row" style="padding:8px 0"><input type="radio" name="pay" value="instalments" onchange="coState.pay=this.value;coPay()"> <span><b>📅 0% instalments</b> — 12 monthly payments</span></label>
<label class="row" style="padding:8px 0"><input type="radio" name="pay" value="cod" onchange="coState.pay=this.value;coPay()"> <span><b>💵 Cash on delivery / pickup</b></span></label>
<div id="co-card"><div class="field" style="margin-top:12px"><label>Card number</label><input id="co-cardnum" inputmode="numeric" autocomplete="cc-number"></div>
<div class="twocol" style="gap:14px"><div class="field"><label>Expiry (MM/YY)</label><input id="co-exp" autocomplete="cc-exp"></div>
<div class="field"><label>CVC</label><input id="co-cvc" inputmode="numeric" autocomplete="cc-csc"></div></div></div>
<p style="color:var(--muted);font-size:.9rem">🔒 Payments are encrypted. Card details are never stored on this device.</p></div>
</form>
<div class="card"><h3 style="margin-top:0">Order summary</h3><div id="co-items"></div>
<div class="field" style="margin-top:16px"><label>Promo code</label>
<div class="row"><input id="co-promo" style="flex:1;padding:11px 13px;border:1.5px solid var(--line);border-radius:11px;background:var(--card);color:var(--ink)" value="${coState.promo?esc(coState.promo):''}">
<button class="btn small" type="button" onclick="applyPromo()">Apply</button></div>
<p style="color:var(--muted);font-size:.87rem">Try VOLT10, TECH15 ($500+) or FIRSTVOLT ($200+).</p></div>
${u&&u.points>0?`<div class="field"><label>Use VoltPoints (you have ${u.points} pts = ${money(u.points/100)})</label>
<div class="row"><input id="co-points" type="number" min="0" max="${u.points}" value="0" style="flex:1;padding:11px 13px;border:1.5px solid var(--line);border-radius:11px;background:var(--card);color:var(--ink)">
<button class="btn small" type="button" onclick="applyPoints(${u.points})">Use points</button></div></div>`:''}
<div id="co-summary"></div>
<button class="btn volt" style="width:100%;margin-top:14px;font-size:1.05rem" form="coform" type="submit">Place order</button>
<p style="text-align:center;color:var(--muted);font-size:.88rem">By ordering you agree to our terms. 45-day returns, always.</p></div>
</div></div></section>`;coSummary()}
function coAddr(){const pickup=coState.delivery==='pickup';
$('#co-addr').style.display=pickup?'none':'block';$('#co-store').style.display=pickup?'block':'none';
['co-address','co-city','co-post'].forEach(id=>{const el=document.getElementById(id);if(el)el.required=!pickup})}
function coPay(){$('#co-card').style.display=coState.pay==='card'?'block':'none'}
function applyPromo(){const code=$('#co-promo').value.trim().toUpperCase();const p=PROMOS[code];const sub=cartSubtotal();
if(!p){toast('That code is not valid — try VOLT10');return}
if(p.min&&sub<p.min){toast(code+' needs a subtotal of '+money(p.min)+' or more');return}
coState.promo=code;store.set('promo',code);toast('🎉 '+p.label);coSummary()}
function applyPoints(max){let v=Math.max(0,Math.min(max,+$('#co-points').value||0));coState.points=v;
toast(v?v+' VoltPoints applied ('+money(v/100)+' off)':'No points applied');coSummary()}
function coTotals(){const sub=cartSubtotal();const p=coState.promo?PROMOS[coState.promo]:null;
const discount=p&&(!p.min||sub>=p.min)?sub*p.off:0;
const pointsOff=Math.min(coState.points/100,sub-discount);
const delivery=coState.delivery==='pickup'?0:coState.delivery==='express'?12.95:(sub-discount>=99?0:6.95);
return{sub,discount,pointsOff,delivery,total:Math.max(0,sub-discount-pointsOff+delivery)}}
function coSummary(){const c=cart(),t=coTotals();
$('#co-items').innerHTML=c.map(it=>`<div class="citem"><img src="${it.img}" alt=""><div style="flex:1"><b>${esc(it.name)}</b>
<div style="color:var(--muted);font-size:.85rem">${esc(it.detail||'')} × ${it.qty}</div></div><b>${money(it.price*it.qty)}</b></div>`).join('');
$('#co-summary').innerHTML=`<div class="sumrow"><span>Subtotal</span><b>${money(t.sub)}</b></div>
${t.discount?`<div class="sumrow" style="color:var(--green)"><span>Promo ${esc(coState.promo)}</span><b>−${money(t.discount)}</b></div>`:''}
${t.pointsOff?`<div class="sumrow" style="color:var(--green)"><span>VoltPoints</span><b>−${money(t.pointsOff)}</b></div>`:''}
<div class="sumrow"><span>Delivery</span><b>${t.delivery===0?'FREE':money(t.delivery)}</b></div>
<div class="sumrow" style="font-size:1.2rem;border-top:2px solid var(--line);padding-top:12px"><span>Total</span><b>${money(t.total)}</b></div>
<div class="sumrow"><span>VoltPoints earned</span><b>${Math.floor(t.total)} pts</b></div>`}
function placeOrder(e){e.preventDefault();
if(coState.pay==='card'){const num=$('#co-cardnum').value.replace(/\s/g,'');
if(!/^\d{15,16}$/.test(num)){toast('Please enter a valid 15–16 digit card number');$('#co-cardnum').focus();return false}
if(!/^\d{2}\/\d{2}$/.test($('#co-exp').value.trim())){toast('Expiry must look like MM/YY');return false}
if(!/^\d{3,4}$/.test($('#co-cvc').value.trim())){toast('CVC must be 3–4 digits');return false}}
const t=coTotals(),u=currentUser();
const order={ref:'VE-'+Math.random().toString(36).slice(2,8).toUpperCase(),date:new Date().toISOString(),
items:cart(),subtotal:t.sub,discount:t.discount,delivery:t.delivery,total:t.total,method:coState.delivery,
pay:coState.pay,name:$('#co-name').value.trim(),email:$('#co-email').value.trim(),
address:coState.delivery==='pickup'?$('#co-pickstore').value:[$('#co-address').value,$('#co-city').value,$('#co-post').value].join(', '),
pointsEarned:Math.floor(t.total),pointsUsed:coState.points};
const orders=store.get('orders',[]);orders.unshift(order);store.set('orders',orders);
if(u){u.points=Math.max(0,(u.points||0)-coState.points)+order.pointsEarned;u.phone=$('#co-phone').value.trim();saveUser(u)}
store.set('cart',[]);store.set('promo',null);renderDrawer();
const eta=new Date(Date.now()+(coState.delivery==='express'?1:coState.delivery==='pickup'?0:3)*864e5);
openModal(`<div style="text-align:center"><div style="font-size:3.2rem">🎉</div><h2>Order confirmed!</h2>
<p>Order <b>${order.ref}</b> · total <b>${money(order.total)}</b><br>
${coState.delivery==='pickup'?'Ready for pickup in about 2 hours at '+esc(order.address):'Estimated delivery <b>'+eta.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})+'</b> to '+esc(order.address)}<br>
Confirmation sent to ${esc(order.email)}.${u?' You earned <b>'+order.pointsEarned+' VoltPoints</b>.':''}</p>
<div class="row" style="justify-content:center"><a class="btn volt" href="dashboard.html?tab=orders">Track my order</a><a class="btn ghost" href="shop.html">Keep shopping</a></div></div>`);
$('#app').innerHTML=`<section><div class="wrap"><div class="empty">🎉<br><h2>Thank you for shopping at VoltEdge</h2><p>Order ${order.ref} is confirmed.</p><a class="btn volt" href="dashboard.html?tab=orders">Track my order</a></div></div></section>`;
return false}

/* ---------- AUTH ---------- */
function authShell(title,sub,inner){$('#app').innerHTML=`<section><div class="wrap"><div class="formwrap">
<div class="card" style="padding:34px"><div style="text-align:center;font-size:2.4rem">⚡</div>
<h1 style="text-align:center;margin:.2em 0">${title}</h1><p style="text-align:center;color:var(--muted)">${sub}</p>${inner}</div></div></div></section>`}
function pageLogin(){authShell('Welcome back','Sign in for faster checkout, order tracking and VoltPoints.',`
<form onsubmit="return doLogin(event)">
<div class="field"><label>Email</label><input id="li-email" type="email" required></div>
<div class="field"><label>Password</label><input id="li-pass" type="password" required></div>
<p class="err" id="li-err"></p>
<button class="btn volt" style="width:100%">Sign in</button></form>
<p style="text-align:center"><a href="forgot.html">Forgot your password?</a> · New here? <a href="signup.html">Create an account</a></p>`)}
async function doLogin(e){e.preventDefault();const email=$('#li-email').value.trim().toLowerCase();
const u=users().find(x=>x.email===email);const err=$('#li-err');
if(!u){err.textContent='No account with that email — create one below.';err.style.display='block';return false}
if(await hashPw($('#li-pass').value,u.salt)!==u.hash){err.textContent='That password does not match. Try again or reset it.';err.style.display='block';return false}
store.set('session',email);toast('👋 Welcome back, '+u.name.split(' ')[0]+'!');
setTimeout(()=>location.href='dashboard.html',600);return false}
function pageSignup(){authShell('Join VoltEdge','Free forever — earn VoltPoints on every order and check out in seconds.',`
<form onsubmit="return doSignup(event)">
<div class="field"><label>Full name</label><input id="su-name" required></div>
<div class="field"><label>Email</label><input id="su-email" type="email" required></div>
<div class="field"><label>Phone (optional)</label><input id="su-phone" type="tel"></div>
<div class="field"><label>Create password (8+ characters)</label><input id="su-pass" type="password" required></div>
<div class="field"><label>Confirm password</label><input id="su-pass2" type="password" required></div>
<label class="row" style="margin-bottom:14px"><input type="checkbox" id="su-news" checked> Email me Tech Week deals and price drops</label>
<p class="err" id="su-err"></p>
<button class="btn volt" style="width:100%">Create my account</button></form>
<p style="text-align:center">Already a member? <a href="login.html">Sign in</a></p>`)}
async function doSignup(e){e.preventDefault();const err=$('#su-err');err.style.display='none';
const name=$('#su-name').value.trim(),email=$('#su-email').value.trim().toLowerCase(),pw=$('#su-pass').value;
if(name.length<2){err.textContent='Please enter your name.';err.style.display='block';return false}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent='Please enter a valid email address.';err.style.display='block';return false}
if(users().some(u=>u.email===email)){err.textContent='An account with that email already exists — sign in instead.';err.style.display='block';return false}
if(pw.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return false}
if(pw!==$('#su-pass2').value){err.textContent='Passwords do not match.';err.style.display='block';return false}
const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
saveUser({name,email,phone:$('#su-phone').value.trim(),salt,hash:await hashPw(pw,salt),points:250,joined:new Date().toISOString(),news:$('#su-news').checked});
store.set('session',email);
openModal(`<div style="text-align:center"><div style="font-size:3rem">⚡</div><h2>Welcome to VoltEdge, ${esc(name.split(' ')[0])}!</h2>
<p>We have added <b>250 VoltPoints</b> to your account as a welcome gift. Your code <b>FIRSTVOLT</b> takes 12% off your first order over $200.</p>
<a class="btn volt" href="deals.html">Shop Tech Week</a></div>`);return false}
function pageForgot(){authShell('Reset your password','Enter your account email and choose a new password.',`
<form onsubmit="return doForgot(event)">
<div class="field"><label>Account email</label><input id="fg-email" type="email" required></div>
<div class="field"><label>New password (8+ characters)</label><input id="fg-pass" type="password" required></div>
<div class="field"><label>Confirm new password</label><input id="fg-pass2" type="password" required></div>
<p class="err" id="fg-err"></p>
<button class="btn volt" style="width:100%">Reset password</button></form>
<p style="text-align:center">Remembered it? <a href="login.html">Sign in</a></p>`)}
async function doForgot(e){e.preventDefault();const err=$('#fg-err');err.style.display='none';
const email=$('#fg-email').value.trim().toLowerCase(),u=users().find(x=>x.email===email);
if(!u){err.textContent='No account with that email. Check the spelling or create an account.';err.style.display='block';return false}
if($('#fg-pass').value.length<8){err.textContent='Password must be at least 8 characters.';err.style.display='block';return false}
if($('#fg-pass').value!==$('#fg-pass2').value){err.textContent='Passwords do not match.';err.style.display='block';return false}
u.salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
u.hash=await hashPw($('#fg-pass').value,u.salt);saveUser(u);
toast('✅ Password reset — sign in with your new password');
setTimeout(()=>location.href='login.html',900);return false}

/* ---------- DASHBOARD ---------- */
function orderStage(o){const mins=(Date.now()-new Date(o.date).getTime())/6e4;
if(o.method==='pickup')return mins<30?0:mins<120?1:2;
return mins<60?0:mins<60*20?1:mins<60*44?2:3}
function orderTimeline(o){const stages=o.method==='pickup'?['Order confirmed','Being prepared','Ready for pickup']:['Order confirmed','Packed & dispatched','Out for delivery','Delivered'];
const cur=orderStage(o);
return `<ul class="tl">${stages.map((s,i)=>`<li class="${i<=cur?'done':''}">${s}${i===cur?' — current status':''}</li>`).join('')}</ul>`}
let dashTab='orders';
function pageDashboard(){const u=currentUser();
if(!u){$('#app').innerHTML=`<section><div class="wrap"><div class="empty">🔐<br><h2>Sign in to your account</h2><p>Orders, tracking, wishlist, repairs and VoltPoints live here.</p>
<div class="row" style="justify-content:center"><a class="btn volt" href="login.html">Sign in</a><a class="btn ghost" href="signup.html">Create account</a></div></div></div></section>`;return}
dashTab=new URLSearchParams(location.search).get('tab')||'orders';
const orders=store.get('orders',[]).filter(o=>o.email===u.email);
const repairs=store.get('repairs',[]).filter(r=>r.email===u.email);
const tier=u.points>=5000?'Platinum':u.points>=2000?'Gold':u.points>=500?'Silver':'Member';
const nextTier=tier==='Platinum'?null:tier==='Gold'?[5000,'Platinum']:tier==='Silver'?[2000,'Gold']:[500,'Silver'];
$('#app').innerHTML=`<section><div class="wrap">
<div class="between"><div><h2 class="sec">Hello, ${esc(u.name.split(' ')[0])} 👋</h2>
<p class="sub">${esc(u.email)} · member since ${new Date(u.joined).toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</p></div>
<button class="btn ghost" onclick="logout()">Sign out</button></div>
<div class="perks" style="margin-bottom:26px">
<div class="perk"><div class="ic">⚡</div><h3>${(u.points||0).toLocaleString()} VoltPoints</h3><p>${tier} tier · worth ${money((u.points||0)/100)} off future orders</p>
${nextTier?`<div class="progress" style="margin-top:10px"><i style="width:${Math.min(100,u.points/nextTier[0]*100)}%"></i></div><p style="margin-top:6px">${(nextTier[0]-u.points).toLocaleString()} pts to ${nextTier[1]}</p>`:'<p>Top tier — enjoy free express delivery.</p>'}</div>
<div class="perk"><div class="ic">📦</div><h3>${orders.length} orders</h3><p>${orders.length?'Latest: '+orders[0].ref+' · '+money(orders[0].total):'Your first order earns double points this week.'}</p></div>
<div class="perk"><div class="ic">♥</div><h3>${favs().length} wishlist items</h3><p>Price drops on wishlist items are emailed to you.</p></div>
<div class="perk"><div class="ic">🔧</div><h3>${repairs.length} service bookings</h3><p>Repairs and installations, past and upcoming.</p></div></div>
<div class="tabs">${[['orders','📦 Orders'],['wishlist','♥ Wishlist'],['repairs','🔧 Repairs & installs'],['points','⚡ VoltPoints'],['profile','👤 Profile']].map(([k,l])=>`<button class="${dashTab===k?'on':''}" onclick="dashTab='${k}';renderDashTab()">${l}</button>`).join('')}</div>
<div id="dashtab"></div></div></section>`;
renderDashTab()}
function renderDashTab(){const u=currentUser();if(!u)return;
$$('.tabs button').forEach(b=>b.classList.remove('on'));
const idx={orders:0,wishlist:1,repairs:2,points:3,profile:4}[dashTab];
if($$('.tabs button')[idx])$$('.tabs button')[idx].classList.add('on');
const el=$('#dashtab');
if(dashTab==='orders'){const orders=store.get('orders',[]).filter(o=>o.email===u.email);
el.innerHTML=orders.length?orders.map(o=>`<div class="card" style="margin-bottom:18px">
<div class="between"><b style="font-size:1.1rem">Order ${o.ref}</b><span class="pill ${orderStage(o)>=(o.method==='pickup'?2:3)?'green':'amber'}">${o.method==='pickup'?['Confirmed','Preparing','Ready for pickup'][orderStage(o)]:['Confirmed','Dispatched','Out for delivery','Delivered'][orderStage(o)]}</span></div>
<p style="color:var(--muted)">${new Date(o.date).toLocaleString('en-GB')} · ${o.method==='pickup'?'Pickup: ':'Delivery to '}${esc(o.address)} · paid by ${esc(o.pay)}</p>
${o.items.map(it=>`<div class="citem"><img src="${it.img}" alt=""><div style="flex:1"><b>${esc(it.name)}</b><div style="color:var(--muted);font-size:.86rem">${esc(it.detail||'')} × ${it.qty}</div></div><b>${money(it.price*it.qty)}</b></div>`).join('')}
<div class="sumrow"><span>Subtotal</span><b>${money(o.subtotal)}</b></div>
${o.discount?`<div class="sumrow" style="color:var(--green)"><span>Discount</span><b>−${money(o.discount)}</b></div>`:''}
<div class="sumrow"><span>Delivery</span><b>${o.delivery===0?'FREE':money(o.delivery)}</b></div>
<div class="sumrow" style="font-size:1.1rem"><span>Total</span><b>${money(o.total)}</b></div>
<h4 style="margin:16px 0 0">Tracking</h4>${orderTimeline(o)}
<div class="row"><button class="btn small" onclick="reorder('${o.ref}')">↻ Buy again</button>
<a class="btn ghost small" href="contact.html">Need help with this order?</a></div></div>`).join('')
:'<div class="empty">📦<br>No orders yet.<br><a class="btn volt" style="margin-top:12px" href="deals.html">Shop Tech Week deals</a></div>'}
else if(dashTab==='wishlist'){const list=favs().map(byId).filter(Boolean);
el.innerHTML=list.length?`<div class="grid">${list.map(pcard).join('')}</div><p style="color:var(--muted)">Tap ♥ on a card to remove it from your wishlist.</p>`
:'<div class="empty">♥<br>Your wishlist is empty.<br><a class="btn volt" style="margin-top:12px" href="shop.html">Browse products</a></div>'}
else if(dashTab==='repairs'){const list=store.get('repairs',[]).filter(r=>r.email===u.email);
const tradeins=store.get('tradeins',[]);
el.innerHTML=(list.length?list.map(r=>`<div class="card" style="margin-bottom:14px"><div class="between">
<b>${esc(r.type)}</b><span class="pill green">${esc(r.status)}</span></div>
<p style="color:var(--muted);margin:.4em 0">Ref ${r.ref} · ${esc(r.device||'')} · ${esc(r.store)} · ${r.date} ${esc(r.time)} · from ${money(r.price)}</p>
<button class="btn ghost small" onclick="cancelRepair('${r.ref}')">Cancel booking</button></div>`).join('')
:'<div class="empty">🔧<br>No service bookings yet.<br><a class="btn volt" style="margin-top:12px" href="services.html#repair">Book a repair</a></div>')
+(tradeins.length?`<h3>♻️ Trade-in estimates</h3>${tradeins.map(t=>`<div class="card" style="margin-bottom:10px"><b>${money(t.value+t.bonus)}</b> including Tech Week bonus · ${esc(t.status)} · ${new Date(t.date).toLocaleDateString('en-GB')}</div>`).join('')}`:'')}
else if(dashTab==='points'){const orders=store.get('orders',[]).filter(o=>o.email===u.email);
el.innerHTML=`<div class="card"><h3 style="margin-top:0">⚡ ${(u.points||0).toLocaleString()} VoltPoints = ${money((u.points||0)/100)} off</h3>
<p style="color:var(--muted)">Earn 1 point per $1 spent. 100 points = $1 off at checkout. Points never expire while your account is active.</p>
<table class="spec"><tr><td>Welcome bonus</td><td><b>+250 pts</b></td></tr>
${orders.map(o=>`<tr><td>Order ${o.ref}</td><td><b>+${o.pointsEarned} pts</b>${o.pointsUsed?' · −'+o.pointsUsed+' redeemed':''}</td></tr>`).join('')}
</table><a class="btn volt" style="margin-top:16px" href="shop.html">Earn more points</a></div>`}
else{el.innerHTML=`<div class="card" style="max-width:560px"><h3 style="margin-top:0">Profile</h3>
<form onsubmit="return saveProfile(event)">
<div class="field"><label>Full name</label><input id="pf-name" value="${esc(u.name)}" required></div>
<div class="field"><label>Email</label><input value="${esc(u.email)}" disabled></div>
<div class="field"><label>Phone</label><input id="pf-phone" value="${esc(u.phone||'')}"></div>
<label class="row" style="margin-bottom:14px"><input type="checkbox" id="pf-news" ${u.news?'checked':''}> Email me deals and price drops</label>
<button class="btn volt">Save changes</button></form>
<hr style="border:0;border-top:1px solid var(--line);margin:22px 0">
<h4>Change password</h4><form onsubmit="return changePass(event)">
<div class="field"><label>Current password</label><input id="pf-cur" type="password" required></div>
<div class="field"><label>New password (8+ characters)</label><input id="pf-new" type="password" required></div>
<button class="btn ghost">Update password</button></form></div>`}}
function reorder(ref){const o=store.get('orders',[]).find(x=>x.ref===ref);if(!o)return;
const c=cart();o.items.forEach(it=>{const ex=c.find(x=>x.key===it.key);ex?ex.qty+=it.qty:c.push({...it})});
setCart(c);toast('↻ Order '+ref+' added back to your cart');openDrawer()}
function cancelRepair(ref){store.set('repairs',store.get('repairs',[]).filter(r=>r.ref!==ref));toast('Booking '+ref+' cancelled');renderDashTab()}
function saveProfile(e){e.preventDefault();const u=currentUser();u.name=$('#pf-name').value.trim();u.phone=$('#pf-phone').value.trim();u.news=$('#pf-news').checked;saveUser(u);toast('✅ Profile saved');pageDashboard();return false}
async function changePass(e){e.preventDefault();const u=currentUser();
if(await hashPw($('#pf-cur').value,u.salt)!==u.hash){toast('Current password does not match');return false}
if($('#pf-new').value.length<8){toast('New password must be at least 8 characters');return false}
u.salt=Math.random().toString(36).slice(2)+Date.now().toString(36);u.hash=await hashPw($('#pf-new').value,u.salt);saveUser(u);
toast('✅ Password updated');e.target.reset();return false}

/* ---------- ABOUT / CONTACT / FAQ ---------- */
function pageAbout(){$('#app').innerHTML=`
<div class="hero"><div class="wrap"><div><span class="eyebrow">Since 2011</span>
<h1>The megastore that <em>shows its working.</em></h1>
<p>VoltEdge started as one repair bench in Central Mall. Fifteen years on we run 14 megastores and serve 2.1 million customers — with the same rule we started with: full specs, honest prices, and help from people who actually use the tech.</p>
<div class="stats"><div><b>14</b><span>megastores</span></div><div><b>2.1M</b><span>customers</span></div><div><b>480</b><span>repair technicians</span></div><div><b>4.8★</b><span>average rating</span></div></div></div>
<img src="${img(264507)}" alt="Inside the VoltEdge flagship megastore"></div></div>
<section><div class="wrap"><div class="twocol">
<div><h2 class="sec">How we work</h2>
<p>Every product page carries the full specification table, the real stock count and every verified review — good or bad. If a rival sells the same model cheaper, our price-match promise refunds the difference within 14 days.</p>
<p>Our repair bars fix devices from any retailer with genuine parts. Trade-ins are refurbished for resale or recycled; in 2025 we kept 96 tonnes of electronics out of landfill.</p>
<a class="btn volt" href="stores.html">Visit a store</a> <a class="btn ghost" href="services.html">Explore services</a></div>
<img src="${img(4482900)}" style="border-radius:20px;aspect-ratio:4/3;object-fit:cover;width:100%" alt="Customer paying at VoltEdge">
</div>
<section style="padding-bottom:0"><h2 class="sec">What we stand for</h2><p class="sub">Four promises, printed on every receipt.</p>
<div class="perks">
<div class="perk"><div class="ic">🏷️</div><h3>Price-match promise</h3><p>Find it cheaper within 14 days and we refund double the difference.</p></div>
<div class="perk"><div class="ic">↩️</div><h3>45-day returns</h3><p>Opened or not — if it is not right, bring it back for a full refund.</p></div>
<div class="perk"><div class="ic">🛡️</div><h3>Real warranties</h3><p>Minimum 2 years on everything, handled in-store, no call-centre maze.</p></div>
<div class="perk"><div class="ic">♻️</div><h3>Responsible trade-in</h3><p>Refurbished or recycled — never landfilled, always credited fairly.</p></div>
</div></section>
<section style="padding-bottom:0"><h2 class="sec">What customers say</h2><p class="sub">From 48,000+ verified reviews.</p>
<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">${REVIEWS.map(r=>`<div class="review"><span class="stars">${stars(r.stars)}</span><p>“${esc(r.text)}”</p><b>${esc(r.name)}</b> <span style="color:var(--muted)">· verified buyer · ${esc(r.item)}</span></div>`).join('')}</div></section>
</div></section>`}
function pageContact(){const u=currentUser();$('#app').innerHTML=`<section><div class="wrap">
<h2 class="sec">Contact VoltEdge</h2><p class="sub">Real humans, 7 days a week. Average first reply: under 4 hours.</p>
<div class="twocol"><div class="card"><h3 style="margin-top:0">Send us a message</h3>
<form onsubmit="return sendContact(event)">
<div class="field"><label>Your name</label><input id="ct-name" value="${u?esc(u.name):''}" required></div>
<div class="field"><label>Email</label><input id="ct-email" type="email" value="${u?esc(u.email):''}" required></div>
<div class="field"><label>Topic</label><select id="ct-topic"><option>Order & delivery</option><option>Repair</option><option>Trade-in</option><option>Returns & warranty</option><option>Product advice</option><option>Something else</option></select></div>
<div class="field"><label>Order reference (if you have one)</label><input id="ct-ref"></div>
<div class="field"><label>Message</label><textarea id="ct-msg" rows="5" required></textarea></div>
<button class="btn volt" style="width:100%">Send message</button></form></div>
<div><div class="perks" style="grid-template-columns:1fr">
<div class="perk"><div class="ic">📞</div><h3>Call us</h3><p><a href="tel:+15550194400">+1 (555) 019-4400</a> · 9:00 – 22:00 daily</p></div>
<div class="perk"><div class="ic">✉️</div><h3>Email</h3><p><a href="mailto:hello@voltedge.example">hello@voltedge.example</a></p></div>
<div class="perk"><div class="ic">🏬</div><h3>In store</h3><p>14 megastores with repair bars and trade-in desks. <a href="stores.html">Find yours</a></p></div>
<div class="perk"><div class="ic">❓</div><h3>Quick answers</h3><p>Delivery, returns, warranty and VoltPoints explained in our <a href="faq.html">FAQ</a>.</p></div>
</div><img src="${img(2506923)}" style="border-radius:20px;margin-top:18px;aspect-ratio:16/8;object-fit:cover;width:100%" alt="VoltEdge Neon District at night"></div>
</div></div></section>`}
function sendContact(e){e.preventDefault();const msg=$('#ct-msg').value.trim();
if(msg.length<10){toast('Please write a little more so we can help properly');return false}
const list=store.get('messages',[]);list.unshift({name:$('#ct-name').value.trim(),email:$('#ct-email').value.trim(),topic:$('#ct-topic').value,ref:$('#ct-ref').value.trim(),msg,date:new Date().toISOString()});store.set('messages',list);
openModal(`<div style="text-align:center"><div style="font-size:3rem">✉️</div><h2>Message sent</h2>
<p>Thanks, ${esc($('#ct-name').value.trim().split(' ')[0])} — our ${esc($('#ct-topic').value.toLowerCase())} team will reply to ${esc($('#ct-email').value.trim())} within 4 working hours.</p>
<button class="btn volt" onclick="closeModal()">Done</button></div>`);e.target.reset();return false}
function pageFaq(){$('#app').innerHTML=`<section><div class="wrap" style="max-width:860px">
<h2 class="sec">Help & FAQ</h2><p class="sub">Everything about delivery, returns, warranty, trade-in and repairs.</p>
<div class="field"><input id="faq-q" type="search" aria-label="Search help" oninput="filterFaq(this.value)"></div>
<div id="faqlist">${FAQS.map(([q,a],i)=>`<div class="faqitem" data-q="${esc((q+' '+a).toLowerCase())}">
<button onclick="this.parentElement.classList.toggle('open')">${esc(q)}<span>▾</span></button><div class="a">${esc(a)}</div></div>`).join('')}</div>
<div class="card" style="text-align:center;margin-top:26px"><h3 style="margin-top:0">Still stuck?</h3>
<p style="color:var(--muted)">Call <a href="tel:+15550194400">+1 (555) 019-4400</a> or message the team — average first reply under 4 hours.</p>
<a class="btn volt" href="contact.html">Contact us</a></div>
</div></section>`}
function filterFaq(q){q=q.trim().toLowerCase();let shown=0;
$$('.faqitem').forEach(el=>{const hit=!q||el.dataset.q.includes(q);el.style.display=hit?'':'none';if(hit)shown++});
if(!shown)toast('No answers match — try different words or contact us')}

/* ---------- ROUTER ---------- */
document.addEventListener('DOMContentLoaded',()=>{renderChrome();
const page=document.body.dataset.page;
({'index.html':pageHome,'shop.html':pageShop,'product.html':pageProduct,'deals.html':pageDeals,
'services.html':pageServices,'stores.html':pageStores,'checkout.html':pageCheckout,'login.html':pageLogin,
'signup.html':pageSignup,'forgot.html':pageForgot,'dashboard.html':pageDashboard,'about.html':pageAbout,
'contact.html':pageContact,'faq.html':pageFaq}[page]||pageHome)();
if(location.hash){const t=$(location.hash);if(t)setTimeout(()=>t.scrollIntoView({behavior:'smooth'}),150)}});
