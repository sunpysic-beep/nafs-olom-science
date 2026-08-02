/* ====================================================================
   البيانات الثابتة — التبويبات والأقسام والمؤشرات (من ملف المصنف)
==================================================================== */
const TABS = [
  {id:'life',  name:'علوم الحياة',        cls:'life',  ico:'🌱'},
  {id:'phys',  name:'العلوم الفيزيائية',   cls:'phys',  ico:'⚛️'},
  {id:'earth', name:'علوم الأرض والفضاء',  cls:'earth', ico:'🪐'},
];
const SECTIONS = [
  {id:'s1', tab:'life', ico:'🧫', name:'التركيب والوظيفة في المخلوقات الحية'},
  {id:'s2', tab:'life', ico:'🦋', name:'تنظيم المخلوقات الحية وتنوعها'},
  {id:'s3', tab:'life', ico:'🌍', name:'الأنظمة البيئية وتفاعلاتها'},
  {id:'s4', tab:'life', ico:'🧬', name:'الوراثة'},
  {id:'s5', tab:'phys', ico:'🧪', name:'المادة وتفاعلاتها'},
  {id:'s6', tab:'phys', ico:'🏃‍♀️', name:'الحركة والقوى'},
  {id:'s7', tab:'phys', ico:'💡', name:'الطاقة'},
  {id:'s8', tab:'phys', ico:'🌊', name:'الموجات والاهتزازات'},
  {id:'s9', tab:'phys', ico:'🧲', name:'الكهرومغناطيسية'},
  {id:'s10',tab:'earth',ico:'🌙', name:'الكون والنظام الشمسي'},
  {id:'s11',tab:'earth',ico:'🌋', name:'النظام الأرضي'},
];
const DEFAULT_INDICATORS = {
s1:[
"يوضح مفهوم الخلية، ويميز بين المخلوقات وحيدة الخلية والمخلوقات عديدة الخلايا.",
"يحدد تراكيب في الخلية ويسميها (النواة، السيتوبلازم، الغشاء الخلوي، الجدار الخلوي).",
"يربط بين التراكيب الخلوية ووظائفها المحددة.",
"يقارن بين الغشاء الخلوي في الخلية الحيوانية والجدار الخلوي في الخلية النباتية من حيث التركيب والوظيفة.",
"يميز البلاستيدات الخضراء في الخلية النباتية ويحدد وظيفتها.",
"يوضح العمليات الحيوية (النقل السلبي، الانتشار، البناء الضوئي، التنفس الخلوي) التي تتم داخل الخلايا الحيوانية والنباتية.",
"يحدد الأجهزة الأساسية في جسم الحيوان وأعضائها المتخصصة، ويربطها بوظائفها التي تساعدها على النمو والبقاء (الهضمي، الدوري، الإخراج، التنفس، الهيكلي والعضلي، العصبي).",
"يحدد تراكيب أساسية في النبات ويربطها بوظائف محددة تدعم نمو النبات وبقائه (الجذر والساق والأوراق والأزهار).",
"يصف الأنماط المختلفة لدورات حياة حيوانات مختلفة (الحشرات، والبرمائيات، والثدييات)، ونباتات مختلفة، ويقارن بينهما.",
"يصف التغيرات التي تطرأ على الحيوانات والنباتات أثناء دورات الحياة ويتوقعها بناءً على نمط التكاثر ودورة الحياة."
],
s2:[
"يصنف نباتات مختلفة من البيئة المحلية إلى مجموعتين (زهرية وغير زهرية)، ويقارن بينها في سمات وخصائص ظاهرية.",
"يذكر الخصائص والسمات المشتركة بين حيوانات متنوعة، ويعلل تصنيفها ضمن مجموعات محددة.",
"يصنف حيوانات وأحياء دقيقة من البيئة المحلية في مجموعات بناءً على خصائص ظاهرية مشتركة بينها."
],
s3:[
"يصف المجتمع الحيوي وأنواع الجماعات الحيوية والمخلوقات الحية التي تعيش فيه، وقدرتها على البقاء في مواطنها من خلال توافر مقومات الحياة.",
"يحدد العلاقات المتبادلة بين المخلوقات الحية وتفاعلها مع المكونات غير الحيوية في مواطنها، للحصول على حاجاتها.",
"يصف تأثير التغيرات المختلفة في المجتمعات الحيوية على بقاء الأنواع المختلفة واستمرارها.",
"يصف المكونات الحيوية وغير الحيوية في النظم البيئية وتفاعلها معا، لتوفير حاجات المخلوقات الحية، وأثرها في البقاء واستقرار النظام البيئي.",
"يحدد أسباب التغيرات في المواطن البيئية، وتأثيرها على النباتات والحيوانات التي تعيش فيها.",
"يحدد المشكلات الناتجة، ويقدم معطيات حول كفاية الحلول، لإعادة الاتزان البيئي.",
"يوضح تدوير المواد بين المخلوقات الحية وانتقال الطاقة في النظام البيئي من خلال السلسلة الغذائية ويصنف أدوارها المختلفة (منتج، مستهلك، محلل، مفترس، فريسة).",
"يصنف المخلوقات الحية إلى (ذاتية - غير ذاتية) التغذية.",
"يفسر عملية البناء الضوئي، ودورها في تحديد العلاقة بين النبات والطاقة التي يكون الحصول عليها من الشمس، لإنتاج الغذاء.",
"يحدد العوامل الفيزيائية التي تؤثر على قدرة النباتات والحيوانات على البقاء في مواطن محددة.",
"يتنبأ بالتغيرات التي ستحدث للمخلوقات الحية نتيجة التغيرات في بيئاتها.",
"يصف دور التكيفات التركيبية والسلوكية في مساعدة النباتات والحيوانات على العيش والبقاء في مواطن محددة.",
"يصف الظروف المناخية في البيئات المختلفة، وتأثيرها على المخلوقات الحية في كل منها.",
"يشرح تفاعل الإنسان مع البيئات، ويستنتج التأثير الإيجابي والسلبي للنشاطات البشرية على المواطن والجماعات البيئية.",
"يحدد الأحداث الطبيعية في بيئات المملكة العربية السعودية، ويتنبأ بتأثيراتها الإيجابية والسلبية.",
"يقترح حلولا لحماية موارد الأرض والحفاظ على البيئة."
],
s4:[
"يوضح أن التباين في الصفات المتوارثة ينتج عن نمط التباين بين الصفات الوراثية في مجموعات المخلوقات الحية من نفس النوع.",
"يطبق مخطط السلالة: لتتبع انتقال الصفات الوراثية من الآباء إلى الأبناء.",
"يقارن بين الصفات السائدة والصفات المتنحية، ويعرف رموز الحروف لكل منها، ويذكر أمثلة عليها.",
"يميز الصفات الوراثية عن الصفات المكتسبة، ويقارن بينهما.",
"يحدد بعض العوامل البيئية التي تؤثر على الصفات المكتسبة للحيوانات والنباتات (كمية الغذاء، كمية المياه، مقدار حركة الحيوان)، ويحدد الصفات التي تتأثر بالعوامل البيئية (الطول، والوزن، واللون)."
],
s5:[
"يحدد الخصائص الفيزيائية للمادة التي يمكن قياسها أو حسابها، ويوضح وحدات القياس العملية المستخدمة.",
"يميز المواد المختلفة في ضوء الخصائص الفيزيائية للمادة التي يمكن حسابها أو قياسها، كالكتلة والحجم والكثافة والطفو واللون ودرجة الغليان.",
"يقارن بين الموصلات والعوازل في ضوء خصائصها الفيزيائية، ويقدم أمثلة على ذلك.",
"يقارن من خلال النماذج بين حالات المادة (الصلبة والسائلة والغازية)، من حيث حركة وقوى التجاذب بين الجزيئات وتأثير ذلك على شكل المادة وحجمها.",
"يوضح التغيرات التي تطرأ على المادة بسبب تأثير الحرارة عليها.",
"يوضح التغير في تركيب المادة وخصائصها نتيجة التفاعل الكيميائي، ويستنتج أن كتلة المادة تبقى محفوظة أثناء التفاعل الكيميائي وعند تكوين المخاليط.",
"يفرق بين المخلوط والمركب، ويعدد أنواع المخاليط، ويميز بينها، ويعطي أمثلة على كل نوع منها.",
"يعرف المحلول، ويحدد مكوناته، ويصف تركيز المحلول من حيث النوعية (مركز، مخفف) أو الكمية (مشبع، غير مشبع).",
"يوضح مفهوم الذائبية، ويحدد العوامل المؤثرة فيها.",
"يميز بين الطرائق الفيزيائية المستخدمة في فصل مكونات المخلوط أو المحلول، ويعطي أمثلة عليها، ويصف عملية التقطير، ويحدد بعض التطبيقات الصناعية عليها.",
"يعرف ماهية الرابطة الكيميائية، ويشرح دورها في تغيير خصائص المادة الكيميائية، ويحدد المؤشرات الدالة على حدوث التفاعلات الكيميائية.",
"يصف التغير (التفاعل) الكيميائي مستخدمًا المعادلة الكيميائية محققًا قانون حفظ الكتلة، ويحدد ذرات عناصر المواد المتفاعلة والمواد الناتجة في المعادلة الكيميائية، ونسبها.",
"يصنف التفاعلات الكيميائية، ويعطي أمثلة على كل نوع منها، ويوضح العوامل المؤثرة في سرعة التفاعل الكيميائي على مجموعة متنوعة من التفاعلات الكيميائية.",
"يميز بين التفاعلات الماصة والطاردة للطاقة، ويقدم أمثلة على كل منهما.",
"يعرف الخاصية الكيميائية، ويصنف العناصر تبعًا لخصائصها الكيميائية.",
"يميز بين الأحماض والقواعد، ويقدم أمثلة على كل نوع منها.",
"يعدد استعمالات الأحماض والقواعد وفقًا لخصائصها، ويعرف الكواشف، ويقدم أمثلة عليها، ويوضح كيفية الكشف من خلالها عن الأحماض والقواعد.",
"يعرف الرقم الهيدروجيني، ويصنف بعض المواد الحامضية أو القاعدية أو المتعادلة في ضوء قيم محاليلها.",
"يوضح مفهوم تفاعل التعادل، ويسمي بعض أنواع الأملاح واستعمالاتها، ويستنتج أن الملح ناتج عن تفاعل الحمض مع القاعدة، ويحدد خصائصه."
],
s6:[
"يصف كيف تؤثر القوة في الأجسام شكلا وحركة.",
"يميز بين القوى المتزنة وغير المتزنة ويصف أثرها على الحركة.",
"يميز بين أنواع القوة حسب سبب وجودها (الجاذبية، الاحتكاك، المغناطيسية).",
"يحدد علاقة الموقع بالمسافة وبالحركة، ويوضح كيف يمكن تحديد موقع الجسم باستعمال نقطة مرجعية.",
"يعرف السرعة، ويحدد وحدة قياسها ويحسب السرعة بمعرفة المسافة والزمن، ويميز بين السرعة والسرعة المتجهة.",
"يعرف التسارع، ويحدد وحدة قياسه، ويحسب التسارع بمعرفة التغير في السرعة والتغير في الزمن، ويوضح أثر تغير اتجاه الحركة في التسارع.",
"يشرح قوانين نيوتن الثلاثة وتطبيقاتها من واقع حياته اليومية.",
"يوضح العلاقة بين قوة الجذب وبين أوزان الأجسام والعوامل المؤثرة فيها.",
"يشرح كيف تنشأ قوة الاحتكاك والعوامل المؤثرة في مقدارها، ويوضح أثر مقاومة الهواء في حركة الأجسام.",
"يفسر حدوث التجاذب والتنافر في القوة المغناطيسية مع عدم وجود تلامس بين الأجسام."
],
s7:[
"يوضح مفهوم الطاقة والشغل اعتمادًا على دورها وأثرها على الأجسام.",
"يشرح مفهوم طاقة الوضع والطاقة الحركية وعلاقتهما بحركة الأجسام.",
"يختار الآلة البسيطة التي تسهل إنجاز المهمة من عدة آلات، ويذكر أمثلة على فوائد الآلات البسيطة من واقع حياته اليومية.",
"يصف كيفية نقل الطاقة من مكان إلى آخر في محيطه وبين الأجسام والأنظمة.",
"يشرح مبدأ حفظ الطاقة، ويطبقه على أمثلة لتحويلات الطاقة من شكل لآخر في الحياة اليومية."
],
s8:[
"يوضح مفهوم الموجة ويمثلها بيانيًا.",
"يميز بين خصائص موجات الصوت والضوء نظريًا وبيانيًا.",
"يتنبأ بحركة الموجة عند تعرضها لبعض المؤثرات الطبيعية.",
"يصف انتقال الصوت والضوء كموجات عبر الأوساط المادية والفراغ ويميز بينهما.",
"يوضح مفهوم انعكاس وانكسار الضوء، ويدعم ذلك بالأمثلة من حوله لتطبيقات انعكاس وانكسار وامتصاص الضوء في المرايا والعدسات.",
"يفسر رؤية العين للأجسام والألوان من حوله.",
"يصف انتقال الصوت بامتصاصه أو عكسه عبر الأوساط والأجسام المختلفة.",
"يصف حدة وشدة الصوت ويحدد علاقتهما بالتردد."
],
s9:[
"يوضح مفهوم الشحنة الكهربائية، ويشرح تجاذب وتنافر الأجسام المشحونة نظريًا وبالرسم.",
"يشرح كيف يسري التيار الكهربائي في الدوائر الكهربائية.",
"يقارن بين الدوائر الكهربائية على التوالي والتوازي نظريًا وبالرسم.",
"يعرف المغناطيس، ويحدد أقطابه ويسميها، ويوضح كيفية تكوين المغانط.",
"يصف خصائص المغناطيس، ويعطي أمثلة على استخدامات المغانط في الحياة اليومية.",
"يقارن بين المغناطيس الدائم والمغناطيس الكهربائي، ويوضح كيف يمكن استخدامها في الحياة اليومية."
],
s10:[
"يصف الشكل الظاهري للقمر أثناء دورانه حول الأرض، ويسمي أطوار القمر المختلفة.",
"يفسر حدوث التغير في الشكل الظاهري للقمر أثناء دورانه حول الأرض.",
"يوضح أهمية حرارة الشمس، ويستنتج أثرها على جوانب الحياة من حوله.",
"يشرح حدوث ظاهرتي الليل والنهار، ويفسر حدوث ظاهرتي خسوف القمر وكسوف الشمس.",
"يشرح العلاقة بين ميل محور الأرض أثناء دورانها حول الشمس وحدوث الفصول الأربعة، ويوضح دوره في اختلاف أنماط الطقس فيها.",
"يشرح ظاهرة المد والجزر، ويوضح تأثير القمر في حدوثها وتأثيراتها الجيولوجية.",
"يصف حركة الأجرام السماوية بالمجموعة الشمسية، ويوضح علاقاتها ببعضها، ويستنتج تأثيراتها.",
"يميز الظواهر المرتبطة بحركة الأجرام السماوية، ويقدم الأدلة الداعمة لذلك.",
"يربط بين سرعة الدوران والجاذبية بين الأجرام السماوية، ويقدم الأدلة على ذلك.",
"يقارن بين المجموعة الشمسية والمجرة والكون من حيث الحجم ويحدد موقع المجموعة الشمسية في مجرة درب التبانة.",
"يقارن بين الشمس والنجوم الأخرى من حيث الحجم واللون ويربط بين لون النجم ودرجة حرارة النجم.",
"يميز مدى اتساع الكون وأحجام أجرامه، ويقدم الأدلة الداعمة لذلك."
],
s11:[
"يصنف طبقات الغلاف الجوي ويقارن بينها وفق أوجه التشابه والاختلاف، ويحدد بعض المشكلات البيئية الناتجة عن التغيرات في طبقات الغلاف الجوي.",
"يفسر حركة الكتل والتيارات الهوائية ويذكر تأثيرها على طقس الأرض.",
"يحدد أسباب تقلب الطقس وعلاقتها بدورة مياه الأرض، ويتوقع تأثيراتها البيئية على الطقس.",
"يشرح أسباب التغيرات المناخية في بعض مناطق العالم، ويقترح حلولاً متعددة لمعالجة تأثير وأخطار تقلبات الطقس.",
"يصف أغلفة الأرض والصفائح الأرضية، ويحدد طبقات الأرض التي تشكل الغلاف الصخري والغلاف الحيوي، ويميز بينهما.",
"يصف كيف تحرك الصهارة الصفائح الأرضية، ويفسر تكوّن المحيطات والجبال في ضوئها.",
"يصف معالم الأرض الطبيعية (معالم اليابسة والمعالم المائية) ويستنتج أسباب تكونها.",
"يوضح التغيرات والعمليات الجيولوجية التي تؤثر على سطح الأرض، ويصنفها ويحدد مواقعها.",
"يصف أثر الزلازل والبراكين في تشكيل سطح الأرض، ويوضح تغيير معالمها.",
"يفسر عوامل التعرية والتجوية وأسبابها، ويتوقع أنماط عملها ويوضح تأثيراتها في الأرض.",
"يتعرف على المعدن وخصائصه، ويصف علاقته بالصخر وكيف يتشكل.",
"يصف أنواع الصخور في منطقته، ويوضح صفاتها، واستعمالاتها والتغييرات التي تطرأ عليها.",
"يفسر الأحداث الجيولوجية التي تعرضت لها الصخور في منطقته ويوضح التغيرات التي طرأت عليها.",
"يربط بين تغير شكل الأرض والعمليات الجيولوجية الخارجية والداخلية، ويحدد مواقعها.",
"يفسر أسباب حدوث الزلازل والبراكين، ويتوقع الأضرار التي تنتج عنهما، ويقترح الحلول للوقاية للحد من آثارهما.",
"يحدد مواقع وأنواع محطات وأجهزة رصد الزلازل بالمملكة العربية السعودية، ويقارن بينهما."
]};

