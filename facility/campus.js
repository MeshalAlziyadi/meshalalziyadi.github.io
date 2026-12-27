// The campus: buildings, places and their texts
{const D=window.D,Z=D.zones.find(z=>z.id==='Z10');D.zones=[Z,...D.zones.filter(z=>z!==Z)];
D.cats.push('المباني');D.catsE.push('Buildings');const B=D.cats.length-1;
Z.ar='ساحة المنشأة';Z.en='Facility site';Z.img='img/GATE.webp';
const O={Z8:['البهو الرئيسي','Main lobby'],Z9:['الورشة ومنطقة التحميل','Workshop and loading bay']};for(const z of D.zones)if(O[z.id]){z.ar=O[z.id][0];z.en=O[z.id][1]}
const S=D.sys,b=(id,ar,en,d,de,rows,has)=>S[id]={c:B,ar,en,d,de,rows,has};
b('BLD1','مبنى المكاتب','Office building','طابقان للإدارة والموظفين، بواجهة زجاجية ومدخل مظلل على الشارع الرئيسي.','Two floors for management and staff, with a glazed front and a covered entrance on the boulevard.',
 [['المساحة','Floor area','3,600 م²','3,600 m²'],['الطوابق','Floors','2','2'],['محطات العمل','Workstations','288','288']],
 [['قاعات اجتماعات','Meeting rooms'],['مكاتب مديرين','Directors’ offices'],['استقبال ومقهى','Reception and café'],['مصعدان وسلم','Two lifts and a stair'],['تحكم بالدخول وكاميرات','Access control and CCTV']]);
b('BLD2','مبنى الأنظمة والخدمات المركزية','Central utilities building','يجمع أنظمة المنشأة تحت سقف واحد: التبريد والكهرباء والحريق والمياه والهواء.','Brings the facility’s systems under one roof: cooling, power, fire, water and air.',
 [['المساحة','Floor area','6,500 م²','6,500 m²'],['الارتفاع','Height','15 م','15 m'],['الغرف المتصلة','Connected rooms','9','9']],
 [['محطة تبريد','Chiller plant'],['كهرباء رئيسية ومولدات','Main electrical and generators'],['مضخات حريق','Fire pumps'],['مياه وغلايات','Water and boilers'],['مناولة هواء','Air handling'],['ورشة ومنطقة تحميل','Workshop and loading bay']]);
b('BLD3','مركز البيانات والبنية التحتية','Data centre and infrastructure','مبنى مؤمّن بسياج مستقل ومولدات احتياطية ووحدات تبريد على السطح.','A secured building with its own fence, standby generators and rooftop cooling units.',
 [['المساحة','Floor area','3,700 م²','3,700 m²'],['الارتفاع','Height','13 م','13 m'],['المولدات الاحتياطية','Standby generators','6','6'],['وحدات التبريد على السطح','Rooftop cooling units','24','24']],
 [['صالات خوادم','Server halls'],['بطاريات وUPS','Batteries and UPS'],['إطفاء بالغاز','Gas fire suppression'],['غرفة مراقبة','Control room']]);
b('BLD4','مصنع المواد الكيميائية','Chemical production plant','أكبر مباني الموقع: صالة إنتاج، ومنطقة معالجة، وخزانات بحوض احتواء، ومبنى مكاتب ملاصق.','The largest building on site: a production hall, a process area, bunded storage tanks and an attached office block.',
 [['مساحة صالة الإنتاج','Production hall','9,400 م²','9,400 m²'],['الارتفاع','Height','27 م','27 m'],['خزانات التخزين','Storage tanks','6','6'],['أوعية المعالجة','Process vessels','14','14'],['المكاتب','Offices','20','20']],
 [['خطوط إنتاج ومعدات','Production lines and equipment'],['لوحات كهربائية','Electrical panels'],['إنذار وإطفاء ورغوة','Fire alarm, sprinklers and foam'],['تصريف واحتواء','Drainage and containment'],['خطوط سلامة ومعدات وقاية','Safety lines and PPE'],['استراحات ودورات مياه','Break rooms and restrooms'],['مواقف سيارات','Car parking']]);
b('BLD5','المستودعات والمعدات','Warehouse and equipment','مستودع لقطع الغيار والمعدات الثقيلة والسيارات، بأرصفة تحميل مباشرة على الساحة.','Storage for spare parts, heavy equipment and vehicles, with loading docks facing the yard.',
 [['المساحة','Floor area','7,100 م²','7,100 m²'],['الارتفاع','Height','15 م','15 m'],['أرصفة التحميل','Loading docks','10','10'],['المكاتب','Offices','5','5']],
 [['أرفف قطع غيار','Spare parts racking'],['معدات ثقيلة','Heavy equipment'],['سيارات ورافعات شوكية','Vehicles and forklifts'],['استراحة ودورة مياه','Break room and restroom']]);
const n=(id,c,ar,en,d,de)=>S[id]={c,ar,en,d,de};
n('SITE GENERATORS',5,'مولدات مركز البيانات','Data centre generators','تغذي مركز البيانات عند انقطاع التيار الرئيسي.','Feed the data centre when the main supply fails.');
n('DOCKS',7,'أرصفة التحميل','Loading docks','تُحمّل الشاحنات منها وتُفرّغ على مستوى أرضية المستودع.','Trucks load and unload here at the warehouse floor level.');
n('FOAM',1,'قواذف الرغوة','Foam monitors','توجّه الرغوة أو الماء نحو الخزانات عند الحريق.','Aim foam or water at the tanks in a fire.');
n('SAFETY',7,'دش الطوارئ وغسيل العيون','Emergency shower and eyewash','يغسل المواد الكيميائية عن الجسم والعينين فور التعرض لها.','Washes chemicals off the body and eyes right after exposure.');
n('PROCESS',7,'منطقة المعالجة','Process area','أبراج وأوعية ومفاعلات على منصات فولاذية، يخدمها جسر أنابيب.','Columns, vessels and reactors on steel platforms, served by a pipe rack.');
n('TANK FARM',7,'خزانات المواد الكيميائية','Chemical storage tanks','ستة خزانات داخل حوض خرساني يحتوي أي تسرب.','Six tanks inside a concrete bund that holds any leak.');
n('PIPE RACK',3,'جسر الأنابيب','Pipe rack','ينقل المواد والمياه والهواء المضغوط بين المصنع ومنطقة المعالجة.','Carries product, water and compressed air between the plant and the process area.');
Z.tags=[['BLD1',[-116,-30,13]],['BLD2',[-112,44,18]],['BLD3',[4,-46,17]],['BLD4',[50,60,31]],['BLD5',[100,-45,19]],
 ['ARM BARRIER & ROAD BLOCKER SYSTEM',[-171.5,-4.4,1.4]],['GOLF CAR',[-134,-6.9,2.1]],['COOLING TOWERS',[-27,52,7.6]],['TRANSFORMERS',[-152.5,49,3.9]],['FIRE WATER TANKS',[-125,89.6,6]],['FIRE HYDRANT',[-104,14.6,1.2]],['SITE GENERATORS',[-20.3,-83,3.6]],['PROCESS',[136,54,9]],['PIPE RACK',[140,51.7,9.4]],['TANK FARM',[145,97,8]],['FOAM',[121.2,92,1.8]],['SAFETY',[120.2,78,2.4]],['DOCKS',[106.8,-27,3.2]],
 ['>Z11',[-116,-21,2.6]],['>Z8',[-90,22.4,2.6]],['>Z9',[-58.5,23.4,2.6]]];Z.room=null;
window.SPOT={GATE:{at:[-160.5,-4.9,3,.02]},
 BLD1:{b:1,at:[-122.5,-7.4,-62,.12],in:['Z11'],orbit:[-116,-34,-150,32,46]},
 BLD2:{b:1,at:[-101,-6.6,66,.14],in:['Z8','Z9'],orbit:[-90,50,-168,-34,64]},
 BLD3:{b:1,at:[-26,6.6,-68,.13],orbit:[-13,-48,-62,38,52]},
 BLD4:{b:1,at:[-14,12.4,38,.15],orbit:[78,74,-46,-26,92]},
 BLD5:{b:1,at:[56,4.4,-52,.1],orbit:[110,-55,34,42,60]}}}
