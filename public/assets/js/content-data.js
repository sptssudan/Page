/* SPTS content data (events, news, team, ...). Split from content.js
   so light pages (privacy, 404) skip it; app.js lazy-loads this file
   on first search open there. Loaded after content.js, before app.js. */
window.SPTS_DATA = {
team: [
{ nameAr:"أحمد محمد الأمين", nameEn:"Ahmed Mohamed Elamin", roleAr:"الرئيس", roleEn:"President",
uniAr:"جامعة الخرطوم — السنة الخامسة", uniEn:"University of Khartoum — Fifth year", color:"teal", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"يقود عمل التجمع العام ويرأس اجتماعات المكتب التنفيذي، ويمثّل التجمع أمام الطلاب والجهات التعليمية والطلابية، ويتابع تنفيذ خطط المكاتب وقراراتها.",
bioEn:"Leads the gathering's overall work, chairs executive office meetings, represents SPTS to students and educational and student institutions, and follows up office plans and decisions." },
{ nameAr:"سارة عبد الرحمن خليل", nameEn:"Sara Abdelrahman Khalil", roleAr:"نائبة الرئيس", roleEn:"Vice President",
uniAr:"جامعة الجزيرة — السنة الرابعة", uniEn:"University of Gezira — Fourth year", color:"blue", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"تنسّق بين المكاتب وتتابع تنفيذ القرارات ومواعيدها، وتنوب عن الرئيس في إدارة الاجتماعات وتمثيل التجمع عند غيابه.",
bioEn:"Coordinates between offices, follows up decisions, and deputises for the president in meetings." },
{ nameAr:"خالد عمر حسن", nameEn:"Khalid Omar Hassan", roleAr:"الأمين العام", roleEn:"Secretary General",
uniAr:"جامعة النيلين — السنة الرابعة", uniEn:"Al Neelain University — Fourth year", color:"gold", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"مسؤول عن اللوائح والمحاضر والمراسلات الرسمية، ويحفظ سجلات التجمع وقراراته ووثائقه المعتمدة ويرتّب أرشيفها.",
bioEn:"Responsible for bylaws, minutes, official correspondence, and the gathering's records." },
{ nameAr:"مريم الطيب عبد الله", nameEn:"Mariam Eltayeb Abdalla", roleAr:"مسؤولة العضوية", roleEn:"Head of Membership",
uniAr:"جامعة أم درمان الإسلامية — السنة الثالثة", uniEn:"Omdurman Islamic University — Third year", color:"coral", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"تشرف على طلبات العضوية ومراجعتها مع سفراء الجامعات، وتصدر أرقام العضوية الثابتة للأعضاء المعتمدين وتتابع استفساراتهم.",
bioEn:"Oversees membership applications and their review with university ambassadors, issues permanent member numbers to approved members, and follows up their enquiries." },
{ nameAr:"يوسف إبراهيم آدم", nameEn:"Yusuf Ibrahim Adam", roleAr:"مسؤول البرامج والتدريب", roleEn:"Head of Programmes & Training",
uniAr:"جامعة البحر الأحمر — السنة الرابعة", uniEn:"Red Sea University — Fourth year", color:"teal", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"يخطط للورش والملتقيات وبرامج تطوير المهارات السريرية والبحثية للطلاب، ويتابع تنفيذها وتقييمها مع فرق الجامعات.",
bioEn:"Plans workshops, professional activities, and clinical and research skills programmes." },
{ nameAr:"نور الهدى سامي", nameEn:"Nour Elhuda Sami", roleAr:"مسؤولة المكتب الإعلامي", roleEn:"Head of Media Office",
uniAr:"جامعة السودان للعلوم والتكنولوجيا — السنة الثالثة", uniEn:"Sudan University of Science and Technology — Third year", color:"blue", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"تدير أخبار التجمع وتغطية فعالياته ومحتواه التعليمي وهويته البصرية، وتشرف على التواصل العام مع الطلاب.",
bioEn:"Manages news, events coverage, content, visual identity, and public communication." },
{ nameAr:"عبد الله حسن موسى", nameEn:"Abdalla Hassan Musa", roleAr:"مسؤول الشراكات", roleEn:"Head of Partnerships",
uniAr:"جامعة شندي — السنة الخامسة", uniEn:"University of Shendi — Fifth year", color:"gold", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"يبني علاقات التجمع مع المجموعات الطلابية والجهات التعليمية والمهنية داخل السودان وخارجه، ويتابع رسائل الشراكات وفرص التعاون المناسبة للطلاب.",
bioEn:"Builds relationships with student groups and educational and professional institutions in Sudan and abroad." },
{ nameAr:"فاطمة الزهراء علي", nameEn:"Fatima Alzahra Ali", roleAr:"مسؤولة المالية", roleEn:"Head of Finance",
uniAr:"جامعة كسلا — السنة الرابعة", uniEn:"University of Kassala — Fourth year", color:"coral", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"تتابع ميزانية التجمع ومصروفات الأنشطة ومساهمات الفعاليات إن وجدت، وتعدّ تقارير شفافية مالية واضحة للأعضاء.",
bioEn:"Tracks the gathering's budget, activity spending, and financial transparency reports." },
{ nameAr:"محمد الطاهر إدريس", nameEn:"Mohamed Eltahir Idris", roleAr:"منسّق سفراء الجامعات", roleEn:"University Ambassadors Coordinator",
uniAr:"جامعة كردفان — السنة الرابعة", uniEn:"University of Kordofan — Fourth year", color:"teal", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"ينسّق عمل سفراء الجامعات ويربطهم بالمكتب التنفيذي، ويتابع احتياجات الطلاب وأنشطة كل جامعة وطلبات عضويتها.",
bioEn:"Coordinates university ambassadors, links them to the executive office, and follows student needs in each university." },
{ nameAr:"ريم خالد النور", nameEn:"Reem Khalid Elnour", roleAr:"مسؤولة البحث العلمي", roleEn:"Head of Research",
uniAr:"جامعة الخرطوم — السنة الرابعة", uniEn:"University of Khartoum — Fourth year", color:"blue", termAr:"دورة 2026–2027", termEn:"2026–2027 term",
bioAr:"تشجع البحث الطلابي وتنظم لقاءات قراءة الأبحاث وورش مهارات البحث ومسابقات الملصقات العلمية للطلاب.",
bioEn:"Promotes student research, journal clubs, and scientific poster competitions." },
],
universities: [
{ nameAr:"جامعة الخرطوم", nameEn:"University of Khartoum", regionAr:"الخرطوم", regionEn:"Khartoum", ambassadorAr:"ريم خالد النور — السنة الرابعة", ambassadorEn:"Reem Khalid Elnour — Fourth year", noteAr:"فريق سفير نشط ينسّق الورش الحضورية وملتقى المهارات السريرية، ويراجع طلبات عضوية طلاب الجامعة ويربطهم بأنشطة التجمع.", noteEn:"An active ambassador team coordinating in-person workshops and the clinical skills forum, reviewing this university's membership applications and linking students to SPTS activities.", roleAr:"السفيرة: نقطة تواصل طلاب الجامعة لمراجعة العضوية ونقل احتياجاتهم وتنظيم النشاط المحلي.", roleEn:"Ambassador: the contact point for this university's students — membership review, carrying their needs, and local activities.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة النيلين", nameEn:"Al Neelain University", regionAr:"الخرطوم", regionEn:"Khartoum", ambassadorAr:"خالد عمر حسن — السنة الرابعة", ambassadorEn:"Khalid Omar Hassan — Fourth year", noteAr:"فريق سفير نشط يتابع طلبات العضوية ويعرّف الطلاب باللوائح وحقوق العضو، وينقل أسئلتهم التنظيمية إلى الأمانة العامة.", noteEn:"An active ambassador team following up membership applications, introducing students to the bylaws and member rights, and carrying organisational questions to the Secretary General.", roleAr:"السفير: يراجع طلبات طلاب الجامعة ويشرح خطوات العضوية والانتخابات بلغة واضحة.", roleEn:"Ambassador: reviews this university's applications and explains membership and election steps clearly.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة أم درمان الإسلامية", nameEn:"Omdurman Islamic University", regionAr:"الخرطوم", regionEn:"Khartoum", ambassadorAr:"مريم الطيب عبد الله — السنة الثالثة", ambassadorEn:"Mariam Eltayeb Abdalla — Third year", noteAr:"فريق سفير نشط يراجع طلبات العضوية ويدعم الطالبات الجدد في فهم الدراسة والتدريب، ويربطهن بزميلات من سنوات أكبر.", noteEn:"An active ambassador team reviewing membership applications and supporting new female students with study and placement questions, connecting them with senior peers.", roleAr:"السفيرة: تراجع الطلبات وتستقبل استفسارات الطالبات وتنظم لقاءات تعريفية داخل الجامعة.", roleEn:"Ambassador: reviews applications, answers female students' questions, and runs introductory meetups.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة السودان للعلوم والتكنولوجيا", nameEn:"Sudan University of Science and Technology", regionAr:"الخرطوم", regionEn:"Khartoum", ambassadorAr:"نور الهدى سامي — السنة الثالثة", ambassadorEn:"Nour Elhuda Sami — Third year", noteAr:"فريق سفير نشط يغطي أنشطة التجمع وينتج محتوى إعلامياً طلابياً، ويراجع طلبات عضوية طلاب الجامعة وينقل صوتهم للمكتب الإعلامي.", noteEn:"An active ambassador team covering SPTS activities and producing student media content, reviewing this university's applications and carrying its voice to the Media Office.", roleAr:"السفيرة: تنسّق التغطية والمحتوى، وتراجع طلبات العضوية وتستقبل مقترحات الطلاب.", roleEn:"Ambassador: coordinates coverage and content, reviews applications, and receives student suggestions.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة الجزيرة", nameEn:"University of Gezira", regionAr:"الجزيرة", regionEn:"Gezira", ambassadorAr:"سارة عبد الرحمن خليل — السنة الرابعة", ambassadorEn:"Sara Abdelrahman Khalil — Fourth year", noteAr:"فريق سفير نشط ينظم أنشطة صحة المجتمع في مدني والقرى المجاورة، ويراجع طلبات العضوية ويربط طلاب الجزيرة بفرق الولايات الأخرى.", noteEn:"An active ambassador team running community-health activities in Wad Madani and nearby villages, reviewing applications and linking Gezira students with other states.", roleAr:"السفيرة: تقود النشاط المحلي وتراجع الطلبات وتنقل احتياجات طلاب المنطقة.", roleEn:"Ambassador: leads local activities, reviews applications, and carries regional student needs.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة البحر الأحمر", nameEn:"Red Sea University", regionAr:"البحر الأحمر", regionEn:"Red Sea", ambassadorAr:"يوسف إبراهيم آدم — السنة الرابعة", ambassadorEn:"Yusuf Ibrahim Adam — Fourth year", noteAr:"فريق سفير نشط ينظم ورش المهارات السريرية في بورتسودان، ويراجع طلبات العضوية ويدعم الطلاب البعيدين عن فعاليات العاصمة بورش محلية وافتراضية.", noteEn:"An active ambassador team running clinical-skills workshops in Port Sudan, reviewing applications and supporting students far from capital events with local and virtual sessions.", roleAr:"السفير: ينظم الورش المحلية ويراجع الطلبات وينسّق مع مكتب البرامج والتدريب.", roleEn:"Ambassador: organises local workshops, reviews applications, and coordinates with Programmes & Training.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة شندي", nameEn:"University of Shendi", regionAr:"نهر النيل", regionEn:"River Nile", ambassadorAr:"عبد الله حسن موسى — السنة الخامسة", ambassadorEn:"Abdalla Hassan Musa — Fifth year", noteAr:"فريق سفير نشط يتابع طلبات العضوية ويبني تواصلاً محلياً مع المجموعات الطلابية والجهات التعليمية، بوصف صادق لطبيعة التجمع الطلابية.", noteEn:"An active ambassador team following up membership applications and building local contact with student groups and educational institutions, describing SPTS honestly as a student gathering.", roleAr:"السفير: يراجع الطلبات ويمثّل التجمع محلياً وينقل فرص التعاون لمكتب الشراكات.", roleEn:"Ambassador: reviews applications, represents SPTS locally, and passes cooperation leads to Partnerships.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة دنقلا", nameEn:"University of Dongola", regionAr:"الشمالية", regionEn:"Northern", ambassadorAr:"هبة محمد عثمان — السنة الثالثة", ambassadorEn:"Hiba Mohamed Osman — Third year", noteAr:"فريق سفير نشط يعقد لقاءات افتراضية ودعماً أكاديمياً لطلاب الشمال، ويراجع طلبات العضوية حتى لا تبعد المسافة أي طالب عن التجمع.", noteEn:"An active ambassador team holding virtual meetups and academic support for northern students, reviewing applications so distance never excludes a student from SPTS.", roleAr:"السفيرة: تنظم اللقاءات الافتراضية وتراجع الطلبات وتجمع احتياجات طلاب الشمال.", roleEn:"Ambassador: runs virtual meetups, reviews applications, and gathers northern students' needs.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة كسلا", nameEn:"University of Kassala", regionAr:"كسلا", regionEn:"Kassala", ambassadorAr:"فاطمة الزهراء علي — السنة الرابعة", ambassadorEn:"Fatima Alzahra Ali — Fourth year", noteAr:"فريق سفير نشط ينظم أنشطة التوعية وصحة المجتمع في كسلا، ويراجع طلبات العضوية ويشرك الطلاب في حملات بلغة بسيطة قريبة من الأهالي.", noteEn:"An active ambassador team running awareness and community-health activities in Kassala, reviewing applications and involving students in campaigns in plain, local language.", roleAr:"السفيرة: تقود الحملات المحلية وتراجع الطلبات وتنسّق متطوعي الجامعة.", roleEn:"Ambassador: leads local campaigns, reviews applications, and coordinates university volunteers.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة القضارف", nameEn:"University of Gedaref", regionAr:"القضارف", regionEn:"Gedaref", ambassadorAr:"عمر فاروق إبراهيم — السنة الرابعة", ambassadorEn:"Omar Farouk Ibrahim — Fourth year", noteAr:"فريق سفير نشط ينسّق الحملات المجتمعية وورش الطلاب في القضارف، ويراجع طلبات العضوية ويربط الطلاب بفرص التدريب والبحث.", noteEn:"An active ambassador team coordinating community campaigns and student workshops in Gedaref, reviewing applications and linking students to training and research opportunities.", roleAr:"السفير: ينسّق الحملات والورش ويراجع الطلبات وينقل احتياجات الطلاب.", roleEn:"Ambassador: coordinates campaigns and workshops, reviews applications, and carries student needs.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة كردفان", nameEn:"University of Kordofan", regionAr:"كردفان", regionEn:"Kordofan", ambassadorAr:"محمد الطاهر إدريس — السنة الرابعة", ambassadorEn:"Mohamed Eltahir Idris — Fourth year", noteAr:"فريق سفير نشط ينسّق سفراء كردفان وبرامج القيادة الطلابية، ويراجع طلبات العضوية ويدعم فرق الجامعات المجاورة بخبرته التنظيمية.", noteEn:"An active ambassador team coordinating Kordofan ambassadors and student-leadership programmes, reviewing applications and supporting neighbouring university teams.", roleAr:"السفير: ينسّق فرق المنطقة ويراجع الطلبات ويربطها بالمكتب التنفيذي.", roleEn:"Ambassador: coordinates regional teams, reviews applications, and links them to the executive office.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"جامعة نيالا", nameEn:"University of Nyala", regionAr:"دارفور", regionEn:"Darfur", ambassadorAr:"آمنة إسحاق محمد — السنة الثالثة", ambassadorEn:"Amna Ishaq Mohamed — Third year", noteAr:"فريق سفير نشط يعقد لقاءات افتراضية ودعماً أكاديمياً لطلاب دارفور، ويراجع طلبات العضوية ويوصل صوت طلاب المنطقة إلى مكاتب التجمع.", noteEn:"An active ambassador team holding virtual meetups and academic support for Darfur students, reviewing applications and carrying the region's student voice to SPTS offices.", roleAr:"السفيرة: تنظم اللقاءات وتراجع الطلبات وتتابع احتياجات طلاب دارفور.", roleEn:"Ambassador: runs meetups, reviews applications, and follows Darfur students' needs.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
{ nameAr:"طلاب السودان في الخارج", nameEn:"Sudanese Students Abroad", regionAr:"الخارج", regionEn:"Abroad", ambassadorAr:"فريق التواصل الخارجي", ambassadorEn:"International liaison team", noteAr:"فريق تواصل نشط يربط الطلاب السودانيين في الخارج بأنشطة التجمع الافتراضية ولقاءاته الشهرية، وينقل خبرتهم في الدراسة والمعادلة إلى زملائهم في الداخل.", noteEn:"An active liaison team connecting Sudanese students abroad with virtual SPTS activities and monthly meetups, sharing study and equivalency experience with colleagues at home.", roleAr:"فريق التواصل: يستقبل الطلاب في الخارج ويراجع طلباتهم وينظم لقاءاتهم الشهرية.", roleEn:"Liaison team: welcomes students abroad, reviews their applications, and runs their monthly meetups.", statusAr:"فريق سفير نشط", statusEn:"Active ambassador team" },
],
universityNames: [{ar:"جامعة الخرطوم",en:"University of Khartoum"},{ar:"جامعة الجزيرة",en:"University of Gezira"},{ar:"جامعة النيلين",en:"Al Neelain University"},{ar:"جامعة أم درمان الإسلامية",en:"Omdurman Islamic University"},{ar:"جامعة السودان للعلوم والتكنولوجيا",en:"Sudan University of Science and Technology"},{ar:"جامعة البحر الأحمر",en:"Red Sea University"},{ar:"جامعة شندي",en:"University of Shendi"},{ar:"جامعة كسلا",en:"University of Kassala"},{ar:"جامعة كردفان",en:"University of Kordofan"},{ar:"جامعة نيالا",en:"University of Nyala"},{ar:"جامعة القضارف",en:"University of Gedaref"},{ar:"جامعة دنقلا",en:"University of Dongola"},{ar:"كلية أخرى في السودان",en:"Another college in Sudan"},{ar:"طالب سوداني في الخارج",en:"Sudanese student abroad"}],
events: [
{ id:"clinical-skills", start:"2027-01-16T09:00", end:"2027-01-16T15:00", deadline:"2027-01-12", priceAr:"مجاناً للأعضاء", priceEn:"Free for members", agenda:[{time:"09:00",ar:"الاستقبال وتقسيم المجموعات",en:"Welcome and group allocation"},{time:"09:30",ar:"التقييم العضلي الهيكلي: عرض وتطبيق",en:"Musculoskeletal assessment: demonstration and practice"},{time:"11:30",ar:"اختيار التمارين وتدرّجها بدراسات حالة",en:"Exercise selection and progression with cases"},{time:"13:30",ar:"التوثيق وقياس النتائج + أسئلة",en:"Documentation, outcome measures and Q&A"}], cat:"clinical", formatAr:"حضوري", formatEn:"In person",
whenAr:"السبت 16 يناير 2027 · 9:00 صباحاً – 3:00 بعد الظهر", whenEn:"Saturday 16 January 2027 · 09:00–15:00", audienceAr:"طلاب السنوات السريرية", audienceEn:"Clinical-year students",
locationAr:"الخرطوم — مركز التأهيل الجامعي", locationEn:"Khartoum — University Rehabilitation Centre", hostAr:"مكتب البرامج والتدريب", hostEn:"Programmes & Training Office", seats:40, taken:32, learnAr:["تقييم سريري منهجي خطوة بخطوة","اختيار التمارين العلاجية وتدرّجها","توثيق الجلسات وقياس النتائج"], learnEn:["Systematic clinical assessment, step by step","Selecting and progressing therapeutic exercise","Session documentation and outcome measures"], status:"open", img:"lab-abaya-2026",
titleAr:"ملتقى المهارات السريرية في العلاج الطبيعي", titleEn:"Clinical Skills Forum in Physical Therapy",
bodyAr:"يوم تدريبي عملي ينظمه مكتب البرامج والتدريب في التقييم العضلي الهيكلي واختيار التمارين العلاجية وتدرّجها وتوثيق الجلسات، مع تطبيق في مجموعات صغيرة ودراسات حالة.",
bodyEn:"A practical training day run by the Programmes & Training Office on musculoskeletal assessment, selecting and progressing therapeutic exercise, and session documentation, with small-group practice and case studies." },
{ id:"research-start", start:"2027-01-23T18:00", end:"2027-01-23T20:00", deadline:"2027-01-21", priceAr:"مجاناً للأعضاء", priceEn:"Free for members", agenda:[{time:"18:00",ar:"من الفكرة إلى سؤال بحث",en:"From idea to research question"},{time:"18:40",ar:"مراجعة الأدبيات بأدوات مجانية",en:"Literature review with free tools"},{time:"19:20",ar:"المنهجية وحجم العينة",en:"Methodology and sample size"},{time:"19:45",ar:"أسئلة وخطوتك التالية",en:"Q&A and your next step"}], cat:"research", formatAr:"افتراضي", formatEn:"Virtual",
whenAr:"السبت 23 يناير 2027 · 6:00 – 8:00 مساءً", whenEn:"Saturday 23 January 2027 · 18:00–20:00", audienceAr:"جميع الطلاب", audienceEn:"All students",
locationAr:"عبر الإنترنت", locationEn:"Online", hostAr:"مكتب البحث العلمي", hostEn:"Research Office", seats:120, taken:86, learnAr:["صياغة سؤال بحث قابل للإجابة","مراجعة الأدبيات بأدوات عملية","اختيار المنهجية وحجم العينة"], learnEn:["Framing an answerable research question","Literature review with practical tools","Choosing methodology and sample size"], status:"open", img:"lab-abaya-2026",
titleAr:"كيف تبدأ بحثك العلمي الأول؟", titleEn:"How to Start Your First Research Project",
bodyAr:"ورشة عملية في صياغة سؤال البحث ومراجعة الأدبيات واختيار منهجية مناسبة لمشاريع التخرج والأبحاث الطلابية. أحضر فكرة بحثك إن وجدت، وستخرج بخطوة تالية واضحة.",
bodyEn:"A practical workshop on research questions, literature review, and choosing a methodology for graduation and student research. Bring your research idea if you have one; you will leave with a clear next step." },
{ id:"community-health", start:"2026-11-14T08:00", end:"2026-11-14T12:00", deadline:"2026-11-10", priceAr:"مجاناً للأعضاء", priceEn:"Free for members", agenda:[{time:"08:00",ar:"التجمع وتوزيع الفرق",en:"Gathering and team allocation"},{time:"08:30",ar:"جولة توعية في الحي",en:"Neighbourhood awareness round"},{time:"10:30",ar:"فحص وفرز آلام الظهر",en:"Back-pain screening"},{time:"11:30",ar:"مراجعة اليوم والتقارير",en:"Day review and reporting"}], cat:"community", formatAr:"حضوري", formatEn:"In person",
whenAr:"السبت 14 نوفمبر 2026 · 8:00 صباحاً – 12:00 ظهراً", whenEn:"Saturday 14 November 2026 · 08:00–12:00", audienceAr:"جميع الطلاب", audienceEn:"All students",
locationAr:"أحياء الخرطوم وأم درمان", locationEn:"Khartoum & Omdurman neighbourhoods", hostAr:"فرق سفراء الجامعات", hostEn:"University Ambassador Teams", seats:60, taken:44, learnAr:["تصميم رسائل توعية بلغة بسيطة","فحص وفرز آلام الظهر في المجتمع","قيادة نشاط ميداني مع فريق"], learnEn:["Designing awareness messages in plain language","Community back-pain screening","Leading a field activity with a team"], status:"past", img:"campus-abaya-2026",
titleAr:"حملة صحة المجتمع والحركة", titleEn:"Community Health & Movement Campaign",
bodyAr:"أنشطة توعية مجتمعية حول آلام الظهر، والنشاط البدني، والوقاية من الإصابات، يقودها طلاب التجمع وسفراء الجامعات.",
bodyEn:"Community awareness activities on back pain, physical activity, and injury prevention, led by SPTS students and ambassadors." },
{ id:"leadership-school", start:"2027-02-06T10:00", end:"2027-02-06T14:00", deadline:"2027-01-30", priceAr:"مجاناً للأعضاء", priceEn:"Free for members", agenda:[{time:"10:00",ar:"قيادة فريق طلابي",en:"Leading a student team"},{time:"11:00",ar:"تخطيط مشروع من الفكرة للتنفيذ",en:"Planning a project end to end"},{time:"12:30",ar:"التواصل المهني والشراكات",en:"Professional communication"},{time:"13:30",ar:"عروض الفرق والختام",en:"Team pitches and close"}], cat:"leadership", formatAr:"مدمج", formatEn:"Hybrid",
whenAr:"السبت 6 فبراير 2027 · 10:00 صباحاً – 2:00 بعد الظهر", whenEn:"Saturday 6 February 2027 · 10:00–14:00", audienceAr:"الأعضاء النشطون", audienceEn:"Active members",
locationAr:"الخرطوم + عبر الإنترنت", locationEn:"Khartoum + Online", hostAr:"المكتب التنفيذي", hostEn:"Executive Office", seats:30, taken:0, learnAr:["إدارة فريق وتوزيع الأدوار","تخطيط مشروع من الفكرة للتنفيذ","تواصل مهني وشراكات"], learnEn:["Managing a team and assigning roles","Planning a project from idea to delivery","Professional communication and partnerships"], status:"soon", img:"campus-abaya-2026",
titleAr:"مدرسة القيادة الطلابية", titleEn:"Student Leadership School",
bodyAr:"برنامج قيادي في إدارة الفرق، وتخطيط المشاريع، والتواصل المهني، لبناء جيل جديد من قادة التجمع والمكاتب.",
bodyEn:"A leadership programme in team management, project planning, and professional communication for the next generation of SPTS leaders." },
{ id:"ambassador-training", start:"2027-01-30T17:00", end:"2027-01-30T19:30", deadline:"2027-01-25", priceAr:"مجاناً للأعضاء", priceEn:"Free for members", agenda:[{time:"17:00",ar:"دور السفير ومسؤولياته",en:"The ambassador role"},{time:"17:45",ar:"مراجعة طلبات العضوية",en:"Reviewing membership applications"},{time:"18:30",ar:"تنظيم نشاط محلي",en:"Organising a local activity"},{time:"19:00",ar:"أسئلة وخطة الموسم",en:"Q&A and season plan"}], cat:"leadership", formatAr:"افتراضي", formatEn:"Virtual",
whenAr:"السبت 30 يناير 2027 · 5:00 – 7:30 مساءً", whenEn:"Saturday 30 January 2027 · 17:00–19:30", audienceAr:"سفراء الجامعات", audienceEn:"University ambassadors",
locationAr:"عبر الإنترنت", locationEn:"Online", hostAr:"منسّق سفراء الجامعات", hostEn:"Ambassadors Coordinator", seats:50, taken:50, learnAr:["مراجعة طلبات العضوية بعدالة وسرية","تنظيم نشاط محلي داخل جامعتك","نقل احتياجات الطلاب للمكتب التنفيذي"], learnEn:["Reviewing membership applications fairly and confidentially","Organising a local activity at your university","Carrying student needs to the executive office"], status:"full", img:"campus-abaya-2026",
titleAr:"تدريب سفراء الجامعات", titleEn:"University Ambassadors Training",
bodyAr:"تأهيل السفراء الجدد في مراجعة العضوية، وتنظيم الأنشطة المحلية، وتمثيل التجمع داخل جامعاتهم.",
bodyEn:"Preparing new ambassadors in membership review, local activity organisation, and representing SPTS in their universities." },
{ id:"neuro-rehab", start:"2027-02-13T18:00", end:"2027-02-13T20:00", deadline:"2027-02-10", priceAr:"مجاناً للأعضاء", priceEn:"Free for members", agenda:[{time:"18:00",ar:"تقييم الجلطة وإصابات الحبل الشوكي",en:"Assessing stroke and spinal cord injury"},{time:"18:50",ar:"مبادئ التأهيل العصبي",en:"Principles of neuro rehabilitation"},{time:"19:30",ar:"دراسة حالة ومناقشة",en:"Case study and discussion"}], cat:"clinical", formatAr:"افتراضي", formatEn:"Virtual",
whenAr:"السبت 13 فبراير 2027 · 6:00 – 8:00 مساءً", whenEn:"Saturday 13 February 2027 · 18:00–20:00", audienceAr:"طلاب السنوات السريرية", audienceEn:"Clinical-year students",
locationAr:"عبر الإنترنت", locationEn:"Online", hostAr:"مكتب البرامج والتدريب", hostEn:"Programmes & Training Office", seats:100, taken:0, learnAr:["تقييم التوازن والمشي بعد الجلطة","مبادئ التأهيل العصبي القائم على الدليل","وضع أهداف وظيفية قابلة للقياس"], learnEn:["Assessing balance and gait after stroke","Evidence-based principles of neuro rehabilitation","Setting measurable functional goals"], status:"soon", img:"clinic-abaya-2026",
titleAr:"أساسيات التأهيل العصبي", titleEn:"Foundations of Neurological Rehabilitation",
bodyAr:"محاضرة تفاعلية في تقييم حالات الجلطة وإصابات الحبل الشوكي ومبادئ التأهيل العصبي القائم على الدليل، مع دراسة حالة ومناقشة لوضع أهداف وظيفية قابلة للقياس.",
bodyEn:"An interactive lecture on assessing stroke and spinal cord injury and evidence-based principles of neuro rehabilitation, with a case study and discussion of measurable functional goals." },
{ id:"sports-pt", start:"2027-02-20T09:00", end:"2027-02-20T13:00", deadline:"2027-02-16", priceAr:"مجاناً للأعضاء", priceEn:"Free for members", agenda:[{time:"09:00",ar:"تقييم الإصابات الرياضية الشائعة",en:"Assessing common sports injuries"},{time:"10:30",ar:"برامج التأهيل خطوة بخطوة",en:"Rehabilitation programmes step by step"},{time:"12:00",ar:"معايير العودة الآمنة للعب",en:"Safe return-to-play criteria"},{time:"12:40",ar:"أسئلة وتطبيق",en:"Q&A and practice"}], cat:"clinical", formatAr:"حضوري", formatEn:"In person",
whenAr:"السبت 20 فبراير 2027 · 9:00 صباحاً – 1:00 بعد الظهر", whenEn:"Saturday 20 February 2027 · 09:00–13:00", audienceAr:"جميع الطلاب", audienceEn:"All students",
locationAr:"الخرطوم — صالة التأهيل الرياضي", locationEn:"Khartoum — Sports Rehabilitation Hall", hostAr:"مكتب البرامج والتدريب", hostEn:"Programmes & Training Office", seats:36, taken:21, learnAr:["فحص الإصابات الرياضية الشائعة","تدرّج التأهيل من الإصابة للعودة","اختبارات العودة الآمنة إلى اللعب"], learnEn:["Screening common sports injuries","Progressing rehabilitation from injury to return","Safe return-to-play testing"], status:"open", img:"clinic-abaya-2026",
titleAr:"العلاج الطبيعي الرياضي: من الملعب إلى العيادة", titleEn:"Sports Physical Therapy: From Pitch to Clinic",
bodyAr:"ورشة في تقييم الإصابات الرياضية الشائعة، وبرامج التأهيل، ومعايير العودة الآمنة إلى اللعب.",
bodyEn:"A workshop on common sports injuries, rehabilitation programmes, and safe return-to-play criteria." },
{ id:"career-path", start:"2027-03-06T18:00", end:"2027-03-06T20:00", deadline:"2027-03-03", priceAr:"مجاناً للأعضاء", priceEn:"Free for members", agenda:[{time:"18:00",ar:"سنة الامتياز: كيف تستفيد منها؟",en:"Making the most of internship"},{time:"18:40",ar:"الدراسات العليا داخل السودان وخارجه",en:"Postgraduate study at home and abroad"},{time:"19:20",ar:"بناء ملفك المهني",en:"Building your professional profile"},{time:"19:45",ar:"أسئلة مفتوحة",en:"Open Q&A"}], cat:"development", formatAr:"افتراضي", formatEn:"Virtual",
whenAr:"السبت 6 مارس 2027 · 6:00 – 8:00 مساءً", whenEn:"Saturday 6 March 2027 · 18:00–20:00", audienceAr:"طلاب السنوات الأخيرة", audienceEn:"Final-year students",
locationAr:"عبر الإنترنت", locationEn:"Online", hostAr:"مكتب الشراكات", hostEn:"Partnerships Office", seats:150, taken:104, learnAr:["خيارات الامتياز والدراسات العليا","بناء ملف مهني قوي","العمل داخل السودان وخارجه"], learnEn:["Internship and postgraduate options","Building a strong professional profile","Working in Sudan and abroad"], status:"open", img:"lab-abaya-2026",
titleAr:"خارطة الطريق المهنية بعد التخرج", titleEn:"Your Career Roadmap After Graduation",
bodyAr:"لقاء مع ممارسين حول الامتياز، والدراسات العليا، والعمل داخل السودان وخارجه، وبناء الملف المهني.",
bodyEn:"A session with practitioners on internship, postgraduate study, working in Sudan and abroad, and building your professional profile." },
],
news: [
{
"id": "membership-platform", "mins": 2,
"date": "2026-12-12",
"dateAr": "12 ديسمبر 2026",
"dateEn": "12 December 2026",
"updatedAr": "آخر تحديث: 12 ديسمبر 2026", "updatedEn": "Last updated: 12 December 2026",
"authorAr": "المكتب الإعلامي",
"authorEn": "Media Office",
"img": "clinic-abaya-2026",
"titleAr": "إطلاق التسجيل الإلكتروني لعضوية التجمع",
"titleEn": "SPTS launches online membership applications",
"bodyAr": "أصبح بإمكان طلاب العلاج الطبيعي في السودان تقديم طلب العضوية إلكترونياً والحصول على رقم عضوية ثابت بعد الاعتماد.",
"bodyEn": "Physical therapy students in Sudan can now apply for membership online and receive a permanent member number on approval.",
"contentAr": [
"أطلق تجمع طلاب العلاج الطبيعي بالسودان التسجيل الإلكتروني للعضوية، ليتمكن الطلاب في الجامعات السودانية وخارجها من تقديم طلب العضوية إلكترونياً ومتابعة حالته من الهاتف.",
"يمر الطلب بمراجعة فريق سفراء جامعة الطالب للتأكد من صفته الطلابية، ثم يصدر عند الاعتماد رقم عضوية ثابت يرافق العضو في فعاليات التجمع وانتخاباته.",
"وقال المكتب التنفيذي إن التسجيل الإلكتروني خطوة في تنظيم العضوية أولاً، قبل أي خطوات رسمية لاحقة، وإن بيانات الأعضاء تُحفظ لأغراض العضوية فقط."
],
"contentEn": [
"Sudanese Physical Therapy Students has launched online membership applications, allowing students at Sudanese universities and abroad to apply online and track their application from their phone.",
"Applications are reviewed by the student's university ambassador team to confirm student status; on approval, a permanent member number is issued for SPTS events and elections.",
"The executive office said online applications are a step in organising membership first, ahead of any later official steps, and that member data is kept for membership purposes only."
]
},
{
"id": "ambassadors-plan", "mins": 2,
"date": "2026-12-08",
"dateAr": "8 ديسمبر 2026",
"dateEn": "8 December 2026",
"updatedAr": "آخر تحديث: 8 ديسمبر 2026", "updatedEn": "Last updated: 8 December 2026",
"authorAr": "المكتب الإعلامي",
"authorEn": "Media Office",
"img": "campus-abaya-2026",
"titleAr": "سفراء الجامعات يجتمعون لوضع خطة الموسم",
"titleEn": "University ambassadors meet to plan the season",
"bodyAr": "اجتمع منسّق سفراء الجامعات مع فرق السفراء الإقليمية لوضع خطة الأنشطة ومراجعة طلبات العضوية وتنسيق الورش.",
"bodyEn": "The ambassadors coordinator met regional ambassador teams to plan activities, membership review, and workshop coordination.",
"contentAr": [
"اجتمع منسّق سفراء الجامعات مع فرق السفراء الإقليمية لوضع خطة موسم 2027، وتشمل ورشاً سريرية وبحثية وحملات صحة مجتمع في عدة ولايات.",
"واتفق المجتمعون على آلية موحدة لمراجعة طلبات العضوية خلال أسبوع من تقديمها، وعلى نشاط محلي واحد على الأقل لكل فريق سفارة في الموسم.",
"كما ناقش الاجتماع احتياجات الطلاب في الجامعات البعيدة، وسبل إشراك الطلاب السودانيين في الخارج في أنشطة التجمع الافتراضية."
],
"contentEn": [
"The ambassadors coordinator met regional ambassador teams to set the 2027 season plan, including clinical and research workshops and community-health campaigns in several states.",
"Teams agreed a unified process to review membership applications within a week, and at least one local activity per ambassador team each season.",
"The meeting also discussed needs of students at distant universities and ways to involve Sudanese students abroad in virtual SPTS activities."
]
},
{
"id": "community-campaign", "mins": 2,
"date": "2026-11-16",
"dateAr": "16 نوفمبر 2026",
"dateEn": "16 November 2026",
"updatedAr": "آخر تحديث: 16 نوفمبر 2026", "updatedEn": "Last updated: 16 November 2026",
"authorAr": "فرق سفراء الجامعات",
"authorEn": "University Ambassador Teams",
"img": "campus-abaya-2026",
"titleAr": "حملة صحة المجتمع تصل إلى أحياء جديدة",
"titleEn": "Community health campaign reaches new neighbourhoods",
"bodyAr": "واصل طلاب التجمع أنشطة التوعية حول آلام الظهر والنشاط البدني، بمشاركة سفراء الجامعات وطلاب السنوات السريرية.",
"bodyEn": "SPTS students continued awareness activities on back pain and physical activity, with university ambassadors and clinical-year students.",
"contentAr": [
"نفّذ طلاب التجمع حملة توعية مجتمعية في أحياء الخرطوم وأم درمان حول آلام الظهر والنشاط البدني والوقاية من الإصابات، بمشاركة 60 طالباً وطالبة.",
"وشملت الحملة فحصاً وفرزاً أولياً لآلام الظهر، وإرشادات عملية للجلوس والرفع الآمن، وتمارين بسيطة يمكن ممارستها في المنزل دون أدوات.",
"وقال فريق السفراء إن الحملة ستتكرر في موسم الربيع بولايات أخرى، وإن التسجيل للمتطوعين سيفتح للأعضاء عبر موقع التجمع."
],
"contentEn": [
"SPTS students ran a community awareness campaign in Khartoum and Omdurman neighbourhoods on back pain, physical activity and injury prevention, with 60 students taking part.",
"The campaign included basic back-pain screening, practical guidance on sitting and safe lifting, and simple home exercises needing no equipment.",
"Ambassador teams said the campaign will repeat in spring in other states, with volunteer registration opening to members through the SPTS website."
]
},
{
"id": "poster-competition", "mins": 2,
"date": "2026-11-25",
"dateAr": "25 نوفمبر 2026",
"dateEn": "25 November 2026",
"updatedAr": "آخر تحديث: 25 نوفمبر 2026", "updatedEn": "Last updated: 25 November 2026",
"authorAr": "مكتب البحث العلمي",
"authorEn": "Research Office",
"img": "lab-abaya-2026",
"titleAr": "فتح باب مسابقة الملصقات العلمية الطلابية",
"titleEn": "Student scientific poster competition opens",
"bodyAr": "دعا مكتب البحث العلمي الطلاب لتقديم ملصقاتهم البحثية في العلاج الطبيعي، على أن تُعرض الأعمال المختارة في ملتقى التجمع.",
"bodyEn": "The research office invited students to submit physical therapy research posters, with selected work presented at the SPTS forum.",
"contentAr": [
"فتح مكتب البحث العلمي باب التقديم لمسابقة الملصقات العلمية الطلابية في العلاج الطبيعي، للطلاب في جميع السنوات الدراسية.",
"تُقيّم الملصقات على وضوح سؤال البحث، وسلامة المنهجية، وجودة العرض، وتُعرض الأعمال المختارة في ملتقى التجمع القادم.",
"ويقدّم المكتب جلسة إرشادية للمتقدمين حول تصميم الملصق والعرض الشفهي قبل إغلاق باب التقديم."
],
"contentEn": [
"The research office has opened submissions for the student scientific poster competition in physical therapy, for students in all academic years.",
"Posters are judged on clarity of the research question, sound methodology and presentation quality, with selected work shown at the next SPTS forum.",
"The office will run a guidance session for applicants on poster design and oral presentation before submissions close."
]
},
{
"id": "opportunities-board", "mins": 2,
"date": "2026-12-15",
"dateAr": "15 ديسمبر 2026",
"dateEn": "15 December 2026",
"updatedAr": "آخر تحديث: 15 ديسمبر 2026", "updatedEn": "Last updated: 15 December 2026",
"authorAr": "مكتب الشراكات",
"authorEn": "Partnerships Office",
"img": "lab-abaya-2026",
"titleAr": "لوحة فرص جديدة: منح وتدريب وبحث للطلاب",
"titleEn": "New opportunities board: scholarships, training and research for students",
"bodyAr": "أطلق التجمع لوحة فرص تجمع المنح والتدريب العملي والدورات ومنح البحث الطلابي، مع المواعيد النهائية وشروط الأهلية في مكان واحد.",
"bodyEn": "SPTS has launched an opportunities board bringing scholarships, internships, courses and student research grants together with deadlines and eligibility in one place.",
"contentAr": [
"أطلق مكتب الشراكات لوحة فرص على موقع التجمع، تجمع المنح الدراسية والتدريب العملي والدورات التدريبية ومنح البحث الطلابي المناسبة لطلاب العلاج الطبيعي.",
"تعرض كل فرصة الجهة المنظمة والموعد النهائي للتقديم وشروط الأهلية بوضوح، ويتحقق المكتب من كل إعلان قبل نشره، مع تنبيه الطلاب إلى تأكيد التفاصيل لدى الجهة المنظمة قبل التقديم.",
"ودعا المكتب الطلاب والخريجين إلى إرسال أي فرصة موثوقة يعرفونها عبر بريد التجمع، لتصل إلى زملائهم في الجامعات السودانية وخارجها."
],
"contentEn": [
"The Partnerships Office has launched an opportunities board on the SPTS website, gathering scholarships, internships, training courses and student research grants suited to physical therapy students.",
"Each opportunity shows the organiser, application deadline and eligibility clearly. The office checks every listing before publishing and reminds students to confirm details with the organiser before applying.",
"Students and graduates who know of a trustworthy opportunity are invited to send it to the SPTS inbox so it reaches colleagues at Sudanese universities and abroad."
]
},
{
"id": "students-abroad-meetups", "mins": 2,
"date": "2026-12-02",
"dateAr": "2 ديسمبر 2026",
"dateEn": "2 December 2026",
"updatedAr": "آخر تحديث: 2 ديسمبر 2026", "updatedEn": "Last updated: 2 December 2026",
"authorAr": "فريق التواصل الخارجي",
"authorEn": "International Liaison Team",
"img": "campus-abaya-2026",
"titleAr": "لقاءات شهرية تربط الطلاب السودانيين في الخارج",
"titleEn": "Monthly meetups connect Sudanese students abroad",
"bodyAr": "بدأ فريق التواصل الخارجي لقاءات افتراضية شهرية للطلاب السودانيين الذين يدرسون العلاج الطبيعي خارج السودان.",
"bodyEn": "The international liaison team has started monthly virtual meetups for Sudanese students studying physical therapy outside Sudan.",
"contentAr": [
"بدأ فريق التواصل الخارجي لقاءات افتراضية شهرية للطلاب السودانيين الذين يدرسون العلاج الطبيعي في الخارج، لتبادل الخبرات حول الدراسة والمعادلة والترخيص المهني.",
"يستضيف كل لقاء طالباً أو خريجاً من بلد مختلف، ويخصص وقتاً لأسئلة الطلاب في الداخل الذين يفكرون في الدراسات العليا أو العمل خارج السودان.",
"وقال الفريق إن الهدف أن يبقى الطالب في الخارج جزءاً من مجتمع التجمع، وأن تصل خبرته إلى زملائه في الجامعات السودانية."
],
"contentEn": [
"The international liaison team has started monthly virtual meetups for Sudanese physical therapy students abroad, sharing experience on study, equivalency and professional licensing.",
"Each meetup hosts a student or graduate from a different country, with time for questions from students at home considering postgraduate study or working abroad.",
"The team said the aim is for students abroad to remain part of the SPTS community, and for their experience to reach colleagues at Sudanese universities."
]
}
],
resources: [
{
"id": "starting-out",
"cat": "study",
"tagAr": "دليل الطالب",
"tagEn": "Student guide",
"date": "2026-12-10",
"dateAr": "10 ديسمبر 2026",
"dateEn": "10 December 2026",
"updatedAr": "آخر تحديث: 10 ديسمبر 2026", "updatedEn": "Last updated: 10 December 2026",
"authorAr": "مكتب البرامج والتدريب",
"authorEn": "Programmes & Training Office",
"mins": 5,
"titleAr": "بدايتك في العلاج الطبيعي: خارطة السنوات الأولى",
"titleEn": "Starting out in physical therapy: a map for the early years",
"bodyAr": "كيف تبني أساساً سريرياً قوياً من السنة الأولى دون أن تغرق في الحفظ.",
"bodyEn": "How to build a strong clinical foundation from year one without drowning in memorisation.",
"refsAr": "⁦Magee & Manske — Orthopedic Physical Assessment⁩ https://shop.elsevier.com/books/orthopedic-physical-assessment/magee/978-0-323-52299-1 ؛ ⁦Neumann — Kinesiology of the Musculoskeletal System⁩ https://shop.elsevier.com/books/neumann-s-kinesiology-of-the-musculoskeletal-system/neumann/978-0-323-71859-2 ؛ قاعدة ⁦PEDro⁩ للأدلة في العلاج الطبيعي: https://pedro.org.au", "refsEn": "Magee & Manske, Orthopedic Physical Assessment https://shop.elsevier.com/books/orthopedic-physical-assessment/magee/978-0-323-52299-1 ; Neumann, Kinesiology of the Musculoskeletal System https://shop.elsevier.com/books/neumann-s-kinesiology-of-the-musculoskeletal-system/neumann/978-0-323-71859-2 ; PEDro evidence database: https://pedro.org.au",
"sections": [
{
"hAr": "افهم الحركة قبل أن تحفظ العضلات",
"hEn": "Understand movement before memorising muscles",
"pAr": "العلاج الطبيعي علم حركة قبل أن يكون قائمة عضلات. كلما درست عضلة اسأل: ما الحركة التي تصنعها؟ ماذا يحدث للمريض إذا ضعفت؟ اربط التشريح بوظيفة يومية — صعود الدرج، رفع كوب، الوقوف من كرسي — وستتحول المعلومة من حفظ مؤقت إلى فهم سريري يبقى.",
"pEn": "Physical therapy is a science of movement before it is a list of muscles. For every muscle ask: what movement does it create, and what happens to the patient if it weakens? Tie anatomy to daily function — stairs, lifting a cup, standing from a chair — and information becomes lasting clinical understanding."
},
{
"hAr": "ثلاث مهارات تبنيها كل أسبوع",
"hEn": "Three skills to build every week",
"pAr": "الملاحظة: راقب مشية الناس ووقفتهم في حياتك اليومية. اللمس: درّب يدك على تحديد المعالم العظمية على نفسك وزملائك باحترام وموافقة. التواصل: اشرح تمريناً واحداً بلغة بسيطة لشخص لا يعرف الطب. هذه المهارات الثلاث هي قلب الممارسة، ولا تُبنى في أسبوع الامتحان.",
"pEn": "Observation: watch how people walk and stand in daily life. Palpation: train your hands on bony landmarks, on yourself and consenting peers. Communication: explain one exercise in plain language to a non-medical person. These three skills are the heart of practice and cannot be built in exam week."
},
{
"hAr": "المذاكرة التي تنفع سريرياً",
"hEn": "Studying that works clinically",
"pAr": "ادرس بالحالات لا بالفصول: خذ حالة ألم ظهر واسأل ما الذي أفحصه، وما العلامات الخطرة، وما أول تمرين. راجع على فترات متباعدة، واختبر نفسك بصوت عالٍ كأنك تشرح لمريض. ساعة واحدة بهذه الطريقة أنفع من ثلاث ساعات إعادة قراءة.",
"pEn": "Study by cases, not chapters: take a back-pain case and ask what you would examine, what the red flags are, and what the first exercise would be. Review at spaced intervals and test yourself aloud as if explaining to a patient. One hour this way beats three of re-reading."
},
{
"hAr": "ابنِ شبكتك من الآن",
"hEn": "Build your network now",
"pAr": "زملاؤك في الجامعات السودانية الأخرى هم مستقبلك المهني. احضر فعاليات التجمع، تعرّف على سفير جامعتك، واسأل الطلاب الأكبر منك عن التدريب السريري. المهنة تُبنى بالمجتمع بقدر ما تُبنى بالكتب.",
"pEn": "Your peers at other Sudanese universities are your professional future. Attend SPTS events, meet your university ambassador, and ask senior students about clinical placements. The profession is built by community as much as by books."
},
{
"hAr": "المصطلحات الإنجليزية دون خوف",
"hEn": "English terminology without fear",
"pAr": "ستقرأ مراجعك وأبحاثك بالإنجليزية مهما كانت لغة محاضراتك. ابنِ قاموسك الشخصي من أول فصل: كل مصطلح جديد اكتبه بمعناه وبمثال سريري، وراجع 10 مصطلحات أسبوعياً. بعد سنة ستقرأ المقالات العلمية بلا قاموس، وهي مهارة تفتح لك المنح والبحث والعمل في الخارج.",
"pEn": "Your textbooks and research will be in English whatever your lecture language. Build a personal glossary from your first term: write each new term with its meaning and a clinical example, and review 10 terms a week. Within a year you will read scientific articles without a dictionary — a skill that opens scholarships, research and work abroad."
},
{
"hAr": "قارن نفسك بنفسك، لا بزملائك",
"hEn": "Compare yourself with yourself, not your peers",
"pAr": "طالب يبدو واثقاً في التدريب قد يكون خائفاً مثلك تماماً. قارن مهارتك اليوم بمهارتك قبل فصل دراسي، واحتفظ بسجل صغير لما تعلمته كل أسبوع. التقدم البطيء الثابت هو ما يصنع ممارساً آمناً، لا القفزات الموسمية قبل الامتحانات.",
"pEn": "A student who looks confident on placement may be exactly as nervous as you. Compare today's skill with your skill a term ago, and keep a small log of what you learn each week. Slow, steady progress makes a safe practitioner, not seasonal leaps before exams."
}
]
},
{
"id": "research-tools",
"cat": "research",
"tagAr": "بحث علمي",
"tagEn": "Research",
"date": "2026-12-05",
"dateAr": "5 ديسمبر 2026",
"dateEn": "5 December 2026",
"updatedAr": "آخر تحديث: 5 ديسمبر 2026", "updatedEn": "Last updated: 5 December 2026",
"authorAr": "مكتب البحث العلمي",
"authorEn": "Research Office",
"mins": 6,
"titleAr": "بحثك الأول: من السؤال إلى الملصق العلمي",
"titleEn": "Your first research: from question to scientific poster",
"bodyAr": "خطوات عملية وأدوات مجانية لطالب يبدأ البحث دون مشرف متفرغ.",
"bodyEn": "Practical steps and free tools for a student starting research without a full-time supervisor.",
"refsAr": "للبحث: ⁦PubMed⁩ https://pubmed.ncbi.nlm.nih.gov و⁦Google Scholar⁩ https://scholar.google.com ؛ لإدارة المراجع: ⁦Zotero⁩ https://www.zotero.org ؛ أدلة كتابة البحوث: ⁦EQUATOR Network⁩ https://www.equator-network.org", "refsEn": "Searching: PubMed https://pubmed.ncbi.nlm.nih.gov and Google Scholar https://scholar.google.com ; references: Zotero https://www.zotero.org ; reporting guidelines: EQUATOR Network https://www.equator-network.org",
"sections": [
{
"hAr": "سؤال صغير قابل للإجابة",
"hEn": "A small, answerable question",
"pAr": "البحث الجيد يبدأ صغيراً: «هل يتحسن توازن مرضى الجلطة بعد 6 أسابيع من تدريب المشي؟» أفضل من «دراسة عن الجلطة». حدّد المريض، والتدخل، والنتيجة التي ستقيسها، قبل أن تكتب أي شيء.",
"pEn": "Good research starts small: “Does balance improve after 6 weeks of gait training in stroke patients?” beats “a study about stroke”. Define the patient, the intervention, and the outcome you will measure before writing anything."
},
{
"hAr": "مراجعة الأدبيات دون غرق",
"hEn": "Literature review without drowning",
"pAr": "ابدأ بـ ⁦PubMed⁩ و⁦Google Scholar⁩، واحفظ مراجعك في ⁦Zotero⁩ المجاني من اليوم الأول. اقرأ الملخصات أولاً، واصنع جدولاً بسيطاً: الدراسة، العينة، التدخل، النتيجة. 10 دراسات منظمة في جدول أنفع من 100 ملف مبعثر.",
"pEn": "Start with PubMed and Google Scholar, and keep references in free Zotero from day one. Read abstracts first and build a simple table: study, sample, intervention, result. 10 organised studies beat 100 scattered PDFs."
},
{
"hAr": "المنهجية والأخلاقيات",
"hEn": "Methodology and ethics",
"pAr": "اختر تصميماً تستطيع تنفيذه فعلاً بمواردك، واحصل على موافقة أخلاقية قبل جمع أي بيانات من مرضى. لا تجمع بيانات لا تحتاجها، واحفظها دون أسماء. النزاهة البحثية سمعتك المهنية الأولى.",
"pEn": "Choose a design you can actually deliver with your resources, and get ethics approval before collecting any patient data. Collect only what you need and store it without names. Research integrity is your first professional reputation."
},
{
"hAr": "الملصق الذي يُقرأ",
"hEn": "A poster people actually read",
"pAr": "ملصقك يُقرأ في دقيقتين: عنوان واضح، سؤال واحد، رسم أو جدول واحد كبير، وخلاصة في سطرين. اترك التفاصيل لحديثك الشفهي. مسابقة ملصقات التجمع فرصة آمنة لأول عرض.",
"pEn": "Your poster gets two minutes: a clear title, one question, one large figure or table, and a two-line conclusion. Leave detail to your spoken explanation. The SPTS poster competition is a safe first stage."
},
{
"hAr": "اختيار المشرف والعمل الجماعي",
"hEn": "Choosing a supervisor and working in a team",
"pAr": "المشرف الجيد يرد في وقت معقول ويعطي ملاحظات محددة، لا بالضرورة الأشهر اسماً. اسأل طلابه السابقين قبل أن تختار. واعمل في فريق من 2 إلى 4 طلاب بأدوار مكتوبة: من يجمع البيانات، ومن يحلل، ومن يكتب، وموعد أسبوعي قصير لا يُلغى.",
"pEn": "A good supervisor replies in reasonable time and gives specific feedback; the most famous name is not necessarily the best. Ask their former students before choosing. Work in a team of 2 to 4 with written roles — who collects data, who analyses, who writes — and a short weekly meeting that never gets cancelled."
},
{
"hAr": "من الملصق إلى النشر",
"hEn": "From poster to publication",
"pAr": "الملصق ليس نهاية البحث. راجع ملاحظات الحضور، حسّن التحليل، ثم اكتب مخطوطة قصيرة لمجلة طلابية أو مؤتمر محلي. حتى إن لم تُنشر، فإن كتابة المخطوطة تعلّمك التفكير العلمي وتقوّي طلبات المنح والدراسات العليا لاحقاً.",
"pEn": "A poster is not the end of research. Use audience feedback, improve the analysis, then write a short manuscript for a student journal or local conference. Even if it is not published, writing it teaches scientific thinking and strengthens later scholarship and postgraduate applications."
}
]
},
{
"id": "clinical-skills-guide",
"cat": "clinical",
"tagAr": "مهارات سريرية",
"tagEn": "Clinical skills",
"date": "2026-11-28",
"dateAr": "28 نوفمبر 2026",
"dateEn": "28 November 2026",
"updatedAr": "آخر تحديث: 28 نوفمبر 2026", "updatedEn": "Last updated: 28 November 2026",
"authorAr": "مكتب البرامج والتدريب",
"authorEn": "Programmes & Training Office",
"mins": 6,
"titleAr": "التقييم السريري المنهجي: إطار عملي للطالب",
"titleEn": "Systematic clinical assessment: a practical framework",
"bodyAr": "إطار من خمس خطوات يجعل تقييمك منظماً وآمناً في التدريب السريري.",
"bodyEn": "A five-step framework that keeps your assessment organised and safe in clinical placement.",
"refsAr": "دليل آلام أسفل الظهر من ⁦APTA⁩ (2021): https://doi.org/10.2519/jospt.2021.0304 ؛ ⁦World Physiotherapy⁩: https://world.physio ؛ مقاييس النتائج في ⁦RehabMeasures⁩: https://www.sralab.org/rehabilitation-measures", "refsEn": "APTA low back pain guideline (2021): https://doi.org/10.2519/jospt.2021.0304 ; World Physiotherapy: https://world.physio ; outcome measures in RehabMeasures: https://www.sralab.org/rehabilitation-measures",
"sections": [
{
"hAr": "اسمع القصة أولاً",
"hEn": "Hear the story first",
"pAr": "قبل أي فحص، دع المريض يحكي: متى بدأ الألم؟ ما الذي يزيده وينقصه؟ ما الذي يخيفه؟ نصف التشخيص في القصة، وثقة المريض تُبنى في أول 3 دقائق من الإصغاء الحقيقي.",
"pEn": "Before any test, let the patient talk: when did it start, what eases and aggravates it, what worries them? Half the diagnosis is in the story, and trust is built in the first 3 minutes of real listening."
},
{
"hAr": "العلامات الخطرة لا تُفوّت",
"hEn": "Never miss red flags",
"pAr": "فقدان وزن غير مفسّر، ألم ليلي لا يهدأ، ضعف متقدم، تغيّر في التحكم بالمثانة — هذه ليست حالات علاج طبيعي أولاً، بل إحالة طبية عاجلة. حفظك للعلامات الخطرة يحمي مريضك ويحميك.",
"pEn": "Unexplained weight loss, unrelenting night pain, progressive weakness, bladder changes — these need urgent medical referral first, not physiotherapy. Knowing red flags protects your patient and you."
},
{
"hAr": "افحص الحركة، لا الألم فقط",
"hEn": "Examine movement, not only pain",
"pAr": "راقب الحركة الوظيفية التي يشكو منها المريض، ثم قارن بالجهة السليمة: المدى، القوة، التوازن، ونمط الحركة. سجّل قياساً واحداً على الأقل تستطيع إعادة قياسه لاحقاً لتثبت التقدم.",
"pEn": "Watch the functional movement the patient complains about, then compare sides: range, strength, balance, movement pattern. Record at least one measure you can re-test later to prove progress."
},
{
"hAr": "اختر تمريناً واحداً ودرّجه",
"hEn": "Choose one exercise and progress it",
"pAr": "لا تغرق المريض بـ 10 تمارين. تمرين واحد صحيح، بجرعة واضحة، ومعيار للتقدم، أنفع من قائمة طويلة لا تُنفذ. علّم المريض كيف يراقب ألمه ويعدّل الحمل بنفسه.",
"pEn": "Do not bury the patient in 10 exercises. One correct exercise with a clear dose and a progression rule beats a long list never done. Teach the patient to monitor pain and adjust load themselves."
},
{
"hAr": "وثّق كأن غيرك سيكمل",
"hEn": "Document as if someone else continues",
"pAr": "اكتب ملاحظتك بحيث يستطيع زميلك متابعة الحالة دون أن يسألك: الشكوى، الفحص، القياس، الخطة، والموعد التالي. التوثيق الجيد جزء من العلاج، لا عبء إداري.",
"pEn": "Write notes so a colleague could continue the case without asking you: complaint, examination, measure, plan, next appointment. Good documentation is part of treatment, not paperwork."
},
{
"hAr": "تواصل يبني الالتزام بالعلاج",
"hEn": "Communication that builds adherence",
"pAr": "أفضل خطة علاجية تفشل إذا لم يفهمها المريض أو لم يؤمن بها. اشرح التشخيص بلغة بسيطة، اتفق مع المريض على هدف يهمه هو، واسأله في نهاية الجلسة: ما الذي ستفعله في المنزل هذا الأسبوع؟ إجابته بصوته أقوى من أي نشرة مطبوعة.",
"pEn": "The best treatment plan fails if the patient does not understand or believe in it. Explain the diagnosis in plain language, agree a goal that matters to the patient, and end by asking: what will you do at home this week? Their answer in their own words beats any printed leaflet."
},
{
"hAr": "المتابعة وإنهاء الخطة",
"hEn": "Follow-up and ending the plan",
"pAr": "أعد قياس ما سجلته في أول جلسة، وقارن بالأرقام لا بالانطباع. إذا تحقق الهدف، علّم المريض برنامجاً منزلياً للصيانة وعلامات تستدعي العودة. وإذا توقف التقدم، راجع تشخيصك وخطتك قبل أن تلوم التزام المريض.",
"pEn": "Re-measure what you recorded at the first session and compare numbers, not impressions. If the goal is met, teach a home maintenance programme and the signs that should bring them back. If progress stalls, review your diagnosis and plan before blaming the patient's adherence."
}
]
},
{
"id": "after-graduation",
"cat": "career",
"tagAr": "مهنة",
"tagEn": "Career",
"date": "2026-11-20",
"dateAr": "20 نوفمبر 2026",
"dateEn": "20 November 2026",
"updatedAr": "آخر تحديث: 20 نوفمبر 2026", "updatedEn": "Last updated: 20 November 2026",
"authorEn": "Partnerships Office",
"authorAr": "مكتب الشراكات",
"mins": 5,
"titleAr": "بعد التخرج: الامتياز والدراسات العليا وبناء ملفك",
"titleEn": "After graduation: internship, postgraduate study, and your profile",
"bodyAr": "خطة عملية للسنة الأخيرة وما بعدها، داخل السودان وخارجه.",
"bodyEn": "A practical plan for your final year and beyond, in Sudan and abroad.",
"refsAr": "⁦World Physiotherapy⁩ https://world.physio لمعايير التعليم والممارسة؛ ومتطلبات الامتياز والترخيص تحقّق منها مباشرة لدى الجهة المختصة في السودان وجهة عملك المستهدفة قبل التقديم.", "refsEn": "World Physiotherapy https://world.physio for education and practice standards; check internship and licensing requirements directly with the competent Sudanese authority and your target employer before applying.",
"sections": [
{
"hAr": "سنة الامتياز فرصة لا انتظار",
"hEn": "Internship is an opportunity, not a wait",
"pAr": "عامل سنة الامتياز كتدريب مقصود: دوّن الحالات التي رأيتها، اطلب تغذية راجعة محددة من مشرفيك، وتطوّع في أقسام متنوعة. ما تتعلمه هنا يحدد ثقتك في أول وظيفة.",
"pEn": "Treat internship as deliberate training: log cases you see, ask supervisors for specific feedback, and rotate widely. What you learn here sets your confidence in your first job."
},
{
"hAr": "ملف مهني يليق بك",
"hEn": "A professional profile that fits you",
"pAr": "سيرة ذاتية من صفحة واحدة، سجل حالات ومهارات، وشهادات دورات ذات معنى لا تجميعاً. حدّث ملفك كل فصل دراسي، واجعل عضويتك ونشاطك الطلابي جزءاً منه.",
"pEn": "A one-page CV, a log of cases and skills, and meaningful course certificates — not a collection. Update it every term, and let your membership and student activity be part of it."
},
{
"hAr": "الدراسات العليا: متى وأين؟",
"hEn": "Postgraduate study: when and where?",
"pAr": "لا تستعجل الماجستير هرباً من سوق العمل، ولا تؤجله بلا خطة. قارن البرامج بمحتواها السريري واعتمادها وتكلفتها، واسأل خريجين فعليين قبل القرار.",
"pEn": "Do not rush a master's to escape the job market, and do not postpone it without a plan. Compare programmes by clinical content, accreditation and cost, and ask actual graduates before deciding."
},
{
"hAr": "العمل خارج السودان",
"hEn": "Working outside Sudan",
"pAr": "لكل بلد معادلة وترخيص مختلفان. ابدأ مبكراً بجمع وثائقك وترجمتها، وتابع تجارب السودانيين الذين سبقوك عبر شبكة التجمع في الخارج.",
"pEn": "Every country has different equivalency and licensing. Start early collecting and translating documents, and follow Sudanese graduates ahead of you through the SPTS abroad network."
},
{
"hAr": "سمعتك المهنية تبدأ الآن",
"hEn": "Your professional reputation starts now",
"pAr": "ما تنشره على حساباتك، وكيف تتحدث عن مرضاك وزملائك، جزء من ملفك المهني. لا تنشر صور مرضى أو قصصهم دون موافقة صريحة، وشارك محتوى تعليمياً موثوقاً بمصادره. أصحاب العمل والمنح يبحثون عنك قبل مقابلتك.",
"pEn": "What you post, and how you speak about patients and colleagues, is part of your professional profile. Never post patient photos or stories without explicit consent, and share educational content with its sources. Employers and scholarship panels look you up before meeting you."
},
{
"hAr": "تطوير مهني مستمر بلا إفلاس",
"hEn": "Continuing development without going broke",
"pAr": "الشهادات الغالية ليست الطريق الوحيد. دورات مجانية موثوقة، قراءة بحث واحد أسبوعياً، وحضور ورش التجمع، تبني كفاءة حقيقية بكلفة قريبة من الصفر. اختر مجالاً واحداً كل سنة وتعمق فيه بدل تشتيت نفسك على كل شيء.",
"pEn": "Expensive certificates are not the only route. Trusted free courses, one research paper a week, and SPTS workshops build real competence at near-zero cost. Choose one area each year and go deep instead of scattering yourself across everything."
}
]
},
{
"id": "leadership-volunteering",
"cat": "leadership",
"tagAr": "قيادة طلابية",
"tagEn": "Student leadership",
"date": "2026-11-12",
"dateAr": "12 نوفمبر 2026",
"dateEn": "12 November 2026",
"updatedAr": "آخر تحديث: 12 نوفمبر 2026", "updatedEn": "Last updated: 12 November 2026",
"authorAr": "المكتب التنفيذي",
"authorEn": "Executive Office",
"mins": 5,
"titleAr": "القيادة الطلابية داخل التجمع: من أين تبدأ؟",
"titleEn": "Student leadership in SPTS: where do you start?",
"bodyAr": "أدوار السفراء والمكاتب واللجان، وخطوة صغيرة أولى في جامعتك.",
"bodyEn": "Ambassador, office and committee roles — and one small first step at your university.",
"refsAr": "لائحة التجمع الأساسية وميثاق سفراء الجامعات، منشوران في صفحة الأخبار والوثائق في هذا الموقع.", "refsEn": "The SPTS bylaws and University Ambassadors Charter, published on the News & Documents page of this website.",
"sections": [
{
"hAr": "ابدأ بمشكلة صغيرة",
"hEn": "Start with a small problem",
"pAr": "القيادة الطلابية لا تبدأ بمنصب، بل بمشكلة: طلاب سنتك لا يعرفون مواعيد التدريب، أو لا توجد مجموعة مذاكرة. حلّ مشكلة واحدة صغيرة بفريق صغير، وستتعلم أكثر مما تعلمك أي محاضرة قيادة.",
"pEn": "Leadership starts not with a title but a problem: your year does not know placement dates, or there is no study group. Solve one small problem with a small team and you will learn more than any leadership lecture."
},
{
"hAr": "سفير الجامعة",
"hEn": "University ambassador",
"pAr": "السفير حلقة وصل: يراجع طلبات عضوية طلاب جامعته، ينقل احتياجاتهم للمكتب التنفيذي، وينظم نشاطاً محلياً واحداً على الأقل في الموسم. الدور مسؤولية خدمة قبل أن يكون لقباً.",
"pEn": "The ambassador is a link: reviewing applications from their university, carrying student needs to the executive office, and organising at least one local activity a season. It is a service responsibility before it is a title."
},
{
"hAr": "المكاتب واللجان",
"hEn": "Offices and committees",
"pAr": "المكتب التنفيذي والإعلامي ومكاتب البرامج والبحث والشراكات تحتاج أعضاء لجان نشطين. اختر مكتباً واحداً يناسب مهارتك، والتزم بمهمة واحدة واضحة حتى نهايتها.",
"pEn": "The executive, media, programmes, research and partnerships offices need active committee members. Choose one office that fits your skill and commit to one clear task through to its end."
},
{
"hAr": "اجتماعات قصيرة وقرارات مكتوبة",
"hEn": "Short meetings, written decisions",
"pAr": "أجندة قبل الاجتماع، ووقت محدد لكل بند، ومحضر من صفحة واحدة بعده: ماذا تقرر، ومن المسؤول، ومتى ينتهي. أغلب مشاكل الفرق الطلابية ليست خلافات، بل قرارات لم تُكتب ففهمها كل شخص بطريقته.",
"pEn": "An agenda before the meeting, a time limit per item, and a one-page minute afterwards: what was decided, who owns it, and when it is due. Most student-team problems are not disagreements but unwritten decisions everyone understood differently."
},
{
"hAr": "سلّم المهمة وابنِ الصف الثاني",
"hEn": "Hand over well and build the next row",
"pAr": "القائد الطلابي الجيد يجهّز من يخلفه قبل أن يتخرج: ملف تسليم بسيط، تدريب نائب له على مهامه، وتوثيق كلمات المرور والحسابات لدى المكتب التنفيذي لا في هاتفه الشخصي. استمرارية التجمع أهم من أي منصب فردي.",
"pEn": "A good student leader prepares their successor before graduating: a simple handover file, training a deputy in the tasks, and keeping passwords and accounts with the executive office, not on a personal phone. The gathering's continuity matters more than any individual post."
}
]
},
{
"id": "study-system",
"cat": "study",
"tagAr": "مذاكرة",
"tagEn": "Study skills",
"date": "2026-11-05",
"dateAr": "5 نوفمبر 2026",
"dateEn": "5 November 2026",
"updatedAr": "آخر تحديث: 5 نوفمبر 2026", "updatedEn": "Last updated: 5 November 2026",
"authorAr": "مكتب البحث العلمي",
"authorEn": "Research Office",
"mins": 5,
"titleAr": "نظام مذاكرة لطالب العلاج الطبيعي المزدحم",
"titleEn": "A study system for the busy physical therapy student",
"bodyAr": "جلسات قصيرة، اختبار ذاتي، ومراجعة متباعدة تناسب جدول التدريب السريري.",
"bodyEn": "Short sessions, self-testing, and spaced review that fit a clinical placement timetable.",
"refsAr": "⁦Anki⁩ https://apps.ankiweb.net للمراجعة المتباعدة؛ وتقويم أسبوعي بسيط واختبارات قصيرة ذاتية بعد كل محاضرة.", "refsEn": "Anki https://apps.ankiweb.net for spaced review; a simple weekly calendar and short self-tests after each lecture.",
"sections": [
{
"hAr": "جلسات قصيرة ثابتة",
"hEn": "Short, consistent sessions",
"pAr": "25 دقيقة من التركيز الكامل، ثم استراحة. 3 جلسات يومياً بانتظام تتغلب على سهرة واحدة قبل الامتحان. الثبات أهم من الكمية.",
"pEn": "25 minutes of full focus, then a break. Three sessions daily, consistently, beat one all-nighter before the exam. Consistency beats quantity."
},
{
"hAr": "اختبر نفسك، لا تعيد القراءة",
"hEn": "Test yourself, do not re-read",
"pAr": "أغلق الكتاب واسأل نفسك بصوت عالٍ، أو اكتب أسئلة قصيرة للمراجعة من محاضراتك. الاسترجاع النشط هو ما يثبّت المعلومة، وإعادة القراءة تعطي وهم الفهم فقط.",
"pEn": "Close the book and question yourself aloud, or write short review questions from your lectures. Active recall fixes knowledge; re-reading only gives an illusion of understanding."
},
{
"hAr": "اربط كل معلومة بمريض",
"hEn": "Tie every fact to a patient",
"pAr": "كلما تعلمت اختباراً سريرياً تخيّل مريضاً تحتاجه معه. الذاكرة تحفظ القصص والحالات أضعاف ما تحفظ القوائم المجردة.",
"pEn": "Whenever you learn a clinical test, imagine the patient you would use it with. Memory keeps stories and cases far better than abstract lists."
},
{
"hAr": "المذاكرة في موسم التدريب السريري",
"hEn": "Studying during clinical placement",
"pAr": "في أسابيع التدريب لا تملك ساعات طويلة، لكنك تملك حالات حقيقية. خصص 20 دقيقة مساءً لكتابة حالة واحدة رأيتها: الشكوى، الفحص، وما ستفعله مختلفاً غداً. سجل الحالات هذا يصبح أفضل مراجعة قبل الامتحان السريري.",
"pEn": "Placement weeks leave no long hours, but they give you real cases. Spend 20 minutes each evening writing up one case you saw: the complaint, the examination, and what you would do differently tomorrow. That case log becomes your best revision before the clinical exam."
},
{
"hAr": "النوم والحركة جزء من المذاكرة",
"hEn": "Sleep and movement are part of studying",
"pAr": "طالب علاج طبيعي يعرف أن الجسم يتعلم بالحركة والراحة، فطبّق على نفسك: نوم كافٍ قبل الامتحان أهم من ساعة مذاكرة إضافية، ومشية قصيرة بين الجلسات تثبّت ما قرأته. الاحتراق الدراسي ليس بطولة، بل إشارة لتعديل النظام.",
"pEn": "A physical therapy student knows the body learns through movement and rest, so apply it to yourself: enough sleep before an exam beats an extra hour of study, and a short walk between sessions consolidates what you read. Study burnout is not heroism; it is a signal to adjust the system."
}
]
}
],
faq: [
{
"qAr": "من يمكنه الانضمام إلى التجمع؟",
"qEn": "Who can join SPTS?",
"aAr": "طلاب العلاج الطبيعي في الجامعات السودانية، والطلاب السودانيون الذين يدرسون العلاج الطبيعي في الخارج. يُقدَّم الطلب إلكترونياً ويراجعه فريق سفراء جامعتك خلال 7 أيام عادةً، والعضوية مجانية.",
"aEn": "Physical therapy students at Sudanese universities and Sudanese students abroad. You apply online, your university ambassador team reviews it usually within 7 days, and membership is free.",
"keywords": "انضمام عضوية أهلية طالب جامعة خارج السودان join membership eligibility student university abroad", "keywordsAr": "انضمام عضوية أهلية طالب خارج", "keywordsEn": "join membership eligibility abroad"
},
{
"qAr": "هل توجد رسوم عضوية؟",
"qEn": "Is there a membership fee?",
"aAr": "العضوية مجانية تماماً، فالتجمع طلابي بلا تمويل ولا رسوم انضمام. بعض الفعاليات الحضورية قد تتطلب مساهمة صغيرة في تكاليف المكان أو المواد، وتُعلن بوضوح قبل فتح التسجيل.",
"aEn": "Membership is completely free: SPTS is an unfunded student gathering with no joining fee. Some in-person events may ask a small contribution toward venue or materials, always announced clearly before registration opens.",
"keywords": "رسوم مجاني مجانية تكلفة دفع مساهمة fee free cost payment contribution", "keywordsAr": "رسوم مجاني دفع مساهمة", "keywordsEn": "fee free cost payment"
},
{
"qAr": "هل التسجيل في الفعاليات يحتاج عضوية؟",
"qEn": "Do events require membership?",
"aAr": "التسجيل في الفعاليات للأعضاء المعتمدين، ويتم بضغطة واحدة من ملفهم الشخصي دون إعادة إدخال أي بيانات. الانضمام مجاني ويستغرق دقائق قليلة.",
"aEn": "Event registration is for approved members, who register in one tap from their profile with no data re-entry. Joining is free and takes a few minutes.",
"keywords": "فعاليات تسجيل ورشة ملتقى عضوية events registration workshop membership", "keywordsAr": "فعاليات تسجيل ورشة", "keywordsEn": "events registration workshop"
},
{
"qAr": "كيف أستعيد عضويتي على هاتف آخر؟",
"qEn": "How do I access my membership on another phone?",
"aAr": "سجّل الدخول بنفس البريد الإلكتروني الذي قدّمت به طلبك، وستجد رقم عضويتك وفعالياتك وأدلتك المحفوظة كما هي، دون طلب عضوية جديد. إن غيّرت بريدك، راسل بريد التجمع من بريدك القديم والجديد معاً لنقل حسابك.",
"aEn": "Sign in with the same email you applied with and your member number, events and saved guides will be there — no new application needed. If your email changed, write to the SPTS inbox from both addresses so your account can be moved.",
"keywords": "هاتف آخر جهاز بريد دخول حساب رقم عضوية phone device email sign in account member number", "keywordsAr": "هاتف جهاز بريد دخول حساب", "keywordsEn": "phone device email sign-in account"
},
{
"qAr": "متى تُجرى الانتخابات؟",
"qEn": "When are elections held?",
"aAr": "تُعلن الانتخابات رسمياً قبل موعدها بوقت كافٍ، مع فتح باب الترشح للأعضاء المعتمدين ونشر أسماء المرشحين، ثم يصوّت الأعضاء المعتمدون فقط باقتراع سري وتُعلن النتائج بعد الإغلاق.",
"aEn": "Elections are announced officially well in advance, with nominations open to approved members and candidate names published; only approved members then vote, by secret ballot, and results are announced after voting closes.",
"keywords": "انتخابات تصويت ترشح اقتراع سري نتائج elections vote nomination secret ballot results", "keywordsAr": "انتخابات تصويت ترشح اقتراع", "keywordsEn": "elections vote nomination ballot"
},
{
"qAr": "كيف أصبح سفيراً أو سفيرة لجامعتي؟",
"qEn": "How do I become my university's ambassador?",
"aAr": "ابدأ عضواً معتمداً ونشطاً في أنشطة جامعتك، ثم قدّم طلب سفير من صفحة الانضمام إلى اللجان أو راسل منسّق سفراء الجامعات عبر بريد التجمع. يراجع المنسّق الطلبات ويختار وفق النشاط والتفرغ، ويُدرَّب السفير الجديد على مراجعة العضوية بسرية وحياد قبل أن يبدأ.",
"aEn": "Start as an approved, active member at your university, then apply as an ambassador from the join-a-committee page or email the ambassadors coordinator. Selection weighs activity and availability, and new ambassadors are trained in confidential, impartial membership review before they begin.",
"keywords": "سفير سفيرة جامعة تمثيل ambassador university represent", "keywordsAr": "سفير سفيرة جامعة", "keywordsEn": "ambassador university"
},
{
"qAr": "كيف أقدّم على فرصة من لوحة الفرص؟",
"qEn": "How do I apply for an opportunity on the board?",
"aAr": "افتح الفرصة واقرأ شروط الأهلية والموعد النهائي، ثم قدّم لدى الجهة المنظمة نفسها؛ التجمع يجمع الفرص ويتحقق منها قبل النشر، لكنه لا يستقبل طلباتها ولا يضمن القبول. مكتب الشراكات يساعد الأعضاء في مراجعة خطابات الدافع والسير الذاتية.",
"aEn": "Open the opportunity, read the eligibility and deadline, then apply to the organiser itself; SPTS curates and checks listings before publishing but does not receive applications or guarantee acceptance. The Partnerships Office helps members review motivation letters and CVs.",
"keywords": "فرص منحة تدريب تقديم لوحة opportunities scholarship internship apply board", "keywordsAr": "فرص منحة تدريب تقديم", "keywordsEn": "opportunities scholarship internship apply"
},
{
"qAr": "كيف أتطوع أو أنضم إلى لجنة؟",
"qEn": "How do I volunteer or join a committee?",
"aAr": "الأعضاء المعتمدون يقدّمون طلب لجنة أو تطوع من صفحة الانضمام إلى اللجان، ويختارون مكتباً واحداً يناسب مهارتهم ووقتهم. يرد المكتب المعني عادة خلال أسبوعين، وتبدأ بمهمة واحدة واضحة قبل أي مسؤولية أكبر.",
"aEn": "Approved members apply for a committee or volunteering from the join-a-committee page, choosing one office that fits their skills and time. The office usually replies within two weeks, and you start with one clear task before any larger responsibility.",
"keywords": "تطوع لجنة مكتب انضمام volunteer committee office join", "keywordsAr": "تطوع لجنة مكتب", "keywordsEn": "volunteer committee office"
},
{
"qAr": "كيف أحفظ دليلاً لأقرأه لاحقاً؟",
"qEn": "How do I save a guide to read later?",
"aAr": "اضغط زر الحفظ في أي دليل، وستجده في قسم أدلتي المحفوظة داخل ملفك الشخصي على أي هاتف تسجّل الدخول منه. يمكنك إزالته في أي وقت، ولا يطّلع أحد غيرك على قائمتك.",
"aEn": "Tap the save button on any guide and you will find it under My saved guides in your profile, on any phone you sign in from. You can remove it at any time, and nobody else sees your list.",
"keywords": "حفظ دليل محفوظة قراءة لاحقاً save guide saved read later", "keywordsAr": "حفظ دليل محفوظة", "keywordsEn": "save guide saved"
},
{
"qAr": "كيف أصحّح بياناتي أو أطلب حذفها؟",
"qEn": "How do I correct my data or ask for it to be deleted?",
"aAr": "عدّل بياناتك من ملفك الشخصي في أي وقت، ورقم عضويتك لا يتغير. لطلب حذف حسابك وبياناتك نهائياً، راسل بريد التجمع من بريدك المسجل، وسنؤكد الحذف خلال 14 يوماً.",
"aEn": "Edit your details from your profile at any time; your member number does not change. To delete your account and data permanently, email the SPTS inbox from your registered email and we will confirm deletion within 14 days.",
"keywords": "بيانات تصحيح حذف خصوصية حساب data correct delete privacy account", "keywordsAr": "بيانات تصحيح حذف خصوصية", "keywordsEn": "data correct delete privacy"
},
{
"qAr": "هل التجمع جهة رسمية أو ينظّم مهنة العلاج الطبيعي؟",
"qEn": "Is SPTS an official body, or does it regulate the profession?",
"aAr": "التجمع تجمع طلابي ينظّم فيه الطلاب أنفسهم ويتعلمون معاً، ولا يدّعي صفة رسمية ولا ينظّم مهنة العلاج الطبيعي ولا يمنح تراخيص مزاولة. هدفه ربط الطلاب ودعم تعلمهم وتمثيل صوتهم الطلابي بمسؤولية.",
"aEn": "SPTS is a student gathering in which students organise themselves and learn together; it claims no official status, does not regulate the physical therapy profession, and does not license practitioners. Its purpose is connecting students, supporting their learning, and representing the student voice responsibly.",
"keywords": "رسمي تسجيل تنظيم مهنة ترخيص جهة official registered regulate profession licence", "keywordsAr": "رسمي تنظيم مهنة ترخيص", "keywordsEn": "official regulate profession licence"
},
{
"qAr": "كيف أتحقق من فرصة قبل التقديم عليها؟",
"qEn": "How do I verify an opportunity before applying?",
"aAr": "تحقق دائماً من الجهة المنظمة المذكورة في إعلان الفرصة: راجع موقعها الرسمي والموعد النهائي والمستندات المطلوبة، ولا تدفع مالاً لأي جهة تطلب رسوماً باسم التجمع، فالتجمع لا يطلب مالاً مقابل التقديم على الفرص. إن شككت في إعلان، راسل بريد التجمع قبل إرسال أي مستند.",
"aEn": "Always verify with the organiser named in the listing: check its official website, deadline, and required documents, and never pay anyone asking for fees in the name of SPTS, because SPTS never charges for applying to opportunities. If a listing looks doubtful, email the SPTS inbox before sending any document.",
"keywords": "تحقق فرصة نصب احتيال دفع رسوم verify opportunity scam fraud fees", "keywordsAr": "تحقق فرصة احتيال دفع", "keywordsEn": "verify opportunity scam fees"
}
],
documents: [
{ id:"bylaws", versionAr:"الإصدار 1.0 — ديسمبر 2026", versionEn:"Version 1.0 — December 2026", updatedAr:"آخر تحديث: ديسمبر 2026", updatedEn:"Last updated: December 2026", effectiveAr:"سارية من ديسمبر 2026", effectiveEn:"Effective from December 2026", dateAr:"الإصدار 1.0 — ديسمبر 2026", dateEn:"Version 1.0 — December 2026", titleAr:"اللائحة الأساسية للتجمع", titleEn:"SPTS Bylaws",
contentAr:["تجمع طلاب العلاج الطبيعي بالسودان تجمع طلابي ينظّم الطلاب أنفسهم من خلاله ويتعلمون معاً، ولا يدّعي صفة رسمية أو تنظيماً للمهنة.","يهدف التجمع إلى ربط طلاب العلاج الطبيعي في الجامعات السودانية، ودعم تعلمهم السريري والبحثي، وتمثيل صوتهم الطلابي بمسؤولية.","تتكون هياكل التجمع من المكتب التنفيذي والمكاتب المتخصصة (العضوية، البرامج والتدريب، الإعلام، البحث، الشراكات، المالية) وسفراء الجامعات، وتُدار القرارات بالتشاور والتصويت وفق هذه اللائحة.","العضوية مجانية ومفتوحة لطلاب العلاج الطبيعي، ويحتفظ كل عضو برقم عضوية ثابت. لا يُوقف عضو ولا تُرفض عضويته إلا بسبب واضح يُبلَّغ به، مع حق الرد والاعتراض أمام المكتب التنفيذي.","تُعدَّل هذه اللائحة باقتراح مكتوب وموافقة المكتب التنفيذي، ويُنشر كل تعديل برقم إصدار وتاريخ جديدين في صفحة الوثائق قبل العمل به."],
contentEn:["Sudanese Physical Therapy Students (SPTS) is a student gathering through which students organise themselves and learn together; it claims no official status and does not regulate the profession.","Its aims are to connect physical therapy students across Sudanese universities, support their clinical and research learning, and represent the student voice responsibly.","Its structures are the executive office, specialised offices (membership, programmes and training, media, research, partnerships, finance) and university ambassadors, and decisions are made by consultation and voting under these bylaws.","Membership is free and open to physical therapy students, and every member keeps a permanent member number. No member is suspended or refused without a clear stated reason, with a right to respond and appeal to the executive office.","These bylaws are amended by written proposal with executive-office approval, and every amendment is published with a new version number and date on the documents page before it takes effect."] },
{ id:"internal", versionAr:"الإصدار 1.0 — ديسمبر 2026", versionEn:"Version 1.0 — December 2026", updatedAr:"آخر تحديث: ديسمبر 2026", updatedEn:"Last updated: December 2026", effectiveAr:"سارية من ديسمبر 2026", effectiveEn:"Effective from December 2026", dateAr:"الإصدار 1.0 — ديسمبر 2026", dateEn:"Version 1.0 — December 2026", titleAr:"النظام الداخلي وعضوية التجمع", titleEn:"Internal System & Membership",
contentAr:["العضوية مفتوحة لطلاب العلاج الطبيعي في الجامعات السودانية وللطلاب السودانيين الذين يدرسون العلاج الطبيعي في الخارج، وتُقبل الطلبات بعد مراجعتها من سفير الجامعة أو مكتب العضوية.","يحصل العضو المقبول على رقم عضوية ثابت لا يتغير بتغير الهاتف أو السنة الدراسية، ويستخدمه في الفعاليات والانتخابات.","تُستخدم بيانات العضو لأغراض العضوية والتواصل فقط، ولا تُشارك مع أي جهة خارجية دون موافقته، وله حق تصحيح بياناته أو طلب حذفها، ويُؤكَّد الحذف خلال 14 يوماً.","يشارك العضو في الفعاليات واللجان والانتخابات بحسب حالته المعتمدة، ويلتزم باحترام زملائه وبصدق بياناته، ويحدّث جامعته وسنته الدراسية عند تغيرهما."],
contentEn:["Membership is open to physical therapy students at Sudanese universities and to Sudanese physical therapy students abroad; applications are accepted after review by the university ambassador or the membership office.","An accepted member receives a permanent member number that does not change with phone or academic year, used for events and elections.","Member data is used only for membership and communication and is never shared externally without consent; members may correct their data or request its deletion, confirmed within 14 days.","Members take part in events, committees and elections according to their approved status, treat fellow students with respect, keep their data truthful, and update their university and academic year when these change."] },
{ id:"elections-rules", versionAr:"الإصدار 1.0 — ديسمبر 2026", versionEn:"Version 1.0 — December 2026", updatedAr:"آخر تحديث: ديسمبر 2026", updatedEn:"Last updated: December 2026", effectiveAr:"سارية من ديسمبر 2026", effectiveEn:"Effective from December 2026", dateAr:"الإصدار 1.0 — ديسمبر 2026", dateEn:"Version 1.0 — December 2026", titleAr:"لائحة الانتخابات والاقتراع", titleEn:"Elections & Voting Rules",
contentAr:["تُعلن الانتخابات رسمياً قبل موعدها بوقت كافٍ، مع نشر المناصب المفتوحة وقواعد الترشح والتصويت والنصاب وحسم التعادل قبل فتح باب الترشح.","خطوات الترشح: يقدّم العضو المعتمد طلب ترشحه للمنصب الذي يريده مع تعريف قصير بنفسه وخطته، وتراجع لجنة الانتخابات أهليته، ثم تُنشر قائمة المرشحين النهائية قبل التصويت بوقت كافٍ ليتعرف عليهم الأعضاء.","أهلية المرشح: عضو معتمد ونشط في التجمع، طالب علاج طبيعي حالي، ولم يسبق إيقاف عضويته لمخالفة اللائحة. لا يترشح العضو لأكثر من منصب واحد في الدورة نفسها.","يصوّت الأعضاء المعتمدون فقط، بصوت واحد لكل عضو وباقتراع سري: يُسجَّل أن العضو شارك في التصويت دون ربط هويته باختياره، وتُفصل سجلات المشاركة عن أوراق الاقتراع، ولا يمكن تكرار التصويت.","تُعلن النتائج بعد إغلاق التصويت بعدد الناخبين المؤهلين والأصوات المدلى بها ونسبة المشاركة وأصوات كل مرشح، دون كشف اختيار أي عضو، ويحق لأي مرشح الاعتراض كتابة خلال 7 أيام من الإعلان.","تُحفظ نتائج كل دورة في أرشيف الانتخابات على الموقع: تاريخ الانتخابات والمناصب والمرشحون والفائزون ونسبة المشاركة، لتبقى ذاكرة التجمع موثقة للأعضاء الجدد."],
contentEn:["Elections are announced officially well in advance, with the open positions and the candidacy, voting, quorum and tie-breaking rules published before nominations open.","Nomination steps: an approved member submits a candidacy for the position they want, with a short introduction and plan; the elections committee checks eligibility, and the final candidate list is published well before voting so members can get to know them.","Candidate eligibility: an approved, active SPTS member and current physical therapy student whose membership has never been suspended for a bylaw breach. A member may stand for only one position in the same cycle.","Only approved members vote, one vote per member by secret ballot: participation is recorded without linking identity to choice, participation records are kept separate from ballots, and voting cannot be repeated.","Results are announced after voting closes, with eligible voters, votes cast, turnout and votes per candidate, without revealing any member's choice; any candidate may appeal in writing within 7 days of the announcement.","Each cycle's result is kept in the elections archive on the website — election date, positions, candidates, winners and turnout — so the gathering's memory stays documented for new members."] },
{ id:"ambassadors", versionAr:"الإصدار 1.0 — ديسمبر 2026", versionEn:"Version 1.0 — December 2026", updatedAr:"آخر تحديث: ديسمبر 2026", updatedEn:"Last updated: December 2026", effectiveAr:"سارية من ديسمبر 2026", effectiveEn:"Effective from December 2026", dateAr:"الإصدار 1.0 — ديسمبر 2026", dateEn:"Version 1.0 — December 2026", titleAr:"ميثاق سفراء الجامعات", titleEn:"University Ambassadors Charter",
contentAr:["سفير الجامعة هو حلقة الوصل بين طلاب جامعته والتجمع: يعرّف بالتجمع، ويراجع طلبات العضوية، وينظم الأنشطة المحلية.","يلتزم السفير بالحياد في مراجعة الطلبات، وحماية بيانات الطلاب، ورفع تقارير دورية لمنسّق السفراء.","يُختار السفراء من الأعضاء النشطين، وتُجدّد مهامهم كل دورة وفق أدائهم وتفرغهم.","لا يطلب السفير مالاً من الطلاب ولا يعد بقبول عضوية أو فرصة، ويبلّغ منسّق السفراء عن أي إساءة لاسم التجمع في جامعته."],
contentEn:["A university ambassador links their university's students with SPTS: introducing the gathering, reviewing membership applications and organising local activities.","Ambassadors act impartially in reviews, protect student data and report regularly to the ambassadors coordinator.","Ambassadors are chosen from active members and renewed each term based on performance and availability.","Ambassadors never ask students for money and never promise membership or opportunity acceptance, and they report any misuse of the SPTS name at their university to the ambassadors coordinator."] },
{ id:"privacy", versionAr:"الإصدار 1.0 — ديسمبر 2026", versionEn:"Version 1.0 — December 2026", updatedAr:"آخر تحديث: ديسمبر 2026", updatedEn:"Last updated: December 2026", effectiveAr:"سارية من ديسمبر 2026", effectiveEn:"Effective from December 2026", dateAr:"الإصدار 1.0 — ديسمبر 2026", dateEn:"Version 1.0 — December 2026", titleAr:"سياسة الخصوصية", titleEn:"Privacy Policy",
contentAr:["ما نجمعه: الاسم والجامعة والسنة الدراسية ورقم الهاتف والبريد الإلكتروني عند طلب العضوية، وتسجيلاتك في الفعاليات، وطلبات اللجان والتطوع، وبريد النشرة إن اشتركت فيها.","لماذا نجمعه: لمراجعة طلب العضوية وإصدار رقم العضوية، وتنظيم الفعاليات والانتخابات، والتواصل معك بشأن عضويتك وأنشطتك فقط. لا نبيع بياناتك ولا نشاركها مع أي جهة خارجية دون موافقتك.","كم نحتفظ به: طوال عضويتك النشطة. إذا طلبت حذف حسابك حُذفت بياناتك الشخصية، ويُؤكَّد الحذف خلال 14 يوماً، ولا يبقى إلا سجلات مجمعة بلا أسماء لأغراض إحصائية.","حقوقك: تصحيح بياناتك من ملفك الشخصي في أي وقت، وطلب نسخة منها أو حذفها نهائياً بمراسلة بريد التجمع من بريدك المسجل، وسنرد ونؤكد التنفيذ خلال 14 يوماً.","التخزين المحلي وملفات الارتباط: يحفظ الموقع على جهازك لغتك المفضلة وحالة تسجيل دخولك وأدلتك المحفوظة ليعمل بسلاسة على هاتفك، ولا نستخدم أدوات تتبع إعلانية.","الصور: لا ننشر صورة يظهر فيها طالب بوضوح إلا بإذنه، ويمكنك طلب إزالة أي صورة تظهر فيها بمراسلة بريد التجمع.","التواصل: لأي سؤال عن بياناتك راسل spts.sudan@gmail.com وسنرد خلال أيام عمل قليلة."],
contentEn:["What we collect: your name, university, academic year, phone number and email when you apply for membership, plus your event registrations, committee and volunteering applications, and your newsletter email if you subscribe.","Why we collect it: to review membership applications and issue member numbers, organise events and elections, and contact you about your membership and activities only. We never sell your data or share it externally without your consent.","How long we keep it: for as long as your membership is active. If you ask to delete your account, your personal data is deleted and deletion is confirmed within 14 days; only anonymised aggregate records remain for statistics.","Your rights: correct your data from your profile at any time, and request a copy or permanent deletion by emailing the SPTS inbox from your registered email; we reply and confirm completion within 14 days.","Local storage and cookies: the site stores your preferred language, sign-in state and saved guides on your device so it works smoothly on your phone; we use no advertising trackers.","Photos: we never publish a photo in which a student is clearly identifiable without their permission, and you may ask for any photo of you to be removed by emailing the SPTS inbox.","Contact: for any question about your data, email spts.sudan@gmail.com and we will reply within a few working days."] },
{ id:"terms", versionAr:"الإصدار 1.0 — ديسمبر 2026", versionEn:"Version 1.0 — December 2026", updatedAr:"آخر تحديث: ديسمبر 2026", updatedEn:"Last updated: December 2026", effectiveAr:"سارية من ديسمبر 2026", effectiveEn:"Effective from December 2026", dateAr:"الإصدار 1.0 — ديسمبر 2026", dateEn:"Version 1.0 — December 2026", titleAr:"شروط الاستخدام", titleEn:"Terms of Use",
contentAr:["باستخدامك موقع التجمع فأنت توافق على لائحته الأساسية وعلى هذه الشروط. التجمع تجمع طلابي لا يدّعي صفة رسمية ولا ينظّم مهنة العلاج الطبيعي، ومحتوى الموقع تعليمي وتنظيمي للطلاب.","العضوية للطلاب فقط، وتلتزم بأن تكون بياناتك صحيحة ومحدثة، وأن تحترم زملاءك الطلاب في الفعاليات والأنشطة والمساحات المشتركة.","لا يجوز استخدام اسم التجمع أو شعاره لجمع مال أو وعد بقبول في عضوية أو فرصة أو منحة. الفرص المنشورة على اللوحة تقدَّم لدى الجهات المنظمة نفسها، والتجمع لا يضمن القبول فيها.","قد تتطلب بعض الفعاليات الحضورية مساهمة صغيرة في تكاليف المكان أو المواد، وتُعلن بوضوح قبل فتح التسجيل، والعضوية نفسها مجانية دائماً.","يحق للمكتب التنفيذي إيقاف عضوية من يخالف اللائحة بعد إشعاره ومنحه فرصة للرد، وله حق الاعتراض كتابة خلال 14 يوماً.","قد نحدّث هذه الشروط عند الحاجة، ويُنشر كل تحديث برقم إصدار وتاريخ جديدين في صفحة الوثائق."],
contentEn:["By using the SPTS website you agree to its bylaws and these terms. SPTS is a student gathering that claims no official status and does not regulate the physical therapy profession; site content is educational and organisational for students.","Membership is for students only; you agree to keep your data accurate and up to date and to respect fellow students at events, activities and shared spaces.","The SPTS name and logo must never be used to collect money or promise acceptance into membership, an opportunity or a scholarship. Opportunities on the board are applied for with the organisers themselves, and SPTS does not guarantee acceptance.","Some in-person events may ask a small contribution toward venue or materials, always announced clearly before registration opens; membership itself is always free.","The executive office may suspend membership for bylaw breaches after notice and an opportunity to respond, with a right to appeal in writing within 14 days.","We may update these terms when needed; every update is published with a new version number and date on the documents page."] },
],
opportunities: [
{ id:"postgrad-scholarship", type:"scholarship", deadline:"2027-02-28", deadlineAr:"28 فبراير 2027", deadlineEn:"28 February 2027",
titleAr:"منحة دراسات عليا كاملة لخريجي العلاج الطبيعي", titleEn:"Fully funded postgraduate scholarship for physical therapy graduates",
orgAr:"برنامج النيل للمنح الصحية الإقليمية", orgEn:"Nile Regional Health Scholarships Programme",
locationAr:"خارج السودان — دراسة حضورية", locationEn:"Outside Sudan — in-person study",
fundingAr:"رسوم وسكن ومعيشة", fundingEn:"Tuition, housing and living costs",
eligibilityAr:"خريج علاج طبيعي أو طالب سنة أخيرة، تقدير جيد جداً فأعلى، وإنجليزية بمستوى أكاديمي",
eligibilityEn:"Physical therapy graduate or final-year student, very good grade or above, academic-level English",
applyHowAr:"التقديم عبر بوابة برنامج المنح، ويراجع مكتب الشراكات خطاب دافعك قبل الإرسال إن راسلته قبل الموعد بأسبوعين.", applyHowEn:"Apply through the scholarship programme portal; the Partnerships Office will review your motivation letter if you write at least two weeks before the deadline.",
docsAr:["شهادة البكالوريوس وكشف الدرجات","خطاب دافع يوضح خطتك بعد العودة للسودان","خطابا توصية أكاديمية","إثبات مستوى اللغة الإنجليزية","سيرة ذاتية محدثة"], docsEn:["Bachelor degree certificate and transcript","Motivation letter explaining your plan after returning to Sudan","Two academic recommendation letters","Proof of English proficiency","Updated CV"],
summaryAr:"منحة ماجستير كاملة للخريجين السودانيين، مع التزام بالعودة للعمل في السودان.", summaryEn:"A fully funded master's for Sudanese graduates, with a return-to-Sudan commitment.",
bodyAr:"منحة ماجستير في التأهيل أو الصحة العامة للخريجين السودانيين، مع التزام بالعودة للعمل في السودان بعد التخرج. يساعد مكتب الشراكات الأعضاء في مراجعة خطاب الدافع قبل الإرسال.",
bodyEn:"A master's scholarship in rehabilitation or public health for Sudanese graduates, with a commitment to return and work in Sudan. The Partnerships Office helps members review motivation letters before submission." },
{ id:"books-grant", type:"scholarship", deadline:"2027-01-31", deadlineAr:"31 يناير 2027", deadlineEn:"31 January 2027",
titleAr:"منحة كتب وأدوات سريرية للطلاب", titleEn:"Books and clinical-tools grant for students",
orgAr:"صندوق سند الطالب للكتب والأدوات", orgEn:"Sanad Student Books & Tools Fund",
locationAr:"داخل السودان", locationEn:"Inside Sudan",
fundingAr:"كتب وأدوات قياس أساسية", fundingEn:"Books and basic measurement tools",
eligibilityAr:"طالب علاج طبيعي حالي في جامعة سودانية، مع إثبات صفة طالب عبر سفير الجامعة",
eligibilityEn:"Current physical therapy student at a Sudanese university, student status confirmed by the university ambassador",
applyHowAr:"قدّم عبر سفير جامعتك، الذي يؤكد صفة الطالب ويرفع الطلبات دفعة واحدة.", applyHowEn:"Apply through your university ambassador, who confirms student status and submits applications together.",
docsAr:["إثبات صفة طالب من الجامعة أو سفيرها","قائمة الكتب والأدوات التي تحتاجها","رقم عضويتك في التجمع إن كنت عضواً"], docsEn:["Proof of student status from your university or ambassador","List of the books and tools you need","Your SPTS member number if you are a member"],
summaryAr:"كتب وأدوات قياس أساسية للطلاب الذين تعيقهم التكلفة.", summaryEn:"Core books and measurement tools for students held back by cost.",
bodyAr:"دعم عيني يشمل مراجع أساسية وأدوات قياس سريرية للطلاب الذين تعيقهم التكلفة عن امتلاكها. الأولوية لطلاب السنوات السريرية والجامعات البعيدة عن العاصمة.",
bodyEn:"In-kind support covering core textbooks and clinical measurement tools for students held back by cost. Priority goes to clinical-year students and universities far from the capital." },
{ id:"rehab-internship", type:"internship", deadline:"2027-03-15", deadlineAr:"15 مارس 2027", deadlineEn:"15 March 2027",
titleAr:"تدريب صيفي في مركز تأهيل", titleEn:"Summer internship at a rehabilitation centre",
orgAr:"مركز الخرطوم الجامعي للتأهيل", orgEn:"Khartoum University Rehabilitation Centre",
locationAr:"الخرطوم — حضوري", locationEn:"Khartoum — in person",
fundingAr:"تدريب بإشراف ممارسين", fundingEn:"Supervised clinical training",
eligibilityAr:"طلاب السنتين الرابعة والخامسة، وعضوية معتمدة في التجمع",
eligibilityEn:"Fourth- and fifth-year students with approved SPTS membership",
applyHowAr:"قدّم من حساب عضويتك في التجمع، وتُوزع المقاعد بين الجامعات بالتناوب.", applyHowEn:"Apply from your SPTS member account; seats rotate between universities.",
docsAr:["رقم عضويتك المعتمد في التجمع","سيرة ذاتية من صفحة واحدة","خطاب قصير: لماذا هذا التدريب؟"], docsEn:["Your approved SPTS member number","One-page CV","Short letter: why this internship?"],
summaryAr:"6 أسابيع تدريب سريري مشرف في التأهيل العضلي الهيكلي والعصبي.", summaryEn:"6 weeks of supervised musculoskeletal and neuro rehabilitation training.",
bodyAr:"6 أسابيع تدريب سريري بإشراف ممارسين في التأهيل العضلي الهيكلي والعصبي، مع سجل حالات وتقييم ختامي. المقاعد محدودة وتُوزع بين الجامعات بالتناوب.",
bodyEn:"6 weeks of supervised clinical training in musculoskeletal and neuro rehabilitation, with a case log and final assessment. Seats are limited and rotate between universities." },
{ id:"online-clinical-course", type:"training", deadline:"2027-01-20", deadlineAr:"20 يناير 2027", deadlineEn:"20 January 2027",
titleAr:"دورة سريرية افتراضية: آلام أسفل الظهر", titleEn:"Online clinical course: low back pain",
orgAr:"منصة صحتي للتعليم الصحي المفتوح", orgEn:"Sihhati Open Health Education Platform",
locationAr:"عبر الإنترنت — ذاتي الوتيرة", locationEn:"Online — self-paced",
fundingAr:"مجانية مع شهادة إتمام", fundingEn:"Free, with completion certificate",
eligibilityAr:"جميع طلاب العلاج الطبيعي، دون شروط سنة دراسية",
eligibilityEn:"All physical therapy students, any academic year",
applyHowAr:"سجّل مباشرة في المنصة التعليمية، وشارك شهادة الإتمام مع مكتب البرامج لتسجيلها في ملفك.", applyHowEn:"Register directly on the learning platform and share your completion certificate with the Programmes Office for your record.",
docsAr:["بريد إلكتروني للتسجيل في المنصة","لا مستندات أخرى — التسجيل مباشر ومجاني"], docsEn:["An email address to register on the platform","No other documents — registration is direct and free"],
summaryAr:"دورة مجانية قصيرة في آلام أسفل الظهر، تُنهى في نحو 4 ساعات.", summaryEn:"A short free low-back-pain course, finished in about 4 hours.",
bodyAr:"دورة قصيرة في تقييم آلام أسفل الظهر والعلامات الخطرة والتمارين العلاجية وفق أحدث الأدلة، تناسب المذاكرة بجانب التدريب السريري وتُنهى في نحو 4 ساعات.",
bodyEn:"A short course on assessing low back pain, red flags and therapeutic exercise following current evidence; it fits around clinical placement and takes about 4 hours." },
{ id:"research-methods-training", type:"training", deadline:"2027-02-10", deadlineAr:"10 فبراير 2027", deadlineEn:"10 February 2027",
titleAr:"تدريب منهجية البحث للطلاب", titleEn:"Research-methods training for students",
orgAr:"مكتب البحث العلمي بالتجمع مع أساتذة متطوعين", orgEn:"SPTS Research Office with volunteer lecturers",
locationAr:"مدمج — الخرطوم وعبر الإنترنت", locationEn:"Hybrid — Khartoum and online",
fundingAr:"مجاني للأعضاء", fundingEn:"Free for members",
eligibilityAr:"أعضاء معتمدون لديهم فكرة بحث أو مشروع تخرج قيد الإعداد",
eligibilityEn:"Approved members with a research idea or graduation project in preparation",
applyHowAr:"سجّل من حساب عضويتك، وأرفق فكرة بحثك في سطرين عند التسجيل.", applyHowEn:"Register from your member account and attach your research idea in two lines.",
docsAr:["فكرة بحثك في سطرين عند التسجيل","رقم عضويتك المعتمد في التجمع"], docsEn:["Your research idea in two lines when registering","Your approved SPTS member number"],
summaryAr:"4 جلسات عملية تخرج منها بخطة بحث من صفحة واحدة.", summaryEn:"4 practical sessions ending with a one-page research plan.",
bodyAr:"4 جلسات عملية: صياغة السؤال، مراجعة الأدبيات، تصميم الدراسة، وكتابة الملصق العلمي. يخرج كل مشارك بخطة بحث من صفحة واحدة جاهزة للعرض على مشرفه.",
bodyEn:"4 practical sessions: framing the question, literature review, study design and writing the scientific poster. Each participant leaves with a one-page research plan ready for their supervisor." },
{ id:"student-research-grant", type:"research", deadline:"2027-03-01", deadlineAr:"1 مارس 2027", deadlineEn:"1 March 2027",
titleAr:"منحة بحث طلابي صغيرة", titleEn:"Small student research grant",
orgAr:"صندوق بذرة للبحث الطلابي", orgEn:"Bazra Student Research Fund",
locationAr:"داخل السودان", locationEn:"Inside Sudan",
fundingAr:"تغطية تكاليف جمع البيانات والطباعة", fundingEn:"Covers data-collection and printing costs",
eligibilityAr:"فريق من 2 إلى 5 طلاب، بمشرف أكاديمي، وموافقة أخلاقية قبل جمع البيانات",
eligibilityEn:"A team of 2 to 5 students with an academic supervisor and ethics approval before data collection",
applyHowAr:"قدّم مقترحاً من صفحتين باسم الفريق والمشرف عبر بريد التجمع، قبل الموعد النهائي.", applyHowEn:"Submit a two-page proposal in the team's and supervisor's names via the SPTS inbox before the deadline.",
docsAr:["مقترح بحث من صفحتين: السؤال والمنهجية والميزانية","اسم المشرف الأكاديمي وموافقته","خطة للحصول على الموافقة الأخلاقية قبل جمع البيانات","أسماء أعضاء الفريق وأرقام عضويتهم"], docsEn:["Two-page research proposal: question, methodology and budget","Academic supervisor name and approval","Plan for ethics approval before data collection","Team members names and member numbers"],
summaryAr:"تمويل صغير لمشروع بحث طلابي، يُصرف على مراحل.", summaryEn:"Small staged funding for a student research project.",
bodyAr:"تمويل صغير لمشاريع بحث طلابية في العلاج الطبيعي وصحة المجتمع، يُصرف على مراحل مرتبطة بتقارير تقدم. تُعرض النتائج في ملتقى التجمع ومسابقة الملصقات العلمية.",
bodyEn:"Small funding for student research projects in physical therapy and community health, released in stages against progress reports. Results are presented at the SPTS forum and poster competition." },
],
voices: [
{ nameAr:"هبة محمد عثمان", nameEn:"Hiba Mohamed Osman", uniAr:"جامعة دنقلا", uniEn:"University of Dongola", yearAr:"السنة الثالثة", yearEn:"Third year", color:"teal",
quoteAr:"كنت أظن أن الأنشطة الطلابية للعاصمة فقط. سفيرة جامعتنا ربطتنا بورش افتراضية وبطلاب من ولايات أخرى، وصار عندي زملاء أذاكر معهم من خارج جامعتي.",
quoteEn:"I thought student activities were only for the capital. Our ambassador connected us to virtual workshops and students in other states, and now I study with peers beyond my own university." },
{ nameAr:"عمر فاروق إبراهيم", nameEn:"Omar Farouk Ibrahim", uniAr:"جامعة القضارف", uniEn:"University of Gedaref", yearAr:"السنة الرابعة", yearEn:"Fourth year", color:"gold",
quoteAr:"حملة صحة المجتمع كانت أول مرة أشرح فيها تمارين آلام الظهر لأهالي حيّنا بلغة بسيطة. تعلمت في يوم ميداني واحد ما لم تعلمنيه محاضرات كثيرة عن التواصل مع الناس.",
quoteEn:"The community-health campaign was my first time explaining back-pain exercises to neighbours in plain language. One field day taught me more about communicating with people than many lectures." },
{ nameAr:"آمنة إسحاق محمد", nameEn:"Amna Ishaq Mohamed", uniAr:"جامعة نيالا", uniEn:"University of Nyala", yearAr:"السنة الثالثة", yearEn:"Third year", color:"coral",
quoteAr:"دليل بدايتك في العلاج الطبيعي غيّر طريقة مذاكرتي: صرت أدرس بالحالات لا بالحفظ، ودرجاتي في المواد السريرية تحسنت فعلاً في فصل واحد.",
quoteEn:"The starting-out guide changed how I study: I now learn by cases, not memorisation, and my clinical marks genuinely improved within one term." },
{ nameAr:"ليان سامر حسن", nameEn:"Layan Samer Hassan", uniAr:"طالبة سودانية في الخارج", uniEn:"Sudanese student abroad", yearAr:"السنة الرابعة", yearEn:"Fourth year", color:"blue",
quoteAr:"أدرس خارج السودان، لكن التجمع أبقاني قريبة من زملائي في الداخل. لقاءات الطلاب في الخارج عرّفتني بخطوات المعادلة والترخيص قبل أن أحتاجها بوقت طويل.",
quoteEn:"I study outside Sudan, but SPTS kept me close to colleagues at home. The students-abroad meetups showed me equivalency and licensing steps long before I need them." },
],
impact: [
{ value:12, labelAr:"جامعة سودانية ممثّلة", labelEn:"Sudanese universities represented",
noteAr:"12 جامعة داخل السودان، وفريق ثالث عشر للطلاب السودانيين في الخارج", noteEn:"12 universities in Sudan, plus a 13th team for Sudanese students abroad" },
{ value:8, labelAr:"فعالية في موسم 2026–2027", labelEn:"Events in the 2026–2027 season",
noteAr:"ورش سريرية وبحثية وحملات صحة مجتمع", noteEn:"Clinical and research workshops and community-health campaigns" },
{ value:6, labelAr:"أدلة عملية منشورة", labelEn:"Practical guides published",
noteAr:"في الدراسة والبحث والمهارات السريرية والمهنة", noteEn:"On study, research, clinical skills and careers" },
{ value:13, labelAr:"فريق سفراء: 12 جامعة + الخارج", labelEn:"Ambassador teams: 12 universities + abroad",
noteAr:"12 فريقاً في جامعات سودانية، يضاف إليها فريق للطلاب السودانيين في الخارج", noteEn:"12 teams at Sudanese universities, plus one team for Sudanese students abroad" },
],
committees: [
{ id:"membership", nameAr:"لجنة العضوية", nameEn:"Membership Committee", seatsOpen:3,
descAr:"مراجعة طلبات العضوية مع سفراء الجامعات والرد على استفسارات الطلاب الجدد.",
descEn:"Reviewing membership applications with university ambassadors and answering new students' questions.",
skillsAr:"دقة، سرية، وحسن تواصل", skillsEn:"Accuracy, confidentiality and clear communication" },
{ id:"programmes", nameAr:"لجنة البرامج والتدريب", nameEn:"Programmes & Training Committee", seatsOpen:4,
descAr:"تخطيط الورش والملتقيات وتنظيم التسجيل والحضور وتقييم الفعاليات بعد انتهائها.",
descEn:"Planning workshops and forums, organising registration and attendance, and evaluating events afterwards.",
skillsAr:"تنظيم، التزام بالمواعيد، وعمل جماعي", skillsEn:"Organisation, reliability and teamwork" },
{ id:"media", nameAr:"لجنة المكتب الإعلامي", nameEn:"Media Office Committee", seatsOpen:4,
descAr:"كتابة الأخبار وتغطية الفعاليات وتصميم المحتوى التعليمي وإدارة حسابات التجمع.",
descEn:"Writing news, covering events, designing educational content and running SPTS accounts.",
skillsAr:"كتابة عربية وإنجليزية، تصميم، أو تصوير", skillsEn:"Arabic and English writing, design, or photography" },
{ id:"research", nameAr:"لجنة البحث العلمي", nameEn:"Research Committee", seatsOpen:3,
descAr:"لقاءات قراءة الأبحاث وورش مهارات البحث وتنظيم مسابقة الملصقات العلمية.",
descEn:"Journal clubs, research-skills workshops and organising the scientific poster competition.",
skillsAr:"اهتمام بالبحث وقراءة الدراسات", skillsEn:"Interest in research and reading studies" },
{ id:"partnerships", nameAr:"لجنة الشراكات", nameEn:"Partnerships Committee", seatsOpen:2,
descAr:"التواصل مع المجموعات الطلابية والجهات التعليمية داخل السودان وخارجه ومتابعة الفرص.",
descEn:"Liaising with student groups and educational institutions in Sudan and abroad, and following up opportunities.",
skillsAr:"تواصل مهني وكتابة رسائل رسمية", skillsEn:"Professional communication and formal writing" },
{ id:"community", nameAr:"لجنة صحة المجتمع", nameEn:"Community Health Committee", seatsOpen:5,
descAr:"تصميم حملات التوعية والفحص المجتمعي وتنسيق فرق المتطوعين في الولايات.",
descEn:"Designing awareness and community-screening campaigns and coordinating volunteer teams across states.",
skillsAr:"حب العمل الميداني وتبسيط المعلومة الصحية", skillsEn:"Love of fieldwork and explaining health simply" },
],
partnershipTypes: [
{ id:"student-groups", titleAr:"المجموعات والروابط الطلابية", titleEn:"Student groups & societies",
bodyAr:"مجموعات طلاب العلاج الطبيعي والمهن الصحية داخل السودان وخارجه: تبادل خبرات، لقاءات مشتركة، وربط الطلاب ببعضهم دون ادعاء تمثيل أي جهة أخرى.",
bodyEn:"Physical therapy and health-profession student groups in Sudan and abroad: shared experience, joint meetups, and connecting students — without claiming to represent anyone else." },
{ id:"universities", titleAr:"الجامعات والكليات", titleEn:"Universities & faculties",
bodyAr:"كليات وأقسام العلاج الطبيعي: ورش وملتقيات طلابية، تعريف بالتجمع، وتنسيق أنشطة تخدم الطلاب بالتنسيق مع إدارة الكلية، لا بدلاً عنها.",
bodyEn:"Physical therapy faculties and departments: student workshops and forums, introducing SPTS, and coordinating student activities with faculty administration, never instead of it." },
{ id:"ngos", titleAr:"المنظمات والمبادرات المجتمعية", titleEn:"NGOs & community initiatives",
bodyAr:"منظمات ومبادرات صحة المجتمع والتأهيل: حملات توعية وفحص مجتمعي يقودها طلاب بإشراف مناسب، وفرص تطوع وتدريب واضحة الشروط للطلاب.",
bodyEn:"Community-health and rehabilitation NGOs and initiatives: student-led awareness and screening campaigns with suitable supervision, and volunteering or training opportunities with clear terms." },
{ id:"professional", titleAr:"الجهات المهنية والممارسون", titleEn:"Professional bodies & practitioners",
bodyAr:"جمعيات مهنية وممارسون وخبراء: محاضرات وإرشاد مهني وفرص تدريب وبحث للطلاب. نتعلم منهم ونعبّر عن صوت الطلاب، ولا ننظّم المهنة ولا نصدر تراخيص.",
bodyEn:"Professional associations, practitioners and experts: lectures, career mentoring, and training or research opportunities for students. We learn from them and voice students; we do not regulate the profession or issue licences." },
],
partnershipProcess: [
{ step:1, titleAr:"عرّفوا بجهتكم", titleEn:"Introduce your organisation",
bodyAr:"راسلوا بريد التجمع باسم الجهة وطبيعتها وبلدها، وما تقترحونه باختصار، واسم شخص للتواصل.",
bodyEn:"Email the SPTS inbox with your organisation's name, type and country, a brief proposal, and a named contact person." },
{ step:2, titleAr:"نناقش ملاءمة التعاون", titleEn:"We discuss fit",
bodyAr:"يراجع مكتب الشراكات الرسالة ويرد عبر البريد نفسه، وقد يقترح لقاءً تعريفياً قصيراً لتوضيح الحجم والصلاحيات والتوقعات من الطرفين.",
bodyEn:"The Partnerships Office reviews your message and replies by email, and may suggest a short introductory call to clarify scale, authority and expectations on both sides." },
{ step:3, titleAr:"نبدأ صغيراً ونوثّق", titleEn:"Start small, in writing",
bodyAr:"نبدأ بنشاط واحد محدد الهدف والموعد والمسؤوليات، ونوثّق الاتفاق كتابة قبل أي إعلان، ثم نقيّم معاً قبل أي توسّع.",
bodyEn:"We start with one activity with a clear aim, date and responsibilities, put the agreement in writing before any announcement, then review together before expanding." },
],
social: [
{ id:"instagram", labelAr:"إنستغرام", labelEn:"Instagram", handle:"@spts.sudan", url:"https://instagram.com/spts.sudan",
descAr:"أخبار الفعاليات والفرص والأدلة. تحقق من الاسم والشعار واسم الحساب @spts.sudan قبل المتابعة", descEn:"Event, opportunity and guide news. Verify the name, logo and handle @spts.sudan before following" },
{ id:"facebook", labelAr:"فيسبوك", labelEn:"Facebook", handle:"SPTS Sudan", url:"https://facebook.com/spts.sudan",
descAr:"الإعلانات وتغطية الأنشطة. تحقق من الاسم والشعار وعنوان الصفحة spts.sudan قبل المتابعة", descEn:"Announcements and activity coverage. Verify the name, logo and page address spts.sudan before following" },
{ id:"youtube", labelAr:"يوتيوب", labelEn:"YouTube", handle:"@spts.sudan", url:"https://youtube.com/@spts.sudan",
descAr:"تسجيلات الورش والمحاضرات. تحقق من الاسم والشعار واسم القناة @spts.sudan قبل الاشتراك", descEn:"Workshop and lecture recordings. Verify the name, logo and channel handle @spts.sudan before subscribing" },
{ id:"whatsapp", status:"soon", labelAr:"واتساب قريباً", labelEn:"WhatsApp soon", handle:"قريباً", url:"",
descAr:"لم تُطلق بعد؛ سنعلن الرابط الرسمي هنا عند إطلاقها، فاحذر القنوات المدّعية", descEn:"Not launched yet; the official link will be announced here — beware impostor channels" },
{ id:"email", labelAr:"البريد", labelEn:"Email", handle:"spts.sudan@gmail.com", url:"mailto:spts.sudan@gmail.com",
descAr:"بريد التجمع الرسمي للعضوية والشراكات والاستفسارات", descEn:"The official SPTS inbox for membership, partnerships and enquiries" },
],
};