const DEFAULT_CONFIG = {
  teacher:{name:'أ. مها الجبلي', subject:'العلوم — المرحلة الابتدائية', principal:'أ. نورة الدعجاني', school:'الابتدائية 210 بالرياض'},
  openAccess:false,
  adminPass:'maha1234'
};

/* ====================================================================
   طبقة التخزين
==================================================================== */
async function sGet(key){ try{ const r = await window.storage.get(key, true); return r ? JSON.parse(r.value) : null; }catch(e){ return null; } }
async function sSet(key,val){ try{ await window.storage.set(key, JSON.stringify(val), true); return true; }catch(e){ console.error(e); toast('تعذر الحفظ — تحققي من الاتصال'); return false; } }
async function sDel(key){ try{ await window.storage.delete(key, true); }catch(e){} }
async function sList(prefix){ try{ const r = await window.storage.list(prefix, true); return r ? r.keys : []; }catch(e){ return []; } }

/* ====================================================================
   الحالة + بناء المحتوى وترحيل النسخة القديمة
   البنية: CONTENT[secId] = { indicators:[ {id,text, goals:[ {id,text,videoTitle,videoUrl, questions:[{id,text,options,correct}]} ]} ] }
==================================================================== */
let CONFIG=null, STUDENTS={}, CONTENT={}, USER=null, PROGRESS=null;
let currentTab='home', currentSec=null, currentInd=null;

