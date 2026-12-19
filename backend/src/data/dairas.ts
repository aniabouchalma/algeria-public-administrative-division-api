/*
 * Dairas of Algeria (550) as a compact pipe-separated blob: id|wilaya_id|nom_francais|nom_arabe|nombre_communes. Source: wilayas-dairas-communes-api (MIT, (c) keciramounir97).
 * Generated file - regenerate with the repository tooling described in src/data/sources.md.
 */

import type { Daira } from '../core/types';

const rows = `
1|1|Adrar|أدرار|3
2|1|Aoulef|أولف|4
3|1|Fenoughil|فنوغيل|3
4|1|Reggane|رقان|2
5|1|Tsabit|تسابيت|2
6|1|Zaouiat Kounta|زاوية كنتة|2
7|2|Abou El Hassane|أبو الحسن|3
8|2|Ain Merane|عين مران|2
9|2|Beni Haoua|بني حواء|3
10|2|Boukadir|بوقادير|3
11|2|Chlef|الشلف|3
12|2|El Karimia|الكريمية|3
13|2|El Marsa|المرسى|2
14|2|Oued Fodda|وادي الفضة|3
15|2|Ouled Ben Abdelkader|أولاد بن عبد القادر|2
16|2|Ouled Fares|أولاد فارس|3
17|2|Taougrit|تاوقريت|2
18|2|Tenes|تنس|3
19|2|Zeboudja|الزبوجة|3
20|3|Ain Madhi|عين ماضي|5
21|3|Hassi R'mel|حاسي الرمل|2
22|3|Ksar El Hirane|قصر الحيران|2
23|3|Laghouat|الأغواط|1
24|3|Sidi Makhlouf|سيدي مخلوف|2
25|4|Ain Babouche|عين ببوش|2
26|4|Ain Beida|عين البيضاء|3
27|4|Ain Fekroun|عين فكرون|2
28|4|Ain Kercha|عين كرشة|3
29|4|Ain M'lila|عين مليلة|3
30|4|Dhalaa|الضلعة|2
31|4|F'kirina|فكيرينة|2
32|4|Ksar Sbahi|قصر الصباحي|1
33|4|Meskiana|مسكيانة|4
34|4|Oum El Bouaghi|أم البواقي|2
35|4|Sigus|سيقوس|2
36|4|Souk Naamane|سوق نعمان|3
37|5|Ain Djasser|عين جاسر|2
38|5|Ain Touta|عين التوتة|4
39|5|Arris|أريس|2
40|5|Batna|باتنة|3
41|5|Bouzina|بوزينة|2
42|5|Chemora|الشمرة|2
43|5|El Madher|المعذر|4
44|5|Ichemoul|إشمول|2
45|5|Menaa|منعة|1
46|5|Merouana|مروانة|3
47|5|N'gaous|نقاوس|3
48|5|Ouled Si Slimane|أولاد سي سليمان|2
49|5|Ras El Aioun|رأس العيون|6
50|5|Seriana|سريانة|2
51|5|Tazoult|تازولت|2
52|5|Theniet El Abed|ثنية العابد|3
53|5|Timgad|تيمقاد|2
54|5|Tkout|تكوت|3
55|6|Adekar|أدكار|3
56|6|Akbou|أقبو|4
57|6|Amizour|أميزور|4
58|6|Aokas|أوقاس|2
59|6|Barbacha|برباشة|2
60|6|Bejaia|بجاية|2
61|6|Beni Maouche|بني معوش|1
62|6|Chemini|شميني|4
63|6|Darguina|درقينة|3
64|6|El Kseur|القصر|3
65|6|Ifri Ouzellaguene|إفري أوزلاقن|1
66|6|Ighil Ali|إغيل علي|2
67|6|Kherrata|خراطة|2
68|6|Seddouk|صدوق|4
69|6|Sidi Aich|سيدي عيش|5
70|6|Souk El Tenine|سوق الإثنين|3
71|6|Tazmalt|تازملت|3
72|6|Tichy|تيشي|3
73|6|Timezrit|تيمزريت|1
74|7|Biskra|بسكرة|2
75|7|Foughala|فوغالة|2
76|7|Mechouneche|مشونش|1
77|7|Ourlal|أورلال|5
78|7|Sidi Okba|سيدي عقبة|4
79|7|Tolga|طولقة|3
80|7|Zeribet El Oued|زريبة الوادي|3
81|8|Abadla|العبادلة|3
82|8|Bechar|بشار|1
83|8|Beni Ounif|بني ونيف|1
84|8|Kenadsa|القنادسة|2
85|8|Lahmar|لحمر|3
86|8|Tabelbala|تبلبالة|1
87|8|Taghit|تاغيت|1
88|9|Blida|البليدة|2
89|9|Boufarik|بوفاريك|3
90|9|Bougara|بوقرة|3
91|9|Bouinan|بوعينان|2
92|9|El Affroun|العفرون|2
93|9|Larbaa|الأربعاء|2
94|9|Meftah|مفتاح|2
95|9|Mouzaia|موزاية|3
96|9|Oued El Alleug|وادي العلايق|3
97|9|Ouled Yaich|أولاد يعيش|3
98|10|Ain Bessem|عين بسام|3
99|10|Bechloul|بشلول|5
100|10|Bir Ghbalou|بئر غبالو|3
101|10|Bordj Okhriss|برج أوخريص|4
102|10|Bouira|البويرة|3
103|10|El Hachimia|الهاشمية|2
104|10|Haizer|الحيزر|2
105|10|Kadiria|القادرية|3
106|10|Lakhdaria|الأخضرية|6
107|10|M'chedallah|مشد الله|6
108|10|Souk El Khemis|سوق الخميس|2
109|10|Sour El Ghozlane|سور الغزلان|6
110|11|Silet|سيلت|1
111|11|Tamanrasset|تمنراست|2
112|11|Tazrouk|تاظروك|2
113|12|Bir Mokadem|بئر مقدم|2
114|12|Cheria|الشريعة|1
115|12|El Aouinet|العوينات|2
116|12|El Kouif|الكويف|3
117|12|El Malabiod|الماء الابيض|1
118|12|El Ogla|العقلة|4
119|12|Morsott|مرسط|2
120|12|Ouenza|الونزة|3
121|12|Oum Ali|أم علي|2
122|12|Tebessa|تبسة|1
123|13|Ain Tellout|عين تالوت|1
124|13|Bab El Assa|باب العسة|2
125|13|Beni Boussaid|بني بوسعيد|2
126|13|Beni Snous|بني سنوس|2
127|13|Bensekrane|بن سكران|2
128|13|Chetouane|شتوان|3
129|13|Fellaoucene|فلاوسن|3
130|13|Ghazaouet|الغزوات|3
131|13|Hennaya|الحناية|3
132|13|Honnaine|هنين|1
133|13|Maghnia|مغنية|2
134|13|Mansourah|منصورة|3
135|13|Marsa Ben Mehdi|مرسى بن مهيدي|2
136|13|Nedroma|ندرومة|2
137|13|Ouled Mimoun|أولاد ميمون|2
138|13|Remchi|الرمشي|5
139|13|Sabra|صبرة|2
140|13|Sebdou|سبدو|1
141|13|Tlemcen|تلمسان|1
142|14|Ain Deheb|عين الذهب|3
143|14|Ain Kermes|عين كرمس|5
144|14|Dahmouni|دحموني|2
145|14|Frenda|فرندة|3
146|14|Mahdia|مهدية|4
147|14|Mechraa Sfa|مشرع الصفا|2
148|14|Medroussa|مدروسة|3
149|14|Meghila|مغيلة|3
150|14|Oued Lili|وادي ليلي|3
151|14|Rahouia|رحوية|2
152|14|Sougueur|السوقر|3
153|14|Tiaret|تيارت|1
154|15|Ain El Hammam|عين الحمام|4
155|15|Azazga|عزازقة|5
156|15|Azeffoun|أزفون|4
157|15|Beni Douala|بني دوالة|4
158|15|Benni Yenni|بني يني|3
159|15|Boghni|بوغني|4
160|15|Bouzeguene|بوزقن|4
161|15|Draa Ben Khedda|ذراع بن خدة|4
162|15|Draa El Mizan|ذراع الميزان|4
163|15|Iferhounene|إفرحونان|3
164|15|Larbaa Nath Iraten|الأربعاء ناث إيراثن|3
165|15|Maatkas|معاتقة|2
166|15|Makouda|ماكودة|2
167|15|Mekla|مقلع|3
168|15|Ouacif|واسيف|3
169|15|Ouadhias|واضية|4
170|15|Ouaguenoun|واقنون|3
171|15|Tigzirt|تيقزيرت|3
172|15|Tizi Ouzou|تيزي وزو|1
173|15|Tizi Rached|تيزي راشد|2
174|15|Tizi-Ghenif|تيزي غنيف|2
175|16|Bab El Oued|باب الوادي|5
176|16|Baraki|براقي|3
177|16|Bir Mourad Rais|بئر مراد رايس|5
178|16|Birtouta|بئر توتة|3
179|16|Bouzareah|بوزريعة|4
180|16|Cheraga|الشراقة|5
181|16|Dar El Beida|الدار البيضاء|7
182|16|Draria|الدرارية|5
183|16|El Harrach|الحراش|4
184|16|Hussein Dey|حسين داي|4
185|16|Rouiba|الرويبة|3
186|16|Sidi M'hamed|سيدي امحمد|4
187|16|Zeralda|زرالدة|5
188|17|Ain El Ibel|عين الإبل|3
189|17|Charef|الشارف|2
190|17|Dar Chioukh|دار الشيوخ|3
191|17|Djelfa|الجلفة|1
192|17|El Idrissia|الادريسية|3
193|17|Hassi Bahbah|حاسي بحبح|4
194|18|Chekfa|الشقفة|4
195|18|Djimla|جيملة|2
196|18|El Ancer|العنصر|4
197|18|El Aouana|العوانة|2
198|18|El Milia|الميلية|2
199|18|Jijel|جيجل|1
200|18|Settara|السطارة|2
201|18|Sidi Marouf|سيدي معروف|2
202|18|Taher|الطاهير|5
203|18|Texenna|تاكسنة|2
204|18|Ziamah Mansouriah|زيامة منصورية|2
205|19|Ain Arnat|عين أرنات|4
206|19|Ain Azel|عين أزال|4
207|19|Ain El Kebira|عين الكبيرة|3
208|19|Ain Oulmene|عين ولمان|4
209|19|Amoucha|عموشة|3
210|19|Babor|بابور|2
211|19|Beni Aziz|بني عزيز|3
212|19|Beni Ourtilane|بني ورتيلان|4
213|19|Bir El Arch|بئر العرش|4
214|19|Bouandas|بوعنداس|4
215|19|Bougaa|بوقاعة|3
216|19|Djemila|جميلة|2
217|19|El Eulma|العلمة|3
218|19|Guenzet|قنزات|2
219|19|Guidjel|قجال|2
220|19|Hammam Guergour|حمام قرقور|2
221|19|Hammam Sokhna|حمام السخنة|3
222|19|Maoklane|ماوكلان|2
223|19|Salah Bey|صالح باي|5
224|19|Setif|سطيف|1
225|20|Ain El Hadjar|عين الحجر|3
226|20|El Hassasna|الحساسنة|3
227|20|Ouled Brahim|أولاد ابراهيم|3
228|20|Saida|سعيدة|1
229|20|Sidi Boubekeur|سيدي بوبكر|4
230|20|Youb|يوب|2
231|21|Ain Kechra|عين قشرة|2
232|21|Azzaba|عزابة|5
233|21|Ben Azzouz|بن عزوز|3
234|21|Collo|القل|3
235|21|El Hadaiek|الحدائق|3
236|21|El Harrouch|الحروش|5
237|21|Ouled Attia|أولاد عطية|3
238|21|Oum Toub|أم الطوب|1
239|21|Ramdane Djamel|رمضان جمال|2
240|21|Sidi Mezghiche|سيدي مزغيش|3
241|21|Skikda|سكيكدة|3
242|21|Tamalous|تمالوس|3
243|21|Zitouna|الزيتونة|2
244|22|Ain El Berd|عين البرد|4
245|22|Ben Badis|بن باديس|4
246|22|Marhoum|مرحوم|3
247|22|Merine|مرين|4
248|22|Mostefa  Ben Brahim|مصطفى بن ابراهيم|4
249|22|Moulay Slissen|مولاي سليسن|3
250|22|Ras El Ma|راس الماء|3
251|22|Sfisef|سفيزف|4
252|22|Sidi Ali Ben Youb|سيدي علي بن يوب|3
253|22|Sidi Ali Boussidi|سيدي علي بوسيدي|4
254|22|Sidi Bel Abbes|سيدي بلعباس|1
255|22|Sidi Lahcene|سيدي لحسن|4
256|22|Telagh|تلاغ|4
257|22|Tenira|تنيرة|4
258|22|Tessala|تسالة|3
259|23|Ain El Berda|عين الباردة|3
260|23|Annaba|عنابة|2
261|23|Berrahal|برحال|3
262|23|Chetaibi|شطايبي|1
263|23|El Bouni|البوني|1
264|23|El Hadjar|الحجار|2
265|24|Ain Hessainia|عين حساينية|4
266|24|Ain Makhlouf|عين مخلوف|3
267|24|Bouchegouf|بوشقوف|4
268|24|Guelaat Bousbaa|قلعة بوصبع|6
269|24|Guelma|قالمة|2
270|24|Hammam Debagh|حمام دباغ|3
271|24|Hammam N'bails|حمام النبايل|3
272|24|Heliopolis|هيليوبوليس|3
273|24|Khezaras|خزارة|3
274|24|Oued Zenati|وادي الزناتي|3
275|25|Ain Abid|عين عبيد|2
276|25|Constantine|قسنطينة|1
277|25|El Khroub|الخروب|3
278|25|Hamma Bouziane|حامة بوزيان|2
279|25|Ibn Ziad|ابن زياد|2
280|25|Zighoud Youcef|زيغود يوسف|2
281|26|Beni Slimane|بني سليمان|2
282|26|Berrouaghia|البرواقية|2
283|26|El Azizia|العزيزية|2
284|26|El Omaria|العمارية|3
285|26|Guelb El Kebir|القلب الكبير|2
286|26|Medea|المدية|2
287|26|Ouamri|عوامري|3
288|26|Ouzera|وزرة|4
289|26|Seghouane|سغوان|3
290|26|Si Mahdjoub|سي المحجوب|3
291|26|Sidi Naamane|سيدي نعمان|3
292|26|Souaghi|السواقي|4
293|26|Tablat|تابلاط|2
294|27|Achaacha|عشعاشة|4
295|27|Ain Nouicy|عين نويسي|3
296|27|Ain Tedeles|عين تادلس|4
297|27|Bouguirat|بوقيراط|4
298|27|Hassi Mameche|حاسي ماماش|3
299|27|Kheir Eddine|خير الدين|3
300|27|Mesra|ماسرة|4
301|27|Mostaganem|مستغانم|1
302|27|Sidi Ali|سيدي علي|3
303|27|Sidi Lakhdar|سيدي لخضر|3
304|28|Ain El Hadjel|عين الحجل|2
305|28|Chellal|شلال|3
306|28|Hammam Dalaa|حمام الضلعة|3
307|28|M'sila|المسيلة|1
308|28|Magra|مقرة|5
309|28|Ouled Derradj|أولاد دراج|5
310|28|Sidi Aissa|سيدي عيسى|2
311|29|Ain Fares|عين فارس|2
312|29|Ain Fekan|عين فكان|2
313|29|Aouf|عوف|3
314|29|Bouhanifia|بوحنيفية|3
315|29|El Bordj|البرج|3
316|29|Ghriss|غريس|5
317|29|Hachem|الحشم|3
318|29|Mascara|معسكر|1
319|29|Mohammadia|المحمدية|6
320|29|Oggaz|عقاز|3
321|29|Oued El Abtal|وادي الأبطال|3
322|29|Oued Taria|وادي التاغية|2
323|29|Sig|سيق|3
324|29|Tighennif|تيغنيف|3
325|29|Tizi|تيزي|3
326|29|Zahana|زهانة|2
327|30|El Borma|البرمة|1
328|30|Hassi Messaoud|حاسي مسعود|1
329|30|N'goussa|انقوسة|1
330|30|Ouargla|ورقلة|2
331|30|Sidi Khouiled|سيدي خويلد|3
332|31|Ain Turk|عين الترك|4
333|31|Arzew|أرزيو|2
334|31|Bethioua|بطيوة|3
335|31|Bir El Djir|بئر الجير|3
336|31|Boutlelis|بوتليليس|3
337|31|Es Senia|السانية|3
338|31|Gdyel|قديل|3
339|31|Oran|وهران|1
340|31|Oued Tlelat|وادي تليلات|4
341|32|Boualem|بوعلام|4
342|32|Bougtoub|بوقطب|2
343|32|Brezina|بريزينة|3
344|32|El Bayadh|البيض|1
345|32|Rogassa|رقاصة|3
346|33|Illizi|إيليزي|1
347|33|In Amenas|إن أمناس|3
348|34|Ain Taghrout|عين تاغروت|2
349|34|Bir Kasdali|بئر قاصد علي|3
350|34|Bordj Bou Arreridj|برج بوعريريج|1
351|34|Bordj Ghedir|برج الغدير|5
352|34|Bordj Zemmoura|برج زمورة|3
353|34|Djaafra|جعافرة|4
354|34|El Hamadia|الحمادية|4
355|34|Mansourah|المنصورة|5
356|34|Medjana|مجانة|4
357|34|Ras El Oued|رأس الوادي|3
358|35|Baghlia|بغلية|3
359|35|Bordj Menaiel|برج منايل|4
360|35|Boudouaou|بودواو|5
361|35|Boumerdes|بومرداس|3
362|35|Dellys|دلس|3
363|35|Isser|يسر|4
364|35|Khemis El Khechna|خميس الخشنة|4
365|35|Naciria|الناصرية|2
366|35|Thenia|الثنية|4
367|36|Ben M'hidi|بن مهيدي|3
368|36|Besbes|البسباس|3
369|36|Bouhadjar|بوحجار|4
370|36|Bouteldja|بوثلجة|3
371|36|Drean|الذرعان|3
372|36|El Kala|القالة|4
373|36|El Tarf|الطارف|4
374|37|Tindouf|تندوف|2
375|38|Ammari|عماري|3
376|38|Bordj Bounaama|برج بونعامة|4
377|38|Bordj Emir Abdelkader|برج الأمير عبد القادر|2
378|38|Khemisti|خميستي|2
379|38|Lardjem|لرجام|4
380|38|Lazharia|الأزهرية|3
381|38|Theniet El Had|ثنية الاحد|2
382|38|Tissemsilt|تيسمسيلت|2
383|39|Bayadha|البياضة|1
384|39|Debila|الدبيلة|2
385|39|El Oued|الوادي|2
386|39|Guemar|قمار|3
387|39|Hassi Khalifa|حاسي خليفة|2
388|39|Magrane|المقرن|2
389|39|Mih Ouensa|اميه وانسة|2
390|39|Reguiba|الرقيبة|2
391|39|Robbah|الرباح|3
392|39|Taleb Larbi|الطالب العربي|3
393|40|Ain Touila|عين الطويلة|2
394|40|Babar|بابار|1
395|40|Bouhmama|بوحمامة|4
396|40|Chechar|ششار|4
397|40|El Hamma|الحامة|4
398|40|Kais|قايس|3
399|40|Khenchela|خنشلة|1
400|40|Ouled Rechache|أولاد رشاش|2
401|41|Bir Bouhouche|بئر بوحوش|3
402|41|Haddada|الحدادة|3
403|41|M'daourouche|مداورش|3
404|41|Mechroha|المشروحة|2
405|41|Merahna|المراهنة|3
406|41|Ouled Driss|أولاد إدريس|2
407|41|Oum El Adhaim|أم العظايم|3
408|41|Sedrata|سدراتة|3
409|41|Souk Ahras|سوق أهراس|1
410|41|Taoura|تاورة|3
411|42|Ahmar El Ain|أحمر العين|3
412|42|Bou Ismail|بواسماعيل|4
413|42|Cherchell|شرشال|4
414|42|Damous|الداموس|3
415|42|Fouka|فوكة|2
416|42|Gouraya|قوراية|3
417|42|Hadjout|حجوط|2
418|42|Kolea|القليعة|3
419|42|Sidi Amar|سيدي أعمر|3
420|42|Tipaza|تيبازة|1
421|43|Ain Beida Harriche|عين البيضاء أحريش|2
422|43|Bouhatem|بوحاتم|2
423|43|Chelghoum Laid|شلغوم العيد|3
424|43|Ferdjioua|فرجيوة|2
425|43|Grarem Gouga|القرارم قوقة|2
426|43|Mila|ميلة|3
427|43|Oued Endja|وادي النجاء|3
428|43|Rouached|الرواشد|2
429|43|Sidi Merouane|سيدي مروان|2
430|43|Tadjenanet|تاجنانت|3
431|43|Tassadane Haddada|تسدان حدادة|2
432|43|Teleghma|التلاغمة|3
433|43|Terrai Bainen|ترعي باينان|3
434|44|Ain Defla|عين الدفلى|1
435|44|Ain Lechiakh|عين الاشياخ|3
436|44|Bathia|بطحية|3
437|44|Bordj El Emir Khaled|برج الأمير خالد|3
438|44|Boumedfaa|بومدفع|2
439|44|Djelida|جليدة|3
440|44|Djendel|جندل|3
441|44|El Abadia|العبادية|3
442|44|El Amra|العامرة|3
443|44|El Attaf|العطاف|2
444|44|Hammam Righa|حمام ريغة|3
445|44|Khemis|خميس|2
446|44|Miliana|مليانة|2
447|44|Rouina|الروينة|3
448|45|Ain Sefra|عين الصفراء|2
449|45|Asla|عسلة|1
450|45|Mecheria|المشرية|3
451|45|Mekmen Ben Amar|مكمن بن عمار|2
452|45|Moghrar|مغرار|2
453|45|Naama|النعامة|1
454|45|Sfissifa|سفيسيفة|1
455|46|Ain Kihel|عين الكيحل|4
456|46|Ain Larbaa|عين الأربعاء|4
457|46|Ain Temouchent|عين تموشنت|2
458|46|Beni Saf|بني صاف|3
459|46|El Amria|العامرية|5
460|46|El Maleh|المالح|4
461|46|Hammam Bou Hadjar|حمام بوحجر|4
462|46|Oulhassa Gheraba|ولهاصة الغرابة|2
463|47|Berriane|بريان|1
464|47|Bounoura|بونورة|2
465|47|Dhayet Ben Dhahoua|ضاية بن ضحوة|1
466|47|El Guerrara|القرارة|1
467|47|Ghardaia|غرداية|1
468|47|Mansourah|المنصورة|1
469|47|Metlili|متليلي|2
470|47|Zelfana|زلفانة|1
471|48|Ain Tarek|عين طارق|2
472|48|Ammi Moussa|عمي موسى|4
473|48|Djidiouia|جديوية|3
474|48|El H'madna|الحمادنة|2
475|48|El Matmar|المطمر|4
476|48|Mazouna|مازونة|2
477|48|Mendes|منداس|3
478|48|Oued Rhiou|وادي رهيو|4
479|48|Ramka|الرمكة|2
480|48|Relizane|غليزان|2
481|48|Sidi M'hamed Ben Ali|سيدي أمحمد بن علي|3
482|48|Yellel|يلل|4
483|48|Zemmoura|زمورة|3
484|49|Aougrout|أوقروت|3
485|49|Charouine|شروين|3
486|49|Timimoun|تيميمون|2
487|49|Tinerkouk|تنركوك|2
488|50|Bordj Badji Mokhtar|برج باجي مختار|2
489|51|Ouled Djellal|أولاد جلال|3
490|51|Sidi Khaled|سيدي  خالد|3
491|52|Beni Abbes|بني عباس|2
492|52|El Ouata|الواتة|1
493|52|Igli|إقلي|1
494|52|Kerzaz|كرزاز|3
495|52|Ouled Khodeir|أولاد خضير|2
496|53|In Ghar|إينغر|1
497|53|In Salah|عين صالح|2
498|54|In Guezzam|عين قزام|1
499|54|Tin Zouatine|تين زواتين|1
500|55|El-Hadjira|الحجيرة|2
501|55|Megarine|المقارين|2
502|55|Taibet|الطيبات|3
503|55|Temacine|تماسين|2
504|55|Touggourt|تقرت|4
505|56|Djanet|جانت|2
506|57|Djamaa|جامعة|4
507|57|El Meghaier|المغير|4
508|58|El Menia|المنيعة|2
509|58|Mansourah|المنصورة|1
510|59|Aflou|أفلو|2
511|59|Brida|بريدة|3
512|59|El Ghicha|الغيشة|1
513|59|Gueltat Sidi Saad|قتلة سيدي سعيد|2
514|59|Oued Morra|وادي مرة|2
515|60|Barika|بريكة|3
516|60|Djezzar|الجزار|2
517|60|Seggana|سقانة|2
518|61|Djemorah|جمورة|2
519|61|El Kantara|القنطرة|2
520|61|El Outaya|الوطاية|1
521|62|Bir El Ater|بئر العاتر|1
522|62|El Ogla|العقلة|1
523|62|Negrine|نقرين|2
524|63|Sebdou|سبدو|2
525|63|Sidi Djillali|سيدي الجيلالي|1
526|64|Hamadia|حمادية|3
527|64|Ksar Chellala|قصر الشلالة|2
528|65|Ain Oussera|عين وسارة|2
529|65|Birine|بيرين|2
530|65|Had Sahary|حد الصحاري|3
531|65|Sidi Laadjel|سيدي لعجال|2
532|66|Faidh El Botma|فيض البطمة|3
533|66|Messaad|مسعد|5
534|67|Ain Boucif|عين بوسيف|3
535|67|Aziz|عزيز|2
536|67|Chahbounia|الشهبونية|1
537|67|Chellalat El Adhaoura|شلالة العذاورة|4
538|67|Ksar El Boukhari|قصر البخاري|3
539|67|Ouled Antar|أولاد عنتر|3
540|68|Ain El Melh|عين الملح|4
541|68|Ben Srour|بن سرور|3
542|68|Bousaada|بوسعادة|2
543|68|Djebel Messaad|جبل مساعد|2
544|68|Khoubana|خبانة|3
545|68|Medjedel|امجدل|2
546|68|Ouled Sidi Brahim|أولاد سيدي ابراهيم|1
547|68|Sidi Ameur|سيدي عامر|2
548|69|Boussemghoun|بوسمغون|1
549|69|Chellala|شلالة|1
550|69|Labiodh Sidi Cheikh|الأبيض سيدي الشيخ|3
`.trim().split('\n');

export const dairas: Daira[] = rows.map((row) => {
  const [id, wilaya_id, nom_francais, nom_arabe, nombre_communes] = row.split('|');
  return {
    id: Number(id),
    wilaya_id: Number(wilaya_id),
    nom_francais,
    nom_arabe,
    nombre_communes: Number(nombre_communes),
  };
});