function uid(){ return 'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,7); }
function toast(msg){ const h=document.getElementById('toastHost'); h.innerHTML=`<div class="toast">${msg}</div>`; setTimeout(()=>h.innerHTML='',2600); }
function esc(s){ return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function buildDefaultContent(){
  const c={};
  SECTIONS.forEach(s=>{
    c[s.id]={ indicators: DEFAULT_INDICATORS[s.id].map((t,i)=>({id:s.id+'_i'+(i+1), text:t, goals:[]})) };
  });
  return c;
}

/* ترحيل البنية القديمة (objectives/videos/questions) إلى البنية الجديدة دون فقدان أي بيانات */
function migrateIfNeeded(ct){
  let changed=false;
  SECTIONS.forEach(s=>{
    const sec = ct[s.id];
    if(!sec){ ct[s.id]={indicators:DEFAULT_INDICATORS[s.id].map((t,i)=>({id:s.id+'_i'+(i+1),text:t,goals:[]}))}; changed=true; return; }
    if(sec.indicators) return; // بنية حديثة
    changed=true;
    const inds = (sec.objectives||[]).map(o=>({id:o.id, text:o.text, goals:[]}));
    // الأسئلة القديمة المرتبطة بهدف → توضع كهدف تحت المؤشر المقابل
    const byInd={};
    (sec.questions||[]).forEach(q=>{
      const key = q.objId && inds.find(i=>i.id===q.objId) ? q.objId : '_none';
      (byInd[key]=byInd[key]||[]).push({id:q.id,text:q.text,options:q.options,correct:q.correct});
    });
    Object.keys(byInd).forEach(k=>{
      const target = k==='_none' ? inds[0] : inds.find(i=>i.id===k);
      if(target) target.goals.push({id:uid(), text:'أسئلة (منقولة من النسخة السابقة)', videoTitle:'', videoUrl:'', questions:byInd[k]});
    });
    // الفيديوهات القديمة → كل فيديو يصبح هدفًا تحت المؤشر الأول (مع الحفاظ على معرّفه لحفظ المشاهدات)
    (sec.videos||[]).forEach(v=>{
      if(inds[0]) inds[0].goals.push({id:v.id, text:v.title, videoTitle:v.title, videoUrl:v.url, questions:[]});
    });
    ct[s.id]={indicators:inds};
  });
  return changed;
}

async function loadCore(){
  const [cfg, st, ct] = await Promise.all([sGet('app:config'), sGet('app:students'), sGet('app:content')]);
  CONFIG = cfg || JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  STUDENTS = st || {};
  if(ct){ CONTENT = ct; if(migrateIfNeeded(CONTENT)) sSet('app:content', CONTENT); }
  else CONTENT = buildDefaultContent();
}

/* ====================================================================
   تسجيل الدخول
==================================================================== */
function loginMsg(txt, ok){ document.getElementById('loginMsg').innerHTML = txt?`<div class="loginMsg ${ok?'ok':'err'}">${txt}</div>`:''; }
function toggleAdminLogin(){
  document.getElementById('studentLoginBox').classList.toggle('hidden');
  document.getElementById('adminLoginBox').classList.toggle('hidden');
  loginMsg('');
}
async function studentLogin(){
  const id = document.getElementById('idInput').value.trim();
  if(!id){ loginMsg('اكتبي رقم الهوية أولًا'); return; }
  loginMsg('جارٍ التحقق…', true);
  await loadCore();
  const registered = STUDENTS[id];
  if(!registered && !CONFIG.openAccess){ loginMsg('عذرًا، رقم الهوية غير مسجل. تواصلي مع الأستاذة مها لإضافتك.'); return; }
  let name = registered ? registered.name : '';
  if(!registered){
    const gEl = document.getElementById('guestNameInput');
    if(gEl.classList.contains('hidden')){ gEl.classList.remove('hidden'); loginMsg('الدخول الحر مفعّل — اكتبي اسمك ثم اضغطي دخول مرة أخرى', true); return; }
    name = gEl.value.trim() || ('زائرة ' + id.slice(-4));
  }
  USER = {role:'student', id, name};
  PROGRESS = (await sGet('progress:'+id)) || {name, watched:{}, answers:{}};
  PROGRESS.name = name;
  await sSet('progress:'+id, PROGRESS);
  enterApp();
}
async function adminLogin(){
  const p = document.getElementById('adminPassInput').value;
  loginMsg('جارٍ التحقق…', true);
  await loadCore();
  if(p !== CONFIG.adminPass){ loginMsg('كلمة المرور غير صحيحة'); return; }
  USER = {role:'admin', id:'admin', name: CONFIG.teacher.name};
  enterApp();
}
function logout(){ USER=null; PROGRESS=null; currentTab='home'; currentSec=null; currentInd=null;
  document.getElementById('appView').classList.add('hidden');
  document.getElementById('loginView').classList.remove('hidden');
  document.getElementById('idInput').value=''; document.getElementById('adminPassInput').value='';
  document.getElementById('guestNameInput').classList.add('hidden'); loginMsg('');
}
function enterApp(){
  document.getElementById('loginView').classList.add('hidden');
  document.getElementById('appView').classList.remove('hidden');
  document.getElementById('userLabel').textContent = (USER.role==='admin'?'👩‍🏫 ':'👧 ') + USER.name;
  renderTabs(); go('home');
}

/* ====================================================================
   التنقل
==================================================================== */
function renderTabs(){
  const nav = document.getElementById('tabsNav');
  let html = `<button data-t="home" onclick="go('home')">🏠 الرئيسية</button>`;
  TABS.forEach(t=> html += `<button data-t="${t.id}" onclick="go('${t.id}')">${t.ico} ${t.name}</button>`);
  if(USER.role==='admin') html += `<button data-t="admin" onclick="go('admin')">⚙️ الإدارة</button>`;
  nav.innerHTML = html;
}
function go(tab){
  currentTab=tab; currentSec=null; currentInd=null;
  document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.toggle('active', b.dataset.t===tab));
  if(tab==='home') renderHome();
  else if(tab==='admin') renderAdmin();
  else renderTab(tab);
}

/* ====================================================================
   حسابات التقدم
==================================================================== */
function indStats(ind, prog){
  let total=0, done=0;
  ind.goals.forEach(g=>{
    if(g.videoUrl){ total++; if(prog?.watched?.[g.id]) done++; }
    g.questions.forEach(q=>{ total++; if(prog?.answers?.[q.id]) done++; });
  });
  return {total,done};
}
function sectionStats(secId, prog){
  let total=0, done=0;
  (CONTENT[secId]?.indicators||[]).forEach(ind=>{ const s=indStats(ind,prog); total+=s.total; done+=s.done; });
  return {total,done};
}
function secCounts(secId){
  let goals=0, vids=0, qs=0;
  (CONTENT[secId]?.indicators||[]).forEach(ind=> ind.goals.forEach(g=>{ goals++; if(g.videoUrl) vids++; qs+=g.questions.length; }));
  return {inds:(CONTENT[secId]?.indicators||[]).length, goals, vids, qs};
}
function scoreOf(prog){
  let s=0; if(!prog) return 0;
  Object.keys(prog.watched||{}).forEach(()=>s+=10);
  Object.values(prog.answers||{}).forEach(a=>{ s += a.ok?20:5; });
  return s;
}
/* المؤشر "محقق" عندما تجيب الطالبة إجابة صحيحة على سؤال واحد على الأقل من أسئلته */
function indicatorsStatus(prog){
  const linked=[], achieved=new Set();
  SECTIONS.forEach(s=>{
    (CONTENT[s.id]?.indicators||[]).forEach(ind=>{
      const qids=[]; ind.goals.forEach(g=>g.questions.forEach(q=>qids.push(q.id)));
      if(qids.length){ linked.push(ind);
        if(qids.some(id=>prog?.answers?.[id]?.ok)) achieved.add(ind.id);
      }
    });
  });
  return {linked, achieved};
}
async function loadAllProgress(){
  const keys = await sList('progress:');
  const out=[];
  for(const k of keys){ const p=await sGet(k); if(p) out.push({id:k.replace('progress:',''), ...p}); }
  return out;
}

/* ====================================================================
   الصفحة الرئيسية
==================================================================== */
async function renderHome(){
  const m=document.getElementById('mainContent');
  const isAdmin=USER.role==='admin';
  m.innerHTML = `
  ${isAdmin?`<div class="adminBar">👩‍🏫 <b>وضع المسؤولة:</b> ادخلي أي قسم ثم اضغطي على المؤشر لإضافة الأهداف والفيديوهات والأسئلة.</div>`:''}
  <div class="card">
    <h2>📋 معلومات المعلّمة ${isAdmin?`<button class="btn btn-ghost btn-sm" onclick="editTeacher()">✏️ تعديل</button>`:''}</h2>
    <div class="infoRow">
      <div class="infoItem"><div class="k">المعلّمة</div><div class="v">${esc(CONFIG.teacher.name)}</div></div>
      <div class="infoItem"><div class="k">المادة</div><div class="v">${esc(CONFIG.teacher.subject)}</div></div>
      <div class="infoItem"><div class="k">مديرة المدرسة</div><div class="v">${esc(CONFIG.teacher.principal)}</div></div>
      <div class="infoItem"><div class="k">المدرسة</div><div class="v">${esc(CONFIG.teacher.school)}</div></div>
    </div>
  </div>
  ${USER.role==='student'?`<div class="card" id="myProgressCard"><h2>📈 تقدمي</h2><div class="spin">جارٍ الحساب…</div></div>`:''}
  <div class="card"><h2>🏆 لوحة المتصدرات (أفضل 10 طالبات)</h2><div id="lbHost" class="spin">جارٍ التحميل…</div></div>
  ${isAdmin?`<div class="card"><h2>📊 متابعة تحقق المؤشرات لكل طالبة</h2>
    <div class="legend"><span class="lg-done">مؤشرات محققة</span><span class="lg-miss">مؤشرات غير محققة</span></div>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px">يُعد المؤشر محققًا عندما تجيب الطالبة إجابة صحيحة على سؤال واحد على الأقل من أسئلته. اضغطي على شريط أي طالبة للتفاصيل. (تُحتسب المؤشرات التي تحتوي أسئلة فقط)</p>
    <div id="chartHost" class="spin">جارٍ التحميل…</div></div>`:''}
  `;
  if(USER.role==='student') renderMyProgress();
  const all = await loadAllProgress();
  renderLeaderboard(all);
  if(isAdmin) renderChart(all);
}
function renderMyProgress(){
  const host=document.getElementById('myProgressCard'); if(!host) return;
  let html='<h2>📈 تقدمي</h2>', gd=0, gt=0;
  SECTIONS.forEach(s=>{
    const st=sectionStats(s.id, PROGRESS); gd+=st.done; gt+=st.total;
    const pct=st.total?Math.round(st.done/st.total*100):0;
    html+=`<div class="pline"><div class="plabel">${s.ico} ${esc(s.name)}</div><div class="pbar"><div style="width:${pct}%"></div></div><div class="pnum">${st.done}/${st.total}</div></div>`;
  });
  const gpct=gt?Math.round(gd/gt*100):0;
  html=html.replace('</h2>', ` <span class="pill life">الإجمالي ${gpct}%</span></h2>`);
  host.innerHTML=html;
}
function renderLeaderboard(all){
  const host=document.getElementById('lbHost'); if(!host) return;
  const rows=all.map(p=>({name:p.name||('طالبة '+p.id.slice(-4)), score:scoreOf(p)})).filter(r=>r.score>0).sort((a,b)=>b.score-a.score).slice(0,10);
  host.classList.remove('spin');
  if(!rows.length){ host.innerHTML=`<div class="empty">لا يوجد تقدم مسجّل بعد — كوني أول المتصدرات! 🌟</div>`; return; }
  const medals=['🥇','🥈','🥉'];
  host.innerHTML=rows.map((r,i)=>`
    <div class="lbRow ${i<3?'top'+(i+1):''}">
      <div class="lbRank">${i+1}</div>
      <div class="lbName">${esc(r.name)} ${i<3?`<span class="medal">${medals[i]}</span>`:''}</div>
      <div class="lbScore">${r.score} نقطة</div>
    </div>`).join('');
}
function renderChart(all){
  const host=document.getElementById('chartHost'); if(!host) return;
  host.classList.remove('spin');
  const students=all.filter(p=>p.id!=='admin');
  if(!students.length){ host.innerHTML=`<div class="empty">لم تدخل أي طالبة بعد.</div>`; return; }
  const sample=indicatorsStatus(null);
  if(!sample.linked.length){ host.innerHTML=`<div class="empty">لعرض الرسم البياني، أضيفي أسئلة داخل أهداف المؤشرات.</div>`; return; }
  window.__chartData=students;
  host.innerHTML=students.map((p,idx)=>{
    const st=indicatorsStatus(p);
    const total=st.linked.length, done=st.achieved.size;
    const dp=total?(done/total*100):0;
    return `<div class="chartRow">
      <div class="cname"><span>${esc(p.name||p.id)} <small style="color:var(--muted)">(${esc(p.id)})</small></span><span>${done} من ${total} مؤشرًا</span></div>
      <div class="cbar" onclick="toggleObjDetail(${idx})" title="اضغطي للتفاصيل"><div class="done" style="width:${dp}%"></div><div style="flex:1"></div></div>
      <div class="objDetail hidden" id="od${idx}"></div>
    </div>`;
  }).join('');
}
function toggleObjDetail(idx){
  const el=document.getElementById('od'+idx);
  if(!el.classList.contains('hidden')){ el.classList.add('hidden'); return; }
  const p=window.__chartData[idx];
  const st=indicatorsStatus(p);
  el.innerHTML='<ul>'+st.linked.map(o=>`<li class="${st.achieved.has(o.id)?'d':'m'}">${esc(o.text)}</li>`).join('')+'</ul>';
  el.classList.remove('hidden');
}

/* ====================================================================
   التبويبات ← الأقسام ← المؤشرات
==================================================================== */
function renderTab(tabId){
  const t=TABS.find(x=>x.id===tabId);
  const m=document.getElementById('mainContent');
  const secs=SECTIONS.filter(s=>s.tab===tabId);
  m.innerHTML=`<h2 class="disp" style="font-size:22px;color:var(--${t.cls});margin-bottom:18px">${t.ico} ${t.name}</h2>
  <div class="secGrid tab-${t.cls}">
    ${secs.map(s=>{
      const c=secCounts(s.id);
      const st=USER.role==='student'?sectionStats(s.id,PROGRESS):null;
      const pct=st&&st.total?Math.round(st.done/st.total*100):0;
      return `<div class="secCard" onclick="openSection('${s.id}')">
        <div class="ico">${s.ico}</div>
        <h3>${esc(s.name)}</h3>
        <div class="meta"><span>📌 ${c.inds} مؤشر</span><span>🎯 ${c.goals}</span><span>🎬 ${c.vids}</span><span>❓ ${c.qs}</span></div>
        ${st?`<div class="pline" style="margin:0"><div class="pbar"><div style="width:${pct}%"></div></div><div class="pnum">${pct}%</div></div>`:''}
      </div>`;
    }).join('')}
  </div>`;
}

/* صفحة القسم: قائمة المؤشرات */
function openSection(secId){
  currentSec=secId; currentInd=null;
  const s=SECTIONS.find(x=>x.id===secId);
  const t=TABS.find(x=>x.id===s.tab);
  const inds=CONTENT[secId].indicators;
  const isAdmin=USER.role==='admin';
  const m=document.getElementById('mainContent');
  m.innerHTML=`
  <button class="backBtn" onclick="go('${s.tab}')">→ العودة إلى ${t.name}</button>
  <div class="secHead"><span style="font-size:32px">${s.ico}</span><h2>${esc(s.name)}</h2><span class="pill ${t.cls}">${t.name}</span>
    ${isAdmin?`<button class="btn btn-ghost btn-sm" onclick="addIndicator()">＋ إضافة مؤشر</button>`:''}
  </div>
  <p style="font-size:13px;color:var(--muted);margin-bottom:16px">📌 المؤشرات — ${isAdmin?'اضغطي على المؤشر لإضافة الأهداف والفيديوهات والأسئلة':'اضغطي على المؤشر لعرض الأهداف ومشاهدة الفيديوهات وحل الأسئلة'}</p>
  ${inds.length? inds.map((ind,i)=>{
    const gCount=ind.goals.length;
    const vCount=ind.goals.filter(g=>g.videoUrl).length;
    const qCount=ind.goals.reduce((a,g)=>a+g.questions.length,0);
    const st=USER.role==='student'?indStats(ind,PROGRESS):null;
    const pct=st&&st.total?Math.round(st.done/st.total*100):null;
    return `<div class="indRow" onclick="openIndicator('${ind.id}')">
      <div class="num">${i+1}</div>
      <div class="body">
        <div class="txt">${esc(ind.text)}</div>
        <div class="meta"><span>🎯 ${gCount} هدف</span><span>🎬 ${vCount} فيديو</span><span>❓ ${qCount} سؤال</span>
        ${pct!==null?`<span class="miniPct">${pct}%</span>`:''}
        ${isAdmin?`<span class="editTools" onclick="event.stopPropagation()"><button class="iconBtn" onclick="editIndicator('${ind.id}')">✏️</button><button class="iconBtn" onclick="delIndicator('${ind.id}')">🗑️</button></span>`:''}
        </div>
      </div>
      <div class="arrow">←</div>
    </div>`;
  }).join('') : `<div class="empty">لا توجد مؤشرات بعد.</div>`}`;
  window.scrollTo({top:0});
}

/* صفحة المؤشر: الأهداف وداخل كل هدف فيديو وأسئلة */
function openIndicator(indId){
  currentInd=indId;
  const s=SECTIONS.find(x=>x.id===currentSec);
  const ind=CONTENT[currentSec].indicators.find(x=>x.id===indId);
  const isAdmin=USER.role==='admin';
  const m=document.getElementById('mainContent');

  const goalsHtml = ind.goals.length ? ind.goals.map((g,gi)=>{
    const watched=PROGRESS?.watched?.[g.id];
    return `<div class="goalCard">
      <div class="gTitle"><span class="gIco">🎯</span><span class="txt">الهدف ${gi+1}: ${esc(g.text)}</span>
        ${isAdmin?`<span class="editTools"><button class="iconBtn" onclick="editGoal('${g.id}')">✏️</button><button class="iconBtn" onclick="delGoal('${g.id}')">🗑️</button></span>`:''}
      </div>
      ${g.videoUrl
        ? `${g.videoTitle?`<div style="font-size:13.5px;font-weight:600;margin-bottom:8px">🎬 ${esc(g.videoTitle)}</div>`:''}
           <div class="vidWrap">${videoEmbed(g.videoUrl)}</div>
           ${USER.role==='student'?(watched?`<span class="watchedBadge">✅ تمت المشاهدة</span>`:`<button class="btn btn-primary btn-sm" style="width:auto" onclick="markWatched('${g.id}')">أنهيتُ مشاهدة الفيديو ✅</button>`):''}`
        : `<div class="noVid">${isAdmin?'لا يوجد فيديو لهذا الهدف — أضيفيه من زر ✏️ أعلاه':'لا يوجد فيديو لهذا الهدف بعد'}</div>`}
      <div class="qZone">
        <div class="qzHead"><span>❓ أسئلة الهدف</span>
          ${isAdmin?`<button class="btn btn-ghost btn-sm" onclick="addQuestion('${g.id}')">＋ إضافة سؤال</button>`:''}
        </div>
        ${g.questions.length? g.questions.map((q,qi)=>{
          const ans=PROGRESS?.answers?.[q.id];
          return `<div class="qCard">
            <div class="qt"><span>س${qi+1}: ${esc(q.text)}</span>${isAdmin?`<span class="editTools"><button class="iconBtn" onclick="delQuestion('${g.id}','${q.id}')">🗑️</button></span>`:''}</div>
            ${q.options.map((op,oi)=>{
              let cls='opt';
              if(ans){ if(oi===ans.sel) cls+=ans.ok?' sel-ok':' sel-bad'; if(!ans.ok&&oi===q.correct) cls+=' reveal'; }
              else if(isAdmin&&oi===q.correct) cls+=' reveal';
              const clickable=USER.role==='student'&&!ans;
              return `<button class="${cls}" ${clickable?`onclick="answerQ('${g.id}','${q.id}',${oi})"`:'style="cursor:default"'}>${esc(op)}</button>`;
            }).join('')}
            ${ans?`<div class="qFeed ${ans.ok?'ok':'bad'}">${ans.ok?'🎉 إجابة صحيحة! أحسنتِ':'الإجابة الصحيحة موضّحة بالأخضر — استمري بالتعلم 💪'}</div>`:''}
          </div>`;
        }).join('') : `<div class="empty" style="padding:14px">لا توجد أسئلة لهذا الهدف بعد.</div>`}
      </div>
    </div>`;
  }).join('') : `<div class="empty">لا توجد أهداف لهذا المؤشر بعد${isAdmin?' — أضيفي أول هدف من الزر أعلاه':'.'}</div>`;

  m.innerHTML=`
  <button class="backBtn" onclick="openSection('${currentSec}')">→ العودة إلى ${esc(s.name)}</button>
  <div class="indBanner"><small>📌 المؤشر</small>${esc(ind.text)}</div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px">
    <h2 class="disp" style="font-size:19px;color:var(--teal)">🎯 أهداف المؤشر</h2>
    ${isAdmin?`<button class="btn btn-primary btn-sm" style="width:auto" onclick="addGoal()">＋ إضافة هدف</button>`:''}
  </div>
  ${goalsHtml}`;
  window.scrollTo({top:0});
}

function videoEmbed(url){
  const yt=url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if(yt) return `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen allow="accelerometer; autoplay; encrypted-media; picture-in-picture"></iframe>`;
  const dr=url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if(dr) return `<iframe src="https://drive.google.com/file/d/${dr[1]}/preview" allowfullscreen></iframe>`;
  return `<video src="${esc(url)}" controls></video>`;
}

/* ---- تفاعلات الطالبة ---- */
async function markWatched(gid){
  PROGRESS.watched[gid]=true;
  await sSet('progress:'+USER.id, PROGRESS);
  toast('تم حفظ تقدمك تلقائيًا ✅');
  openIndicator(currentInd);
}
async function answerQ(gid,qid,sel){
  const g=CONTENT[currentSec].indicators.find(x=>x.id===currentInd).goals.find(x=>x.id===gid);
  const q=g.questions.find(x=>x.id===qid);
  PROGRESS.answers[qid]={sel, ok: sel===q.correct};
  await sSet('progress:'+USER.id, PROGRESS);
  openIndicator(currentInd);
}

/* ====================================================================
   نوافذ التحرير
==================================================================== */
function showModal(title, bodyHtml, onSave){
  const host=document.getElementById('modalHost');
  host.innerHTML=`<div class="modalBack" onclick="if(event.target===this)closeModal()">
    <div class="modal"><h3>${title}</h3>${bodyHtml}
      <div class="modalBtns">
        <button class="btn btn-primary" style="flex:1" id="modalSaveBtn">حفظ</button>
        <button class="btn btn-ghost" onclick="closeModal()">إلغاء</button>
      </div>
    </div></div>`;
  document.getElementById('modalSaveBtn').onclick=onSave;
}
function closeModal(){ document.getElementById('modalHost').innerHTML=''; }
async function saveContent(){ await sSet('app:content', CONTENT); }
async function saveConfig(){ await sSet('app:config', CONFIG); }

/* المؤشرات */
function addIndicator(){
  showModal('إضافة مؤشر جديد', `<label>نص المؤشر</label><textarea id="f_ind"></textarea>`, async ()=>{
    const t=document.getElementById('f_ind').value.trim(); if(!t) return;
    CONTENT[currentSec].indicators.push({id:uid(), text:t, goals:[]});
    await saveContent(); closeModal(); openSection(currentSec); toast('تمت إضافة المؤشر');
  });
}
function editIndicator(indId){
  const ind=CONTENT[currentSec].indicators.find(x=>x.id===indId);
  showModal('تعديل المؤشر', `<label>نص المؤشر</label><textarea id="f_ind">${esc(ind.text)}</textarea>`, async ()=>{
    ind.text=document.getElementById('f_ind').value.trim()||ind.text;
    await saveContent(); closeModal(); openSection(currentSec); toast('تم التعديل');
  });
}
async function delIndicator(indId){
  if(!confirm('حذف هذا المؤشر وكل أهدافه وفيديوهاته وأسئلته؟')) return;
  CONTENT[currentSec].indicators=CONTENT[currentSec].indicators.filter(x=>x.id!==indId);
  await saveContent(); openSection(currentSec); toast('تم الحذف');
}

/* الأهداف (هدف + فيديو في نافذة واحدة) */
function goalModalBody(g){
  return `
  <p class="hint">أضيفي نص الهدف، ومعه رابط الفيديو الخاص به — وبعد الحفظ ستظهر خانة إضافة الأسئلة تحت الفيديو مباشرة.</p>
  <label>نص الهدف *</label><textarea id="f_gt">${g?esc(g.text):''}</textarea>
  <label>عنوان الفيديو (اختياري)</label><input id="f_vt" value="${g?esc(g.videoTitle||''):''}" placeholder="مثال: شرح مفهوم الخلية">
  <label>رابط الفيديو (يوتيوب أو Google Drive أو رابط مباشر)</label><input id="f_vu" dir="ltr" value="${g?esc(g.videoUrl||''):''}" placeholder="https://youtu.be/...">
  <p class="hint">💡 ارفعي الفيديو على يوتيوب (غير مدرج) أو Google Drive ثم الصقي الرابط هنا.</p>`;
}
function addGoal(){
  showModal('إضافة هدف جديد', goalModalBody(null), async ()=>{
    const t=document.getElementById('f_gt').value.trim(); if(!t){ toast('اكتبي نص الهدف'); return; }
    const ind=CONTENT[currentSec].indicators.find(x=>x.id===currentInd);
    ind.goals.push({id:uid(), text:t, videoTitle:document.getElementById('f_vt').value.trim(), videoUrl:document.getElementById('f_vu').value.trim(), questions:[]});
    await saveContent(); closeModal(); openIndicator(currentInd); toast('تمت إضافة الهدف ✅ يمكنك الآن إضافة الأسئلة تحته');
  });
}
function editGoal(gid){
  const ind=CONTENT[currentSec].indicators.find(x=>x.id===currentInd);
  const g=ind.goals.find(x=>x.id===gid);
  showModal('تعديل الهدف والفيديو', goalModalBody(g), async ()=>{
    g.text=document.getElementById('f_gt').value.trim()||g.text;
    g.videoTitle=document.getElementById('f_vt').value.trim();
    g.videoUrl=document.getElementById('f_vu').value.trim();
    await saveContent(); closeModal(); openIndicator(currentInd); toast('تم الحفظ');
  });
}
async function delGoal(gid){
  if(!confirm('حذف هذا الهدف وفيديوه وأسئلته؟')) return;
  const ind=CONTENT[currentSec].indicators.find(x=>x.id===currentInd);
  ind.goals=ind.goals.filter(x=>x.id!==gid);
  await saveContent(); openIndicator(currentInd); toast('تم الحذف');
}

/* الأسئلة */
function addQuestion(gid){
  showModal('إضافة سؤال', `
    <label>نص السؤال</label><textarea id="f_q"></textarea>
    <label>الخيار 1</label><input id="f_o0"><label>الخيار 2</label><input id="f_o1">
    <label>الخيار 3 (اختياري)</label><input id="f_o2"><label>الخيار 4 (اختياري)</label><input id="f_o3">
    <label>الإجابة الصحيحة</label>
    <select id="f_c"><option value="0">الخيار 1</option><option value="1">الخيار 2</option><option value="2">الخيار 3</option><option value="3">الخيار 4</option></select>`,
  async ()=>{
    const text=document.getElementById('f_q').value.trim();
    const opts=[0,1,2,3].map(i=>document.getElementById('f_o'+i).value.trim()).filter(Boolean);
    if(!text||opts.length<2){ toast('أكملي السؤال وخيارين على الأقل'); return; }
    const ind=CONTENT[currentSec].indicators.find(x=>x.id===currentInd);
    const g=ind.goals.find(x=>x.id===gid);
    g.questions.push({id:uid(), text, options:opts, correct:Math.min(parseInt(document.getElementById('f_c').value), opts.length-1)});
    await saveContent(); closeModal(); openIndicator(currentInd); toast('تمت إضافة السؤال');
  });
}
async function delQuestion(gid,qid){
  if(!confirm('حذف هذا السؤال؟')) return;
  const ind=CONTENT[currentSec].indicators.find(x=>x.id===currentInd);
  const g=ind.goals.find(x=>x.id===gid);
  g.questions=g.questions.filter(x=>x.id!==qid);
  await saveContent(); openIndicator(currentInd); toast('تم الحذف');
}

/* معلومات المعلمة */
function editTeacher(){
  const t=CONFIG.teacher;
  showModal('تعديل معلوماتي', `
    <label>اسم المعلّمة</label><input id="f_n" value="${esc(t.name)}">
    <label>المادة</label><input id="f_s" value="${esc(t.subject)}">
    <label>اسم المديرة</label><input id="f_p" value="${esc(t.principal)}">
    <label>اسم المدرسة</label><input id="f_sc" value="${esc(t.school)}">`,
  async ()=>{
    t.name=document.getElementById('f_n').value.trim()||t.name;
    t.subject=document.getElementById('f_s').value.trim()||t.subject;
    t.principal=document.getElementById('f_p').value.trim()||t.principal;
    t.school=document.getElementById('f_sc').value.trim()||t.school;
    await saveConfig(); closeModal(); renderHome(); toast('تم حفظ معلوماتك');
  });
}

/* ====================================================================
   تبويب الإدارة
==================================================================== */
async function renderAdmin(){
  const m=document.getElementById('mainContent');
  m.innerHTML=`
  <div class="card">
    <h2>🔓 الدخول الحر (بدون رقم هوية مسجّل)</h2>
    <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
      <label class="switch"><input type="checkbox" ${CONFIG.openAccess?'checked':''} onchange="toggleOpenAccess(this.checked)"><span class="slider"></span></label>
      <span style="font-size:14px">${CONFIG.openAccess?'مفعّل — يمكن لأي شخص الدخول بأي رقم':'مغلق — الدخول للطالبات المسجّلات فقط'}</span>
    </div>
    <p style="font-size:12.5px;color:var(--muted);margin-top:10px">افتحي هذه الخاصية أو أغلقيها متى شئتِ.</p>
  </div>
  <div class="card">
    <h2>👧 الطالبات المسجّلات</h2>
    <div class="formRow">
      <input id="newStId" inputmode="numeric" placeholder="رقم الهوية">
      <input id="newStName" placeholder="اسم الطالبة">
      <button class="btn btn-primary" style="width:auto" onclick="addStudent()">＋ إضافة</button>
    </div>
    <p style="font-size:12.5px;color:var(--muted);margin-bottom:12px">💡 أضيفي رقم هويتك أنتِ أيضًا لتتمكني من الدخول كطالبة ومعاينة تجربتهن.</p>
    <div id="stTableHost"></div>
  </div>
  <div class="card">
    <h2>🔑 كلمة مرور المسؤولة</h2>
    <div class="formRow">
      <input id="newPass" type="password" placeholder="كلمة المرور الجديدة">
      <button class="btn btn-gold" style="width:auto" onclick="changePass()">تغيير</button>
    </div>
  </div>
  <div class="card">
    <h2>🧹 أدوات</h2>
    <button class="btn btn-danger btn-sm" onclick="resetProgressAll()">تصفير تقدم جميع الطالبات</button>
  </div>`;
  renderStudentTable();
}
function renderStudentTable(){
  const host=document.getElementById('stTableHost');
  const ids=Object.keys(STUDENTS);
  if(!ids.length){ host.innerHTML=`<div class="empty">لا توجد طالبات مسجّلات بعد.</div>`; return; }
  host.innerHTML=`<table class="stTable"><tr><th>#</th><th>رقم الهوية</th><th>الاسم</th><th></th></tr>
    ${ids.map((id,i)=>`<tr><td>${i+1}</td><td dir="ltr" style="text-align:right">${esc(id)}</td><td>${esc(STUDENTS[id].name)}</td>
    <td><button class="iconBtn" onclick="delStudent('${id}')">🗑️</button></td></tr>`).join('')}</table>`;
}
async function addStudent(){
  const id=document.getElementById('newStId').value.trim();
  const name=document.getElementById('newStName').value.trim();
  if(!id||!name){ toast('اكتبي رقم الهوية والاسم'); return; }
  STUDENTS[id]={name};
  await sSet('app:students', STUDENTS);
  document.getElementById('newStId').value=''; document.getElementById('newStName').value='';
  renderStudentTable(); toast('تمت إضافة الطالبة ✅');
}
async function delStudent(id){
  if(!confirm('حذف هذه الطالبة؟ (سيبقى تقدمها محفوظًا)')) return;
  delete STUDENTS[id];
  await sSet('app:students', STUDENTS);
  renderStudentTable(); toast('تم الحذف');
}
async function toggleOpenAccess(v){
  CONFIG.openAccess=v; await saveConfig(); renderAdmin();
  toast(v?'تم تفعيل الدخول الحر 🔓':'تم إغلاق الدخول الحر 🔒');
}
async function changePass(){
  const p=document.getElementById('newPass').value.trim();
  if(p.length<4){ toast('كلمة المرور قصيرة (4 أحرف على الأقل)'); return; }
  CONFIG.adminPass=p; await saveConfig();
  document.getElementById('newPass').value='';
  toast('تم تغيير كلمة المرور ✅');
}
async function resetProgressAll(){
  if(!confirm('تحذير: سيتم حذف تقدم جميع الطالبات نهائيًا. متابعة؟')) return;
  const keys=await sList('progress:');
  for(const k of keys) await sDel(k);
  toast('تم تصفير التقدم');
}

document.getElementById('idInput').addEventListener('keydown', e=>{ if(e.key==='Enter') studentLogin(); });
document.getElementById('guestNameInput').addEventListener('keydown', e=>{ if(e.key==='Enter') studentLogin(); });
document.getElementById('adminPassInput').addEventListener('keydown', e=>{ if(e.key==='Enter') adminLogin(); });
