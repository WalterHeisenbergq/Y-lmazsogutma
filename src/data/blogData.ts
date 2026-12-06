import type { ServiceItem } from './siteData';

export type BlogArticleCategory =
  | 'Soğutma'
  | 'Beyaz Eşya'
  | 'Klima'
  | 'Küçük Ev Aletleri'
  | 'Güvenlik & Enerji';

export interface BlogArticle {
  id: string;
  category: BlogArticleCategory;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  iconName: ServiceItem['iconName'];
  deviceOption: string;
  highlights: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  proTip: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'buzdolabi-derece-ayari',
    category: 'Soğutma',
    readTime: '3 dk okuma',
    date: 'Güncel Rehber',
    title: 'Buzdolabı Yaz ve Kış Kaç Derecede Olmalı? İdeal Ayar & Tasarruf',
    excerpt:
      'Yanlış sıcaklık ayarı hem gıdaların erken bozulmasına hem de kompresörün sürekli çalışarak elektrik faturasını şişirmesine yol açar.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Soğutucu bölme için en ideal değer +4°C’dir.',
      'Dondurucu bölme yaz-kış -18°C’de sabit tutulmalıdır.',
      'Dolap ile arka duvar arasında en az 5 cm hava boşluğu bırakılmalıdır.',
    ],
    sections: [
      {
        heading: 'Yaz Aylarında Neden Derece Çok Düşürülmemeli?',
        body: 'Samsun gibi nemli Karadeniz şehirlerinde yazın buzdolabını +2°C veya -22°C’ye çekmek yaygın bir hatadır. Kapak her açıldığında içeri giren nem evaporatör üzerinde hızla karlanır, hava kanalları buzla tıkanır ve alt bölme soğutmamaya başlar. Yaz-kış +4°C / -18°C en sağlıklı dengedir.',
      },
      {
        heading: 'Mekanik (1–5 Numaralı) Termostatlı Dolaplarda Ayar',
        body: 'Dijital ekranı olmayan klasik dolaplarda kış aylarında 2 veya 3 konumu, çok sıcak yaz günlerinde ise 3–4 arası idealdir. 5 (Max) konumunda uzun süre bırakmak sebzelikte donmaya ve kompresör aşırı ısınmasına neden olur.',
      },
      {
        heading: 'Kompresör Ömrünü Uzatan 3 Altın Kural',
        body: 'Sıcak yemekleri oda sıcaklığına inmeden dolaba koymayın, kapı lastiklerini ayda bir ılık suyla silin ve üst/arka hava sirkülasyonunu kapatmayın. Dolap içini tamamen tıka basa doldurmak da soğuk hava dolaşımını keser.',
      },
    ],
    proTip:
      'Buzdolabınızın üstü donduruyor ama alt rafı soğutmuyorsa fişi çekip 24 saat eritmek geçici çözümdür; kalıcı onarım için defrost sensörü veya rezistans kontrol edilmelidir.',
  },
  {
    id: 'buzdolabi-alti-sogutmuyor',
    category: 'Soğutma',
    readTime: '4 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Buzdolabının Altı Soğutmuyor, Üstü Donduruyor: 5 Gerçek Sebep',
    excerpt:
      'No-Frost buzdolaplarında en sık karşılaşılan bu sorunun arkasında çoğu zaman gaz bitmesi değil, buz çözme (defrost) veya hava kanalı arızası vardır.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Üst taraf taş gibi donduruyorsa dolabın gazı ve kompresörü büyük ihtimalle sağlamdır.',
      'En yaygın sebep defrost rezistansı, termik sigorta veya NTC sensör arızasıdır.',
      'Evaporatör fanı dönmüyorsa soğuk hava alt bölmeye inemez.',
    ],
    sections: [
      {
        heading: '1. Defrost (Buz Çözme) Sistemi Arızası',
        body: 'No-Frost dolaplar belirli saatlerde arka paneldeki gizli buzları rezistansla eritip tahliye eder. Rezistans, termik sigorta veya defrost sensörü bozulduğunda buzlar birikir ve alt bölmeye inen hava kanallarını tamamen kapatır.',
      },
      {
        heading: '2. Fan Motoru veya Damper Kapağı Sıkışması',
        body: 'Dondurucudaki soğuk havayı alt bölmeye taşıyan fan motoru arızalandığında ya da motorlu hava klapesi (damper) kapalı konumda takılı kaldığında alt bölme 12–15°C’ye kadar ısınır.',
      },
      {
        heading: '3. Kapı Contası Hava Kaçağı ve Anakart Hatası',
        body: 'Yıpranmış kapı lastiği içeri sürekli sıcak ve nemli hava aldırır. Ayrıca anakart üzerindeki defrost rölesi arızalıysa ısıtıcıya elektrik gitmez. Profesyonel ölçümle arızalı parça netleştirilip yerinde değiştirilir.',
      },
    ],
    proTip:
      'Buzları kırmak için asla bıçak veya tornavida kullanmayın! Gizli alüminyum gaz borusunu delmek dolabı tamir edilemez veya çok maliyetli hale getirebilir.',
  },
  {
    id: 'derin-dondurucu-karlanma',
    category: 'Soğutma',
    readTime: '3 dk okuma',
    date: 'Soğutma Rehberi',
    title: 'Derin Dondurucu Aşırı Karlanma Yapıyor: Nedenleri ve Doğru Buz Çözme',
    excerpt:
      'Sandık veya çekmeceli derin dondurucularda kalın buz tabakası hem iç hacmi daraltır hem de elektrik tüketimini %30’a kadar artırır.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      '5 mm üzerindeki buz tabakası soğutma verimini ciddi düşürür.',
      'En yaygın karlanma sebebi kapak contası boşluğu ve nemli gıda yerleştirmedir.',
      'Buz çözme sırasında asla kesici alet veya kaynar su kullanılmamalıdır.',
    ],
    sections: [
      {
        heading: 'Karlanma Neden Hızlı Oluşur?',
        body: 'Kapak lastiğinin bir köşesinden bile içeri sızan nemli oda havası anında donarak kar tabakası oluşturur. Ayrıca sıcak veya ağzı açık kaplarda konulan gıdalar yoğun buhar salar.',
      },
      {
        heading: 'Güvenli Buz Çözme Nasıl Yapılır?',
        body: 'Cihazın fişini çekin, gıdaları serin ortamda muhafaza edin ve kapağı açık bırakın. Alt tahliye tapasını açıp suyunu alın; iç yüzey kuruduktan sonra fişi takın. Kapak lastiği sertleşmişse yeni conta takılmalıdır.',
      },
    ],
    proTip:
      'Dondurucunun kapağını kapattıktan hemen sonra tekrar açmakta zorlanıyorsanız vakum oluşuyordur — bu, kapı contanızın sağlam ve sızdırmaz olduğunu gösterir.',
  },
  {
    id: 'buzdolabi-motoru-durmuyor',
    category: 'Soğutma',
    readTime: '4 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Buzdolabı Motoru Sürekli Çalışıyor ve Hiç Durmuyor: 4 Kritik Neden',
    excerpt:
      'Buzdolabı kompresörünün saatlerce hiç dinlenmeden çalışması hem faturayı yükseltir hem de motorun aşırı ısınıp yanma riskini doğurur.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Normal bir buzdolabı soğutmayı sağladıktan sonra belirli aralıklarla dinlenir.',
      'Sürekli çalışma; gaz eksikliği, kirli kondenser, conta kaçağı veya sensör hatası işaretidir.',
      'Hızlı dondurma (Super Freeze) modu açık unutulmuş olabilir.',
    ],
    sections: [
      {
        heading: '1. Hızlı Dondurma Modu ve Derece Ayarı',
        body: 'Ön ekranda “Super”, “Fast Freeze” veya kar tanesi simgesi aktif unutulduysa kompresör kesintisiz çalışır. Önce ekran modlarını kontrol edin.',
      },
      {
        heading: '2. Gaz Eksikliği veya Kompresör Basınç Düşüklüğü',
        body: 'Sistemde gaz kaçağı varsa dolap hedef sıcaklığa bir türlü ulaşamaz; termostat/sensör motoru kapatma komutu göndermez ve motor 24 saat çalışmaya devam eder.',
      },
      {
        heading: '3. Kondenser Tozlanması ve Yan Duvar Aşırı Isınması',
        body: 'Dolabın arkasındaki soğutma peteği ve fanı tozla kapandığında ısı dışarı atılamaz. Arka bölmenin yılda 1–2 kez temizlenmesi kompresörü büyük ölçüde rahatlatır.',
      },
    ],
    proTip:
      'Buzdolabının yan saclarının ılık olması normaldir (yoğuşmayı önleyen ısıtma boruları geçer); ancak el değmeyecek kadar sıcak ve içerisi soğumuyorsa hemen servis çağırın.',
  },
  {
    id: 'ticari-sogutma-yaz-bakimi',
    category: 'Soğutma',
    readTime: '4 dk okuma',
    date: 'Ticari İşletmeler',
    title: 'Market, Kafe ve Restoranlar İçin Ticari Dolap & Soğuk Oda Yaz Bakımı',
    excerpt:
      'Samsun yaz sıcağında sütlük, şarküteri dolabı veya buz makinesi arızası tek bir günde ciddi ürün kaybına yol açabilir.',
    iconName: 'commercial',
    deviceOption: 'Ticari Soğutma / Soğuk Oda',
    highlights: [
      'Ticari dolap kondenserleri yüksek toz nedeniyle 3 ayda bir hava ile temizlenmelidir.',
      'Dijital termostat ve kapı contası kontrolü kompresör yanmasını önler.',
      'Buz makinelerinde kireç filtresi kullanımı verimi %40 artırır.',
    ],
    sections: [
      {
        heading: 'Ticari Dolaplar Neden Yazın En Yoğun Günde Bozulur?',
        body: 'Alt kısımdaki kondenser peteği yerdeki toz ve yağ buharıyla keçe gibi tıkanır. Hava 32°C’ye çıktığında ısıyı atamayan kompresör yüksek akım çekerek termik açar veya sargı yakar.',
      },
      {
        heading: 'Soğuk Hava Deposu ve Sütlük İçin Önleyici Kontrol',
        body: 'Evaporatör fanları, defrost zamanlayıcısı, kapı manyetik fitilleri ve gaz basıncı yaz sezonu başında kontrol edildiğinde beklenmedik arızaların %80’i önlenir.',
      },
    ],
    proTip:
      'Samsun Atakum, İlkadım, Canik ve Tekkeköy’deki işletmeler için gıda kaybı riski taşıyan ticari dolap arızalarına öncelikli acil müdahale sağlıyoruz.',
  },
  {
    id: 'klima-bakim-enerji-tasarrufu',
    category: 'Klima',
    readTime: '4 dk okuma',
    date: 'Bakım Rehberi',
    title: 'Klima Bakımı Neden Yılda 1 Kez Yapılmalı? %20 Elektrik Tasarrufu',
    excerpt:
      'Bakımsız klimalar sadece kötü koku yaymakla kalmaz; tıkanan serpantin yüzünden daha fazla elektrik tüketir ve kompresör arızasına zemin hazırlar.',
    iconName: 'ac',
    deviceOption: 'Klima',
    highlights: [
      'Kirli filtre ve fan tamburu elektrik tüketimini %15–20 artırır.',
      'İç ünitede biriken nem küf, bakteri ve ağır rutubet kokusuna yol açar.',
      'Drenaj tavası ve gider temizliği iç üniteden su damlamasını önler.',
    ],
    sections: [
      {
        heading: 'Evde Filtre Yıkamak Neden Tek Başına Yetmez?',
        body: 'Ön kapaktaki ince toz filtrelerini 2–3 haftada bir ılık suyla yıkamak çok faydalıdır; ancak soğutma petekleri (evaporatör) ve dönen silindir fan tamburundaki yağlı kirler yalnızca koruma brandası ve özel klima temizleyici ile yapılan profesyonel yıkamada arınır.',
      },
      {
        heading: 'Dış Ünite Temizliğinin Önemi',
        body: 'Balkon veya cephedeki dış ünite peteği toz, polen ve yaprakla kaplandığında cihaz ısıyı dışarı atamaz. Bu durum kompresörün yüksek basınçta çalışıp aşırı elektrik harcamasına ve arızalanmasına yol açar.',
      },
      {
        heading: 'İdeal Yaz ve Kış Klima Sıcaklığı',
        body: 'Yazın 18°C’ye almak odayı daha hızlı soğutmaz, sadece cihazı yorar. En sağlıklı ve ekonomik kullanım yazın 24°C–25°C, kışın ısıtmada ise 22°C–23°C aralığıdır.',
      },
    ],
    proTip:
      'Klimanızdan ilk açılışta ıslak bez veya rutubet kokusu geliyorsa bakteri oluşumu başlamış demektir; özellikle çocuk ve alerjisi olan evlerde detaylı bakım ertelenmemelidir.',
  },
  {
    id: 'klima-gazi-biter-mi',
    category: 'Klima',
    readTime: '3 dk okuma',
    date: 'Teknik Bilgi',
    title: 'Klima Gazı Biter mi? Gaz Kaçağı Belirtileri ve Doğru Dolum',
    excerpt:
      '“Klimanın gazı bitmiş, her yaz doldurmak lazım” yaygın bir şehir efsanesidir. Klima soğutmuyorsa gazın neden eksildiğini bilmeniz gerekir.',
    iconName: 'ac',
    deviceOption: 'Klima',
    highlights: [
      'Klima soğutucu gazı kapalı devrededir; kaçak yoksa yıllarca bitmez.',
      'Dış ünite ince bakır borusunda karlanma gaz eksikliğinin net işaretidir.',
      'Kaçak onarılmadan ve vakum yapılmadan basılan gaz kısa sürede tekrar eksilir.',
    ],
    sections: [
      {
        heading: 'Gaz Eksikliğinin 4 Net Belirtisi',
        body: '1) Klima serin yerine oda sıcaklığında üfler. 2) Dış ünitedeki ince bakır boruda buzlanma görülür. 3) İç üniteden su damlatması artar. 4) Cihaz bir süre sonra hata kodu (LG CH38, E4 vb.) vererek korumaya geçer.',
      },
      {
        heading: 'Doğru Klima Gaz Dolumu Nasıl Yapılır?',
        body: 'Önce azot/köpük testiyle rekor bağlantıları ve serpantinlerdeki kaçak tespit edilip giderilir. Ardından devre vakum pompasıyla nemden arındırılır ve cihazın etiketindeki tam gramajda (R32 / R410A) teraziyle gaz dolumu yapılır.',
      },
    ],
    proTip:
      'R32 ve R410A yeni nesil inverter gazları üzerine gelişigüzel ekleme yapılmaz; tam performans ve kompresör güvenliği için vakumlu ve gramajlı dolum şarttır.',
  },
  {
    id: 'klima-su-damlatiyor',
    category: 'Klima',
    readTime: '3 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Klima İç Üniteden Odaya Su Damlatıyor: Drenaj Tıkanıklığı Çözümü',
    excerpt:
      'Yazın soğutma modunda çalışan klimanın duvarından veya ön kapağından su damlaması parke ve prizler için risk oluşturur. Sebepleri basittir.',
    iconName: 'ac',
    deviceOption: 'Klima',
    highlights: [
      'En yaygın sebep drenaj gider hortumunun yosun/toz ile tıkanmasıdır.',
      'Gider hortumunun ucu su dolu bidonun içine daldırıldıysa ters basınç yapar.',
      'Gaz eksikliğine bağlı iç ünite buzlanması eriyince taşma yaratır.',
    ],
    sections: [
      {
        heading: 'Evde İlk Bakacağınız 2 Nokta',
        body: 'Önce dışarıdaki drenaj hortumunun ucunun kıvrılmadığından ve bir bidonun dibindeki suyun içinde kalmadığından emin olun. Ardından iç ünite toz filtrelerini çıkarıp temizleyin.',
      },
      {
        heading: 'Profesyonel Drenaj Açma ve Eğim Ayarı',
        body: 'Hortum içi tıkalıysa basınçlı temizlik ile tahliye tavası ve boru açılır, iç ünitenin su terazisi ile eğimi kontrol edilir. Böylece su damlatma kalıcı olarak kesilir.',
      },
    ],
    proTip:
      'Klima su damlatmaya başladığında altında televizyon, modem veya elektrik prizi varsa cihazı kapatıp suyun akışını durdurun.',
  },
  {
    id: 'klima-btu-hesaplama',
    category: 'Klima',
    readTime: '4 dk okuma',
    date: 'Seçim Rehberi',
    title: 'Oda Metrekaresine Göre Doğru Klima BTU Hesaplama ve Montaj İpuçları',
    excerpt:
      'Odaya göre küçük BTU klima sürekli tam güçte çalışıp çok yakar; gereğinden büyük klima ise nemi alamadan sık dur-kalk yapar.',
    iconName: 'ac',
    deviceOption: 'Klima',
    highlights: [
      '15–22 m² odalar için genellikle 9.000 BTU inverter klima yeterlidir.',
      '22–32 m² salonlar için 12.000 BTU, 32–45 m² için 18.000 BTU idealdir.',
      'Güneş alan çatı katı veya geniş camlı odalarda bir üst kapasite seçilmelidir.',
    ],
    sections: [
      {
        heading: 'Montaj Yeri Neden Cihaz Kadar Önemlidir?',
        body: 'İç ünite doğrudan yatağın veya koltuğun üzerine üflemeyecek şekilde konumlandırılmalıdır. Dış ünite ise güneşten korunan, hava çıkışı önü açık bir noktaya titreşim takozlarıyla monte edilmelidir.',
      },
      {
        heading: 'Montajda Vakumlama Zorunluluğu',
        body: 'Yeni veya taşınan klima montajında bakır boru hattı vakum pompasıyla mutlaka 15–20 dakika vakumlanmalıdır. Vakumsuz montaj, devre içinde nem kalmasına ve kompresör ömrünün kısalmasına yol açar.',
      },
    ],
    proTip:
      'Klima söküm ve yeniden montaj işlemlerinde gazın dış üniteye doğru şekilde toplanması (pump-down) sayesinde gaz kaybı yaşamadan taşınabilirsiniz.',
  },
  {
    id: 'camasir-makinesi-kirec-koku',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Bakım Rehberi',
    title: 'Çamaşır Makinesinde Kötü Koku, Kireç ve Pompa Arızası Nasıl Önlenir?',
    excerpt:
      'Kısa ve 30°C programların sürekli kullanımı kazan içinde deterjan kalıntısı ve ağır koku oluşturur. Servis gerektirmeyen basit aylık rutin.',
    iconName: 'washing',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    highlights: [
      'Ayda 1 kez 90°C’de boş kazan temizliği yapın.',
      'Yıkama bitince kapağı ve deterjan çekmecesini aralık bırakın.',
      'Ön alt pompa filtresini 3 ayda bir mutlaka temizleyin.',
    ],
    sections: [
      {
        heading: 'Tahliye Pompası Neden Bozulur?',
        body: 'Ceplerde unutulan bozuk paralar, saç tokaları ve sütyen telleri pompa pervanesini kilitleyerek motorun yanmasına (E18 / 5E / OE hatası) sebep olur. Ön alt kapağı 3 ayda bir açıp temizlemek yüksek tamir masrafını önler.',
      },
      {
        heading: 'Körük Lastiğinde Siyah Küf Oluşumu',
        body: 'Kapak lastiğinin kıvrımında biriken su her yıkama sonrası bezle kurulanmazsa zamanla siyah mantar lekeleri ve koku yapar. Kapağı aralık bırakmak nemin hızla kurumasını sağlar.',
      },
    ],
    proTip:
      'Sıvı deterjanı önerilenden fazla koymak çamaşırı daha temiz yıkamaz; aksine aşırı köpük sensörünü tetikleyip makinenin sıkmaya geçmesini engeller.',
  },
  {
    id: 'camasir-makinesi-ses-titresim',
    category: 'Beyaz Eşya',
    readTime: '4 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Çamaşır Makinesi Sıkmada Çok Ses Yapıyor ve Yürüyor: Rulman mı Amortisör mü?',
    excerpt:
      'Sıkma sırasında uçak kalkıyormuş gibi uğultu mu geliyor, yoksa makine zıplayıp yerinden mi oynuyor? İkisinin arızası tamamen farklıdır.',
    iconName: 'washing',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    highlights: [
      'Metalik uğultu ve gıcırtı = Kazan rulmanı ve su keçesi arızası.',
      'Vurma, zıplama ve yerinden yürüme = Amortisör veya ayak dengesizliği.',
      'Rulman sesi büyüdükçe kazan miline zarar verir; erken müdahale ekonomiktir.',
    ],
    sections: [
      {
        heading: 'Evde 10 Saniyede Rulman Testi',
        body: 'Makine kapalıyken boş kazanı elinizle hızlıca çevirin. Pürüzsüz dönmek yerine hırıltılı, metalik sürtünme sesi geliyorsa veya kazanı yukarı-aşağı oynattığınızda boşluk hissediyorsanız rulman grubu aşınmıştır.',
      },
      {
        heading: 'Amortisör ve Zemin Dengesi Kontrolü',
        body: 'Makine sadece sıkma başlangıcında gövdeye küt küt vuruyor ve yerinde yürüyorsa, öncelikle 4 ayağın zemine tam bastığından emin olun. Ayaklar dengeliyse alt amortisörler özelliğini yitirmiştir ve yerinde kolayca değiştirilir.',
      },
    ],
    proTip:
      'Tek başına ağır bir yorgan, kilim veya paspas yıkamak kazan balansını aşırı zorlayarak amortisör ve rulman ömrünü hızla tüketir.',
  },
  {
    id: 'kurutma-makinesi-nemli-birakiyor',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Bakım Rehberi',
    title: 'Kurutma Makinesi Çamaşırları Nemli Bırakıyor: Isı Pompası & Filtre Rehberi',
    excerpt:
      'Isı pompalı kurutma makinelerinde kurutma süresinin uzaması ve çamaşırların nemli çıkması genellikle hava kanalı ve kondenser tıkanıklığındandır.',
    iconName: 'washing',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    highlights: [
      'Kapak içi tiftik filtresi HER kurutma sonrası temizlenmelidir.',
      'Alt kondenser süngeri ve peteği ayda 1 kez tozdan arındırılmalıdır.',
      'Kazan içi nem sensörü yumuşatıcı tabakasıyla kaplanırsa programı erken bitirir.',
    ],
    sections: [
      {
        heading: 'Yumuşatıcı Kalıntısı Sensörü Nasıl Yanıltır?',
        body: 'Kurutma makinesi kazanının ön ağız kısmında iki metal nem algılama çubuğu bulunur. Çamaşır yumuşatıcıları bu metal çubukların üzerinde görünmez bir film tabakası oluşturur; ıslak bir bezle silindiğinde kurutma süresi normale döner.',
      },
      {
        heading: 'İç Kondenser Profesyonel Bakımı',
        body: 'Isı pompalı cihazlarda alt kapaktan ulaşamadığınız iç eşanjör 1–2 yılda tiftikle dolabilir. Cihaz uzun süre çalışıp ısınmıyorsa komple iç temizlik ve kayış/pompa bakımı yapılmalıdır.',
      },
    ],
    proTip:
      'Çamaşırları kurutmaya atmadan önce çamaşır makinesinde en az 1000 devirde sıktırmak kurutma süresini ve elektrik harcamasını %35 azaltır.',
  },
  {
    id: 'bulasik-makinesi-temiz-yikamama',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Bulaşık Makinesi Neden Lekeli Bırakır veya Kurutmaz? 5 Adımlı Kontrol',
    excerpt:
      'Bardaklarda matlaşma, tabaklarda yemek kalıntısı veya ıslak çıkan bulaşıklar için servis çağırmadan önce kontrol edebileceğiniz 5 nokta.',
    iconName: 'dishwasher',
    deviceOption: 'Bulaşık Makinesi',
    highlights: [
      'Alt ve üst fıskiye kolu deliklerini limon çekirdeği/tortu için kontrol edin.',
      'Sert sularda hepsi bir arada tablet kullansanız bile tuz ekleyin.',
      'Program bitince hiç buhar yoksa ısı pompası/rezistans arızalıdır.',
    ],
    sections: [
      {
        heading: 'Bulaşıklar Soğuk ve Islak Çıkıyorsa',
        body: 'Yıkama bitiminde kapağı açtığınızda içeriden sıcak buhar yükselmiyor ve bulaşıklar soğuk/yağlı kalıyorsa ısıtıcı rezistans veya ısı pompası (Bosch E09 gibi) arızalanmıştır. Su ısınmadığı için tablet deterjan da tam çözünmez.',
      },
      {
        heading: 'Sirkülasyon Basıncı ve Filtre Temizliği',
        body: 'Taban süzgeci yağlandığında sirkülasyon motoru suyu fıskiyelere yeterli basınçla basamaz. Haftada bir süzgeci sıcak su ve fırçayla durulamak yıkama kalitesini anında artırır.',
      },
    ],
    proTip:
      'Tabakları makineye koymadan önce sadece kaba artıkları sıyırın; deterjanla önceden yıkayıp koymak sensörün suyu temiz sanmasına ve düşük performansla yıkamasına yol açar.',
  },
  {
    id: 'bulasik-makinesi-su-akitiyor',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Bulaşık Makinesi Su Akıtıyor ve Kötü Koku Yapıyor: Conta & Gider Kontrolü',
    excerpt:
      'Mutfak dolaplarının şişmesine yol açan bulaşık makinesi sızıntılarının en sık sebepleri ve kalıcı önlemler.',
    iconName: 'dishwasher',
    deviceOption: 'Bulaşık Makinesi',
    highlights: [
      'Ön kapak altından gelen su genellikle kapı alt contası veya çatlak pervanedendir.',
      'Makine sürekli boşaltma sesi yapıyorsa alt taban şamandırası (E15/E01) dolmuştur.',
      'Elde yıkama bulaşık deterjanı kesinlikle makineye konulmamalıdır.',
    ],
    sections: [
      {
        heading: 'Çatlak Alt Pervane Nasıl Su Kaçırır?',
        body: 'Alt yıkama kolunun kenar dikişi açıldığında tazyikli su doğrudan kapak birleşim noktasına vurarak dışarı taşar. Pervaneyi çıkarıp kenarlarında yarık olup olmadığını kolayca görebilirsiniz.',
      },
      {
        heading: 'Kötü Koku ve Yağ Birikimi',
        body: 'Gider hortumu lavabo sifonuna ters eğimle bağlandıysa lavabodaki pis su makineye geri döner. Hortumun tezgâh altında yukarı doğru kavis (deveboynu) yapması şarttır.',
      },
    ],
    proTip:
      'Bulaşık makinenizden su sızdığını fark ettiğinizde önce tezgâh altındaki su vanasını kapatın ve makineyi yerinden zorla çekmeden elektrik bağlantısını kesin.',
  },
  {
    id: 'firin-pisirmiyor-termostat',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Fırın Altı Pişirmiyor, Üstü Yakıyor: Rezistans ve Termostat Rehberi',
    excerpt:
      'Ankastre veya solo fırınınızda yemeklerin bir tarafı çiğ kalıyor, sigorta atıyor ya da fan dönmüyorsa nedeni genellikle bu 3 parçadan biridir.',
    iconName: 'oven',
    deviceOption: 'Fırın / Ocak / Ankastre',
    highlights: [
      'Sadece alt veya sadece üst pişirmiyorsa ilgili rezistans yanmıştır.',
      'Fırın açılınca evin sigortası atıyorsa rezistans gövdeye kaçak yapıyordur.',
      'Aşırı yakma veya hiç ısınmama durumunda termostat kontrol edilir.',
    ],
    sections: [
      {
        heading: 'Alt / Üst / Turbo Rezistans Arızası',
        body: 'Fırınlarda alt, üst ve turbo fan çevresinde olmak üzere 3 ayrı ısıtıcı rezistans bulunur. Bunlardan biri yandığında fırının ışığı ve fanı çalışır ama ilgili bölge ısınmaz. Orijinal rezistans değişimi yerinde ortalama 30 dakikada yapılır.',
      },
      {
        heading: 'Kapı Contası ve Menteşe Boşluğu',
        body: 'Fırın kapağı tam kapanmıyor veya kenarlardan dışarı yoğun buhar/sıcaklık kaçırıyorsa hem pişirme süresi uzar hem de üstteki dokunmatik/düğme kontrol paneli sıcaktan zarar görür.',
      },
    ],
    proTip:
      'Dijital saatli ankastre fırınlarda elektrik kesintisi sonrası saat yanıp sönüyorsa manuel saat ayarı yapılmadan fırın ısıtmaya geçmez.',
  },
  {
    id: 'ankastre-ocak-cakmak-gaz-kesme',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Güvenlik & Arıza',
    title: 'Ankastre Ocak Çakmağı Sürekli Atıyor veya Alev Sönüyor: Termokupl Rehberi',
    excerpt:
      'Ocağı yaktıktan sonra düğmeyi bırakınca alev hemen sönüyorsa veya çakmak kendi kendine sürekli çıt çıt atıyorsa sebebi nedir?',
    iconName: 'oven',
    deviceOption: 'Fırın / Ocak / Ankastre',
    highlights: [
      'Düğmeyi bırakınca alev sönüyorsa gaz emniyet termokuplu veya magnet valfi arızalıdır.',
      'Çakmak sürekli atıyorsa temizlik sırasında düğme altına su kaçmış olabilir.',
      'Sarı ve isli alev, bek (enjektör) tıkanıklığı veya yanlış LPG/doğalgaz memesidir.',
    ],
    sections: [
      {
        heading: 'Alev Sönme (Termokupl) Sorunu',
        body: 'Yeni nesil ocaklarda yemek taştığında gazı otomatik kesen emniyet çubuğu (termokupl) bulunur. Bu çubuğun ucu yağlandığında ya da sensör ömrünü tamamladığında düğmeyi bırakır bırakmaz gaz kesilir.',
      },
      {
        heading: 'Sürekli Çakmak Atma Sorunu',
        body: 'Islak bezle temizlik sonrası çakmak mikro anahtarları ıslanır ve kısa devre yapar. Fişi çekip 24 saat kurumaya bırakın; tekrar takınca devam ediyorsa çakmak grubu değiştirilir.',
      },
    ],
    proTip:
      'Gaz kokusu hissettiğinizde hiçbir elektrik düğmesine dokunmayın, doğalgaz vanasını kapatıp pencereleri açın.',
  },
  {
    id: 'dyson-robot-supurge-batarya',
    category: 'Küçük Ev Aletleri',
    readTime: '4 dk okuma',
    date: 'Küçük Ev Aletleri',
    title: 'Dyson ve Robot Süpürge Batarya Ömrünü 2 Kat Uzatmanın Yolları',
    excerpt:
      'Şarjlı dikey süpürgelerde ve akıllı robot süpürgelerde en sık görülen sorun pil ömrü düşüşü, kesik çalışma ve Lidar sensör hatasıdır.',
    iconName: 'vacuum',
    deviceOption: 'Elektrikli / Robot Süpürge',
    highlights: [
      'Dyson’ı sürekli Max / Boost modunda kullanmak pil ömrünü yarıya indirir.',
      'Yıkanan HEPA filtreyi en az 24 saat kurutmadan kesinlikle takmayın.',
      'Robot süpürge ana fırça ve tekerlek saçlarını haftada bir temizleyin.',
    ],
    sections: [
      {
        heading: 'Islak Filtre ve Sıvı Çekimi Neden Çok Tehlikelidir?',
        body: 'Dikey şarjlı süpürgelerde ıslak zemin çekimi yapmak veya nemli filtre takmak dijital motorun içine nem çekerek elektronik kartın oksitlenmesine yol açar. Böyle bir durumda cihazı tekrar çalıştırmadan servisimize ulaştırın.',
      },
      {
        heading: 'Tetik Kırılması ve Siklon İç Temizliği',
        body: 'Dyson V10/V11 serisinde plastik tetik kırılması ve iç siklonlarda biriken ince tozların çekişi düşürmesi sık görülür. Güçlendirilmiş tetik değişimi ve derin iç bakım cihazı ilk günkü çekişine döndürür.',
      },
    ],
    proTip:
      'Dyson’da 12 kez veya üzeri kırmızı ışık yanıp sönüyorsa batarya koruma kilidine geçmiştir; kaliteli hücreli batarya değişimi Atakum atölyemizde aynı gün yapılır.',
  },
  {
    id: 'robot-supurge-harita-sarj-sorunu',
    category: 'Küçük Ev Aletleri',
    readTime: '3 dk okuma',
    date: 'Küçük Ev Aletleri',
    title: 'Robot Süpürge Haritayı Karıştırıyor veya Şarj İstasyonunu Bulamıyor',
    excerpt:
      'Roborock, Xiaomi ve Philips robot süpürgelerde haritalama sapması, kendi etrafında dönme ve şarj olmama sorunlarının pratik çözümleri.',
    iconName: 'vacuum',
    deviceOption: 'Elektrikli / Robot Süpürge',
    highlights: [
      'Şarj istasyonunun sağında ve solunda en az 50 cm boşluk olmalıdır.',
      'Kendi etrafında dönme genellikle tekerlek motoru veya tampon sensör hatasıdır.',
      'Koyu siyah halılar düşme sensörünü merdiven boşluğu gibi yanıltabilir.',
    ],
    sections: [
      {
        heading: 'Şarj Temas Noktalarının Oksitlenmesi',
        body: 'Robotun altındaki ve istasyondaki bakır şarj kontakları zamanla paspas nemi yüzünden oksitlenir. Kuru yumuşak bir bezle silmek şarj kopmalarını anında giderebilir.',
      },
      {
        heading: 'Lidar Kulesi (Hata 1) ve Ana Fırça Sıkışması',
        body: 'Üstteki dönen lazer kulesi saç/ip dolanması veya kayış gevşemesiyle durduğunda cihaz harita çıkaramaz. Zorlamadan teknik bakıma alınmalıdır.',
      },
    ],
    proTip:
      'Robot süpürgenizin paspas haznesine çamaşır suyu veya yoğun köpüren yüzey temizleyici koymayın; su pompası ve valf kanalları tıkanır.',
  },
  {
    id: 'kahve-makinesi-utu-kirec',
    category: 'Küçük Ev Aletleri',
    readTime: '3 dk okuma',
    date: 'Küçük Ev Aletleri',
    title: 'Kahve Makinesi ve Buhar Kazanlı Ütüde Kireç Bakımı (Sirke Neden Zararlı?)',
    excerpt:
      'Espresso makineleri ve buhar kazanlı ütülerdeki arızaların %70’i kireç birikimi ve sirke gibi aşındırıcı maddelerin yanlış kullanımından kaynaklanır.',
    iconName: 'coffee',
    deviceOption: 'Kahve / Çay Makinesi',
    highlights: [
      'Sirke ve limon tuzu iç silikon contaları sertleştirip su kaçağı yapar.',
      'Arıtılmış veya yumuşak içme suyu cihaz ömrünü 2 kat uzatır.',
      'Tam otomatik kahve makinelerinde demleme grubu haftada bir durulanmalıdır.',
    ],
    sections: [
      {
        heading: 'Kahve Makinesi Su Çekmiyor veya Ilık Kahve Veriyorsa',
        body: 'Termoblok kanallarında biriken kireç su akışını daraltır, titreşimli pompayı zorlar ve kahvenin yeterince ısınmamasına yol açar. Philips, De’Longhi ve Siemens makinelerde düzenli kireç temizliği ve conta yağlaması hayati önem taşır.',
      },
      {
        heading: 'Öğütücü Sıkışması ve İnce Ayar',
        body: 'Çok yağlı veya nemli kahve çekirdekleri öğütücü bıçaklarını kilitleyebilir. Öğütme inceliği ayarı mutlaka değirmen çalışırken (boşta zorlamadan) kademeli değiştirilmelidir.',
      },
    ],
    proTip:
      'Kahve makinenizde Calc / Kireç uyarısı yandığında işlemi ertelemeyin; kireç tamamen taşlaştığında kireç çözücü açamaz ve parça değişimi gerekir.',
  },
  {
    id: 'buhar-kazanli-utu-su-akitma',
    category: 'Küçük Ev Aletleri',
    readTime: '3 dk okuma',
    date: 'Küçük Ev Aletleri',
    title: 'Buhar Kazanlı Ütü Neden Su Akıtır veya Buhar Vermez? 4 Temel Sebep',
    excerpt:
      'Philips, Tefal ve Braun buhar kazanlı ütülerde buhar basıncı kaybı, tabandan su/leke damlatma ve tetik arızalarının çözümleri.',
    iconName: 'iron',
    deviceOption: 'Ütü / Buhar Kazanlı Ütü',
    highlights: [
      'Taban yeterince ısınmadan buhar tuşuna basmak su damlatmasına yol açar.',
      'Selenoid valf arızasında kazan ısınır ama tetiğe basınca buhar çıkmaz.',
      'Ütü kablosu içindeki buhar hortumu veya elektrik teli kırılabilir.',
    ],
    sections: [
      {
        heading: 'Kazan Isınıyor Ama Buhar Gelmiyorsa',
        body: 'Buhar tetiğine bastığınızda kazandan “tık” diye valf açılma sesi gelmiyorsa tetik mikro anahtarı, kablo hattı veya selenoid valf bobini arızalanmıştır. Parça değişimiyle cihaz ekonomikçe kurtarılır.',
      },
      {
        heading: 'Tabandan Kahverengi Kireçli Su Akıyorsa',
        body: 'Kazan içindeki kireç tortuları buharla birlikte ütü tabanına taşınır. Profesyonel kazan kireç temizliği ve taban kanalı açma işlemiyle sorun tamamen biter.',
      },
    ],
    proTip:
      'Ütü suyuna asla parfüm, kolonya veya kokulu ütü suyu eklemeyin; kimyasal kalıntılar kazan valfini yapıştırarak kalıcı tıkanıklık oluşturur.',
  },
  {
    id: 'airfryer-blender-sac-kurutma',
    category: 'Küçük Ev Aletleri',
    readTime: '3 dk okuma',
    date: 'Küçük Ev Aletleri',
    title: 'Airfryer, Blender ve Saç Kurutma Makinesinde En Sık Arızalar',
    excerpt:
      'Küçük ev aletleri bozulduğunda yenisini almak zorunda değilsiniz — çoğu arıza termal sigorta, kablo, dişli veya rezistans değişimiyle ekonomikçe çözülür.',
    iconName: 'blender',
    deviceOption: 'Airfryer / Blender / Robot',
    highlights: [
      'Airfryer ısıtmıyor veya hiç açılmıyorsa genellikle termal sigorta / kapak switch’idir.',
      'Blender motoru dönüyor ama bıçak dönmüyorsa kavrama dişlisi sıyırmıştır.',
      'Saç kurutma makinesinde arka hava filtresini temizlemek motor yanmasını önler.',
    ],
    sections: [
      {
        heading: 'Airfryer Temizliği ve Rezistans Koruması',
        body: 'Sepet üstündeki ısıtıcı rezistans ve fan çevresinde biriken yağlar zamanla duman, kötü koku ve termal sigorta atmasına neden olur. Pişirme kağıdı kullanırken hava akışını tamamen kapatmamaya dikkat edin.',
      },
      {
        heading: 'Dyson Airwrap / Profesyonel Fön Makinelerinde Kablo ve Filtre',
        body: 'Kabloyu cihazın etrafına sıkıca sarmak dipten iç tellerin kopmasına ve temassızlığa yol açar. Arka hava giriş ızgarasının tozla dolması ise rezistansın aşırı ısınıp koruma sigortasını attırmasına sebep olur.',
      },
    ],
    proTip:
      'Küçük ev aletlerinizi Samsun Atakum merkez atölyemize elden bırakabilirsiniz; arıza tespiti sonrası onayınızla ekonomik ve 1 yıl garantili onarım yapılır.',
  },
  {
    id: 'mikrodalga-donuyor-isitmiyor',
    category: 'Küçük Ev Aletleri',
    readTime: '3 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Mikrodalga Fırın Dönüyor, Işığı Yanıyor Ama Isıtmıyor: Nedenleri',
    excerpt:
      'Mikrodalganız normal çalışıyor gibi görünüp yemeği buz gibi bırakıyorsa veya içeriden kıvılcım çıkıyorsa bilmeniz gerekenler.',
    iconName: 'microwave',
    deviceOption: 'Mikrodalga / Kettle / Diğer',
    highlights: [
      'Dönüp ısıtmama = Yüksek voltaj sigortası, diyot, kapasitör veya magnetron arızası.',
      'İçeride kıvılcım çıkması = Yanmış mika (dalga kılavuzu) kapağı.',
      'Mikrodalga içinde yüksek voltaj bulunduğu için kapağı evde açılmamalıdır.',
    ],
    sections: [
      {
        heading: 'Kıvılcım Çıkmasının En Basit Sebebi: Mika Plaka',
        body: 'İç sağ duvardaki gri karton görünümlü mika plaka üzerine yemek yağı sıçrayıp yandığında her çalıştırmada şimşek gibi kıvılcım çıkar. Cihazı hemen durdurup mika plakasını yeniletmek magnetronu kurtarır.',
      },
      {
        heading: 'Güvenlik Uyarısı: Evde İçini Açmayın',
        body: 'Mikrodalga fırınların yüksek voltaj kapasitörü fiş çekili olsa bile ölümcül elektrik yükü tutabilir. Ölçüm ve onarım mutlaka yalıtımlı ekipmanla teknisyen tarafından yapılmalıdır.',
      },
    ],
    proTip:
      'Mikrodalga fırını kesinlikle boş çalıştırmayın ve içine altın yaldızlı tabak, alüminyum folyo veya metal kaşık koymayın.',
  },
  {
    id: 'elektrik-kesintisi-voltaj-koruma',
    category: 'Güvenlik & Enerji',
    readTime: '3 dk okuma',
    date: 'Güvenlik Rehberi',
    title: 'Elektrik Kesintisi ve Voltaj Dalgalanmasından Beyaz Eşyanızı Nasıl Korursunuz?',
    excerpt:
      'Ani elektrik gidip gelmelerinde yüksek voltaj darbesi en çok buzdolabı, çamaşır makinesi ve klima elektronik anakartlarına zarar verir.',
    iconName: 'commercial',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Kesinti anında hassas cihazların fişini çekin, elektrik gelince 5 dk bekleyip takın.',
      'Buzdolabı ve kombi için gecikmeli voltaj korumalı priz kullanın.',
      'Adi üçlü uzatma kablolarına yüksek wattlı fırın, ütü veya kurutma bağlamayın.',
    ],
    sections: [
      {
        heading: 'Elektrik Geldiğinde Neden 5 Dakika Beklemeli?',
        body: 'Elektrik ilk geldiği saniyelerde şebekede anlık yüksek voltaj dalgalanması oluşur. Ayrıca buzdolabı kompresörü durduktan hemen sonra tekrar kalkış yapmaya zorlanırsa motor sargıları ve inverter kartı zarar görebilir.',
      },
      {
        heading: 'Doğru Priz ve Sigorta Kullanımı',
        body: 'Buzdolabı, çamaşır makinesi, bulaşık makinesi ve fırın mutlaka topraklı duvar prizine doğrudan bağlanmalıdır. Gecikmeli voltaj koruyucu prizler (2–3 dakika bekletmeli) özellikle buzdolapları için çok etkili bir korumadır.',
      },
    ],
    proTip:
      'Elektrik kesintisi sonrası cihazınız hiç açılmıyorsa önce prizde başka bir aletle elektrik olduğunu doğrulayın; priz sağlamsa anakart besleme devresi arızalanmış olabilir.',
  },
  {
    id: 'tasinma-beyaz-esya-rehberi',
    category: 'Güvenlik & Enerji',
    readTime: '3 dk okuma',
    date: 'Pratik Rehber',
    title: 'Ev Taşırken Buzdolabı ve Çamaşır Makinesi Nasıl Taşınmalı?',
    excerpt:
      'Yanlış taşıma yüzünden yeni evde çalışmayan buzdolapları ve kazanı kırılan çamaşır makineleri çok sık görülür. Taşınmadan önce bu 4 kuralı uygulayın.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Buzdolabı taşındıktan sonra fişe takmadan önce dik konumda en az 4–6 saat bekletilmelidir.',
      'Çamaşır makinesinde kazan sabitleme (nakliye) cıvataları mutlaka takılmalıdır.',
      'Buzdolabı mümkünse daima dik taşınmalı, yatırıldıysa 12 saat beklenmelidir.',
    ],
    sections: [
      {
        heading: 'Buzdolabını Neden Hemen Fişe Takmamalısınız?',
        body: 'Taşıma esnasında kompresör içindeki yağ soğutma borularına kaçabilir. Cihazı beklemeden fişe takmak yağın kılcal boruyu tıkamasına ve kompresörün yağsız kalıp yanmasına neden olur.',
      },
      {
        heading: 'Çamaşır ve Bulaşık Makinesinde Su Tahliyesi',
        body: 'Taşınmadan önce çamaşır makinesinin alt pompa kapağından kalan suyu mutlaka boşaltın; aksi halde taşıma sırasında bu su anakartın üzerine akarak kısa devre yaptırır.',
      },
    ],
    proTip:
      'Çamaşır makinenizi yeni eve kurduğunuzda nakliye cıvatalarını sökmeyi unutursanız ilk sıkmada makine şiddetle sarsılıp gövdeye zarar verir.',
  },
  // --- +24 YENİ DETAYLI TEKNİK REHBER YAZISI (TOPLAM 48) ---
  {
    id: 'buzdolabi-kapi-lastigi-degisimi',
    category: 'Soğutma',
    readTime: '3 dk okuma',
    date: 'Bakım Rehberi',
    title: 'Buzdolabı Kapı Lastiği (Conta) Hava Kaçırıyor: Kağıt Testi ve Değişim',
    excerpt:
      'Sertleşen veya yırtılan kapı contası içeri sürekli sıcak nemli hava aldırır; hem karlanmaya hem de elektrik faturasının %25 artmasına neden olur.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'A4 kağıdı kapı arasına sıkıştırıp çektiğinizde dirençsiz kayıyorsa conta hava kaçırıyor demektir.',
      'Karanlık mutfakta dolap içine telefon feneri koyup dışarıdan ışık sızıp sızmadığına bakabilirsiniz.',
      'Conta temizliği ayda bir ılık sabunlu bezle yapılmalı, çamaşır suyu kullanılmamalıdır.',
    ],
    sections: [
      {
        heading: 'Kapı Contası Neden Erken Sertleşir ve Yırtılır?',
        body: 'Kapak kenarına dökülen yağlı yemek suları ve ağır kimyasal temizleyiciler kauçuk contanın elastikiyetini bozar. Zamanla sertleşen lastik mıknatıs tutuşunu kaybeder ve özellikle alt köşelerden içeri sıcak hava almaya başlar.',
      },
      {
        heading: 'Hava Kaçağının Dolaba Verdiği 3 Büyük Zarar',
        body: 'İçeri sızan nemli hava buharlaşma peteğinde hızla kalın buz tabakası oluşturur, kompresör neredeyse hiç durmadan çalışır ve gıdalar erken bozulmaya başlar. Ayrıca kapı çevresinde terleme ve su damlaması görülür.',
      },
      {
        heading: 'Geçmeli ve Yapıştırma Conta Değişimi',
        body: 'Yeni nesil dolaplarda conta kanala geçmeli olduğu için dakikalar içinde yenilenir. Eski veya poliüretan baskılı modellerde ise özel profil ölçüsü alınarak sıcak hava şekillendirmesiyle sızdırmaz değişim yapılır.',
      },
    ],
    proTip:
      'Hafif formunu kaybetmiş ama yırtılmamış bir contayı düşük ısıda saç kurutma makinesiyle hafifçe ısıtıp elle düzeltmek geçici iyileşme sağlar; yırtık conta mutlaka değişmelidir.',
  },
  {
    id: 'buzdolabi-yan-duvar-isinmasi',
    category: 'Soğutma',
    readTime: '3 dk okuma',
    date: 'Kullanım Rehberi',
    title: 'Buzdolabının Yan Duvarları Neden Çok Isınır? Normal mi, Arıza mı?',
    excerpt:
      'Yeni nesil gizli kondenserli buzdolaplarında yan panellerin ısınması çoğu zaman normaldir; ancak el değmeyecek sıcaklığa çıkıyorsa bu 3 noktayı kontrol edin.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Arka ızgarası olmayan yeni dolaplarda sıcak gaz boruları yan duvarların içinden geçer.',
      'Dolabın iki yanında ve arkasında en az 5 cm hava boşluğu bırakılmalıdır.',
      'Motor bölümü tozla dolduğunda kondenser fanı soğutamaz ve gövde aşırı ısınır.',
    ],
    sections: [
      {
        heading: 'Yan Duvarların Isınması Neden Tasarımın Bir Parçasıdır?',
        body: 'İçerideki gıdalardan çekilen ısı dışarı atılmak zorundadır. Modern buzdolapları dış kondenser ızgarası yerine ısıyı yan sac panellerden ve kapı çerçevesinden yayarak hem kapı terlemesini önler hem de şık görünüm sunar.',
      },
      {
        heading: 'Hangi Durumda Aşırı Isınma Arıza İşaretidir?',
        body: 'Yan duvarlar el yakacak kadar ısınıyor, dolap motoru saatlerce hiç durmuyor ve iç soğutma düşüyorsa arka kompresör fanı durmuş, kondenser tozla tıkanmış veya soğutma gazı devresinde zorlanma oluşmuş olabilir.',
      },
      {
        heading: 'Sıcaklığı Düşürmek İçin Evde Yapılacaklar',
        body: 'Dolabı fırın, kalorifer peteği veya doğrudan güneş alan cam kenarından uzak tutun. Mutfak dolabı içine sıfır gömülü ise üst ve arka havalandırma boşluğunu açın.',
      },
    ],
    proTip:
      '6 ayda bir fişi çekip dolabın arka alt kapağındaki tozları elektrik süpürgesiyle almak yan duvar sıcaklığını ve elektrik tüketimini belirgin şekilde düşürür.',
  },
  {
    id: 'buzdolabi-koku-giderme',
    category: 'Soğutma',
    readTime: '3 dk okuma',
    date: 'Temizlik & Bakım',
    title: 'Buzdolabında Kötü Koku ve Sebzelik Su Birikmesi Nasıl Giderilir?',
    excerpt:
      'Dolabı temizlemenize rağmen gitmeyen ağır kokuların kaynağı çoğu zaman arka buharlaşma tavasına akan et/sebze suları veya tıkalı tahliye kanalıdır.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Ağır kokuların en gizli kaynağı kompresör üzerindeki buharlaşma tavasıdır.',
      'Sebzelik altında su birikiyorsa arka tahliye deliği tıkanmıştır.',
      'Açık bir kâse karbonat veya öğütülmüş kahve dolap kokusunu doğal olarak emer.',
    ],
    sections: [
      {
        heading: 'Temizliğe Rağmen Geçmeyen Koku Nereden Gelir?',
        body: 'Et, balık veya süt ürünleri dolap içine döküldüğünde sıvı arka drenaj kanalından süzülerek motor üstündeki sıcak buharlaşma tavasına ulaşır. Motor ısındıkça bu kalıntı tüm mutfağa ve dolap içine koku yayar.',
      },
      {
        heading: 'Sebzelik Altında Neden Su Birikir?',
        body: 'No-Frost ve statik dolaplarda eriyen nemin aktığı drenaj deliği küçük gıda kırıntıları veya buzla tıkandığında su geriye taşarak sebzelik çekmecesinin altında göllenir.',
      },
      {
        heading: 'Kalıcı Temizlik ve Koku Önleme Rutini',
        body: 'İç rafları parfümlü kimyasallar yerine ılık karbonatlı suyla silin. Buharlaşma tavasına ulaşamıyorsanız teknik servis buharlı kanal yıkaması ile tüm hattı kokudan arındırır.',
      },
    ],
    proTip:
      'Kesilmiş soğan, sarımsak ve sulu yemekleri daima kapaklı saklama kaplarında koyun; dolabın iç plastik duvarları açık kokuyu uzun süre hapseder.',
  },
  {
    id: 'buzdolabi-ses-tikirti-ugultu',
    category: 'Soğutma',
    readTime: '4 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Buzdolabından Tıkırtı, Çıtırtı ve Uğultu Geliyor: Hangi Ses Tehlikeli?',
    excerpt:
      'Her buzdolabı sesi arıza değildir; ancak fan sürtmesi ve kalkış rölesi tıkırtısı erken fark edilmezse yüksek maliyetli motor arızasına dönüşebilir.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Hafif çıtırtı ve su şırıltısı defrost/gaz akışına bağlı normal seslerdir.',
      'Kapağı açınca kesilen sürtme sesi evaporatör fanının buza çarptığını gösterir.',
      'Arka alttan 2 dakikada bir gelen "tık" sesi kompresör kalkış rölesi arızasıdır.',
    ],
    sections: [
      {
        heading: 'Normal Kabul Edilen Çalışma Sesleri',
        body: 'No-Frost buzdolaplarında rezistans devreye girdiğinde plastik genleşmesinden çıtırtı, gaz borularında dolaşımdan hafif fokurtu ve inverter motordan ince bir vızıltı duyulması tamamen normaldir.',
      },
      {
        heading: 'Arıza Habercisi Olan 3 Kritik Ses',
        body: '1) Sürekli tıkırdayan pervane sesi: Dondurucu fanı biriken buza sürtüyordur. 2) Metalik zırıltı: Arka bakır borular birbirine veya gövdeye temas ediyordur. 3) Kısa uğultu ardından "tık" sesi: Kompresör kalkış yapamayıp termik açıyordur.',
      },
      {
        heading: 'Terazi Ayarı İle Titreşim Sesini Kesme',
        body: 'Dolabın ön iki ayağından biri zemine tam basmıyorsa kompresör çalıştığında tüm gövde rezonansa girip uğultu yapar. Ön ayakları hafifçe çevirip teraziyi sabitleyin.',
      },
    ],
    proTip:
      'Arka alttan tekrarlı "vınn-tık" sesi duyuyor ve dolap soğutmuyorsa fişi çekin; sadece termik/röle değişimiyle kurtulabilecek kompresörü zorlayıp yakmayın.',
  },
  {
    id: 'buzdolabi-tatil-modu-temizlik',
    category: 'Soğutma',
    readTime: '3 dk okuma',
    date: 'Tasarruf Rehberi',
    title: 'Uzun Süre Eve Dönmeyecekler İçin Buzdolabı Tatil Modu ve Kapatma Rehberi',
    excerpt:
      'Tatile giderken buzdolabının fişini çekmek mi yoksa Tatil (Holiday) modunu açmak mı daha doğru? Küf ve koku oluşmadan güvenli kullanım adımları.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      '1–3 haftalık tatillerde dondurucu doluysa Tatil Modu (şemsiye simgesi) en idealidir.',
      'Tatil modunda alt bölme ~15°C’de bekler, dondurucu -18°C’de çalışmaya devam eder.',
      'Fiş tamamen çekilecekse kapaklar mutlaka aralık bırakılmalıdır.',
    ],
    sections: [
      {
        heading: 'Tatil Modu (Holiday / Eco) Ne İşe Yarar?',
        body: 'Dondurucudaki kışlık gıdalarınızı korurken boşaltılan alt soğutucu bölmenin gereksiz elektrik harcamasını engeller. Enerji tüketimini yaklaşık %35–40 oranında azaltır.',
      },
      {
        heading: '1 Aydan Uzun Yokluklarda Fiş Çekme Kuralları',
        body: 'Dolabı tamamen kapatacaksanız tüm gıdaları boşaltın, buzların tamamen erimesini bekleyin, içini kurulayın ve kapakların arasına küçük bir havlu sıkıştırarak aralık bırakın.',
      },
      {
        heading: 'Kapalı Kalan Dolapta Neden Küf Oluşur?',
        body: 'Fişi çekilmiş ama kapıları kapalı bırakılmış bir buzdolabında kalan azıcık nem birkaç gün içinde siyah küf lekelerine ve çıkmayan ağır kokuya dönüşür.',
      },
    ],
    proTip:
      'Tatil modunu açmadan önce alt soğutucu raftaki süt, sebze ve yemeklerin tamamını çıkardığınızdan emin olun; 15°C taze gıdalar için uygun değildir.',
  },
  {
    id: 'klima-kis-isitma-ayari',
    category: 'Klima',
    readTime: '4 dk okuma',
    date: 'Klima Rehberi',
    title: 'Kışın Klima İle Ekonomik Isınma: En İdeal Derece ve Defrost Gerçeği',
    excerpt:
      'Samsun gibi ılıman kışlara sahip kıyı şehirlerinde inverter klima doğalgaz ve elektrikli sobadan çok daha verimli ısınabilir. İşte doğru ayarlar.',
    iconName: 'ac',
    deviceOption: 'Klima',
    highlights: [
      'Kışın en ekonomik ve konforlu ısıtma derecesi 22°C – 24°C aralığıdır.',
      'Sıcak hava yukarı yükseldiği için panjurları mutlaka aşağı yönlendirin.',
      'Ekranda DF veya H1 yazdığında klima dış ünite buzunu eritir; cihazı kapatmayın.',
    ],
    sections: [
      {
        heading: '30°C’ye Almak Odayı Daha Hızlı Isıtmaz',
        body: 'İnverter klimalar ortam ısınana kadar zaten maksimum verimde çalışır. Dereceyi 30°C yapmak sadece kompresörün hiç dinlenmemesine ve elektrik faturasının katlanmasına yol açar.',
      },
      {
        heading: 'Panjur Yönü ve Fan Hızı Nasıl Olmalı?',
        body: 'Isıtma modunda iç ünite kanatlarını (flap) yere doğru açılı konumlandırın. Fan hızını "Auto" modunda bırakmak sıcak havanın odanın alt tabakasına homojen dağılmasını sağlar.',
      },
      {
        heading: 'Kışın Defrost (Buz Çözme) Sırasında Neden Üfleme Durur?',
        body: 'Dış hava 4°C’nin altına indiğinde dış ünite peteği kırağı tutar. Klima 5–10 dakikalığına yönü ters çevirip dış buzu eritir; bu esnada dışarıdan buhar çıkması tamamen normaldir.',
      },
    ],
    proTip:
      'Klimanız kışın hiç sıcak üflemiyorsa veya soğuk üflemeye geçiyorsa 4 yollu vana sıkışmış ya da gaz basıncı düşmüş olabilir.',
  },
  {
    id: 'klima-dis-unite-ses-titresim',
    category: 'Klima',
    readTime: '3 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Klima Dış Ünitesi Çok Ses ve Titreşim Yapıyor: Takoz, Fan ve Kompresör Kontrolü',
    excerpt:
      'Balkonda veya duvar konsolunda gürültü ve titreşim yapan dış ünite hem komşuları rahatsız eder hem de bakır boru çatlaklarına yol açabilir.',
    iconName: 'ac',
    deviceOption: 'Klima',
    highlights: [
      'Sertleşen veya eksik takılan kauçuk titreşim takozları duvarı hoparlör gibi çınlatır.',
      'Fan pervanesindeki çatlak veya balans bozukluğu şiddetli uğultuya neden olur.',
      'Aşırı titreşim zamanla bakır rekor bağlantılarından gaz kaçağına sebep olur.',
    ],
    sections: [
      {
        heading: 'En Yaygın Sebep: Kauçuk Takoz ve Gevşek Vidalar',
        body: 'Güneş ve yağmur altında kalan kauçuk takozlar 3–4 yılda taşlaşır. Yeni nesil yüksek yoğunluklu titreşim önleyici takozlar ve kapak vidası sıkılaştırması sesi %60’a kadar azaltır.',
      },
      {
        heading: 'Fan Pervanesi ve Dış Kapak Rezonansı',
        body: 'Dış ünitenin koruma ızgarasına sürten bir yaprak, eğilmiş fan kanadı veya gevşemiş sac kapak yüksek devirde metalik zırıltı çıkarır.',
      },
      {
        heading: 'Kompresör Mekanik Sesi ve Gaz Dengesizliği',
        body: 'Düşük gaz veya aşırı kirli kondenser peteği kompresörü yüksek basınç altında zorlar. Basınçlı dış ünite yıkaması ve gaz ayarı motor sesini belirgin biçimde yumuşatır.',
      },
    ],
    proTip:
      'Dış ünitenin üzerine saksı, ağırlık veya eşya koymayın; hem hava çıkışını daraltır hem de titreşimle kapak sacını eğip ses yaptırır.',
  },
  {
    id: 'klima-kumanda-modlari-anlamlari',
    category: 'Klima',
    readTime: '4 dk okuma',
    date: 'Kullanım Rehberi',
    title: 'Klima Kumanda İşaretleri (Cool, Dry, Heat, Fan, Swing) Ne İşe Yarar?',
    excerpt:
      'Özellikle nemli Samsun yazlarında doğru kumanda modunu seçmek, ortamı üşütmeden ferahlatır ve elektrik faturasını ciddi oranda düşürür.',
    iconName: 'ac',
    deviceOption: 'Klima',
    highlights: [
      'Dry (Su Damlası) modu nemli havalarda odayı dondurmadan bunaltıcı nemi alır.',
      'Cool (Kar Tanesi) soğutma, Heat (Güneş) ise ısıtma modudur.',
      'Sleep (Uyku) modu gece boyunca sıcaklığı kademeli ayarlayıp tutulmayı önler.',
    ],
    sections: [
      {
        heading: 'Samsun’un Nemli Yazlarında Dry (Nem Alma) Modu Mucizesi',
        body: 'Hava sıcaklığı 27°C ama nem %80 olduğunda odayı 18°C’ye çekmek yerine Dry (damla) modunu açın. Klima düşük fan devrinde havadaki ağır nemi çekerek çok daha az elektrikle ferahlık sağlar.',
      },
      {
        heading: 'Auto Modu Neden Bazen Kafaları Karıştırır?',
        body: 'Auto (Üçgen/A) modunda klima oda sıcaklığına göre kendi kendine ısıtma veya soğutmaya geçebilir. İstikrarlı konfor için yazın Cool, kışın Heat seçmek daha doğrudur.',
      },
      {
        heading: 'Turbo / Jet, Eco ve Sleep Tuşları',
        body: 'Turbo odaya ilk girildiğinde 15 dakika hızlı iklimlendirme içindir. Ardından Eco moduna geçmek kompresör frekansını sınırlayarak faturayı korur.',
      },
    ],
    proTip:
      'Klimanız soğuk üflemiyorsa servis çağırmadan önce kumanda ekranında güneş (Heat) veya sadece pervane (Fan) simgesinde kalmadığını mutlaka kontrol edin.',
  },
  {
    id: 'inverter-klima-ac-kapa-hatasi',
    category: 'Klima',
    readTime: '3 dk okuma',
    date: 'Tasarruf Rehberi',
    title: 'İnverter Klimayı Sürekli Açıp Kapatmak Faturayı Neden Artırır?',
    excerpt:
      'Oda serinleyince klimayı kapatıp 20 dakika sonra tekrar açmak, inverter teknolojisinin tasarruf mantığına tamamen terstir.',
    iconName: 'ac',
    deviceOption: 'Klima',
    highlights: [
      'İnverter klimalar oda hedef dereceye ulaşınca durmaz, çok düşük güçte sabit çalışır.',
      'Her yeniden açılışta kompresör odayı soğutmak için maksimum akım çeker.',
      '2–3 saat boyunca odadaysanız 25°C sabit açık bırakmak aç-kapa yapmaktan ekonomiktir.',
    ],
    sections: [
      {
        heading: 'İnverter Kompresör Nasıl Tasarruf Yapar?',
        body: 'Eski On-Off klimalar sürekli tam güçte açılıp kapanırdı. İnverter klimalar ise hedef dereceye gelince hızını %20–30’a düşürür ve bir ampul kadar düşük elektrikle ısıyı sabit tutar.',
      },
      {
        heading: 'Ne Zaman Kapatmalı, Ne Zaman Açık Bırakmalı?',
        body: 'Odadan 30–60 dakika ayrılacaksanız kapatmak yerine dereceyi 2°C yükseltmek daha verimlidir. Ancak evden 3–4 saatten uzun süre çıkacaksanız klimayı kapatmanız doğrudur.',
      },
      {
        heading: 'Güneş Perdesi ve Kapı Sızdırmazlığı Etkisi',
        body: 'Doğrudan güneş alan camın perdesini çekmek ve kapıyı kapalı tutmak inverter klimanın düşük devirde kalma süresini 2 kat artırır.',
      },
    ],
    proTip:
      'Klimanız hedef dereceye gelmesine rağmen hiç devir düşürmüyorsa iç oda sensörü hatalı okuyor veya kapasite odaya yetersiz geliyor olabilir.',
  },
  {
    id: 'klima-sokme-takma-gaz-toplama',
    category: 'Klima',
    readTime: '3 dk okuma',
    date: 'Montaj Rehberi',
    title: 'Klima Yer Değiştirme ve Taşınmada Gaz Toplama (Pump-Down) Neden Kritik?',
    excerpt:
      'Klimayı bilinçsizce söktürmek hem tüm soğutucu gazın havaya uçmasına hem de yeni montajda yüksek gaz dolum maliyetine yol açar.',
    iconName: 'ac',
    deviceOption: 'Klima',
    highlights: [
      'Profesyonel sökümde soğutucu gaz dış ünite içine güvenli şekilde toplanır.',
      'Yeni montajda mutlaka vakum pompasıyla tesisattaki hava ve nem çekilmelidir.',
      'Bakır boruların ezilmeden sökülmesi yeni evde ek boru masrafını önler.',
    ],
    sections: [
      {
        heading: 'Pump-Down (Gaz Toplama) İşlemi Nasıl Yapılır?',
        body: 'Teknisyen klimayı soğutma modunda çalıştırıp önce ince likit vanasını, basınç manometresi sıfıra indiğinde ise kalın emiş vanasını kapatır. Böylece mevcut gazınız dış ünitede kayıpsız saklanır.',
      },
      {
        heading: 'Yeni Montajda Vakumlama Neden Zorunludur?',
        body: 'R32 ve R410A gazlı inverter klimalarda boru içinde nem/hava kalırsa gazın kimyası bozulur, soğutma verimi düşer ve kompresör yağı asitlenerek motor ömrünü kısaltır.',
      },
      {
        heading: 'Dış Ünite ve İç Ünite Konum Seçimi',
        body: 'İç ünite doğrudan yatak veya oturma grubunun üstüne üflememeli; dış ünite ise bakım yapılabilir, hava sirkülasyonu açık ve güneşten mümkün olduğunca korunaklı yere takılmalıdır.',
      },
    ],
    proTip:
      'Taşınmadan önce klima sökümünü nakliyeciye değil teknisyene yaptırın; gazı kaçmış ve rekoru ezilmiş bir klimanın yeniden devreye alınması çok daha pahalıya mal olur.',
  },
  {
    id: 'camasir-makinesi-kapak-acilmama',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Arıza Rehberi',
    title: 'Çamaşır Makinesi Kapağı Kilitli Kaldı Açılmıyor: Hasarsız Açma Yöntemleri',
    excerpt:
      'Yıkama bittiği halde kapak açılmıyorsa asla kolu zorlayıp kırmayın! İçeride su kalmış olabilir veya PTC kapı kilidi soğumayı bekliyordur.',
    iconName: 'washing',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    highlights: [
      'Program bitiminden sonra PTC termik kilidin açılması 2–3 dakika sürebilir.',
      'Kazanın içinde su kaldıysa güvenlik sensörü kapağın açılmasına izin vermez.',
      'Birçok modelde alt pompa kapağının yanında acil kapak açma ipi/mandalı bulunur.',
    ],
    sections: [
      {
        heading: '1. İçeride Su veya Yüksek Sıcaklık Kontrolü',
        body: 'Tahliye pompası tıkalıysa kazan dibinde su kalır ve prosestat kapak kilidini serbest bırakmaz. Önce "Pompa / Sıkma" programını çalıştırın veya alt tahliye hortumundan suyu boşaltın.',
      },
      {
        heading: '2. Fişi Çekip 5 Dakika Bekleme ve Acil Açma Mandalı',
        body: 'Fişi prizden çekip 5 dakika bekleyin; kilit soğuyunca açılabilir. Açılmazsa ön alt pompa kapağını açın; bazı Bosch, Siemens ve Arçelik modellerinde aşağı çekilen turuncu/siyah acil açma çubuğu bulunur.',
      },
      {
        heading: '3. Kapak Kolu Kırığı ve Kapı Kilidi Değişimi',
        body: 'Kapağı zorladığınızda plastik mandal boşa çıktıysa veya kilit bobini yandıysa teknisyenimiz gövdeye zarar vermeden kapağı açıp parçayı yerinde yeniler.',
      },
    ],
    proTip:
      'Çocuk kilidi (CL) açık kaldığında da bazı modeller kapağı bırakmaz; paneldeki kilit tuşuna 3 saniye basılı tutarak devre dışı bırakmayı deneyin.',
  },
  {
    id: 'camasir-makinesi-deterjan-yumusatici-almiyor',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Bakım Rehberi',
    title: 'Çamaşır Makinesi Yumuşatıcı veya Deterjanı Almıyor: Çekmece & Ventil Kontrolü',
    excerpt:
      'Yıkama bittiğinde yumuşatıcı gözü suyla dolu kalıyor ya da toz deterjan taşlaşıp çekmecede duruyorsa çözüm çoğu zaman 5 dakikalık temizliktedir.',
    iconName: 'washing',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    highlights: [
      'Yumuşatıcı gözündeki küçük sifon borusu tıkandığında su çekilmez ve taşar.',
      'Düşük su basıncı veya kireçli üst fıskiye delikleri deterjanı eritemez.',
      'Çiftli/üçlü su alma ventilinin bir bobini yandıysa sadece ilgili göz su almaz.',
    ],
    sections: [
      {
        heading: 'Çekmece Sifonunu ve Üst Duş Deliklerini Temizleyin',
        body: 'Deterjan çekmecesini ortadaki mandala basarak tamamen çıkarın. Yumuşatıcı gözündeki plastik kapağı söküp sıcak suyla yıkayın. Çekmece yuvasının tavanındaki su püskürtme deliklerini eski bir diş fırçasıyla temizleyin.',
      },
      {
        heading: 'Konsantre Yumuşatıcıyı Seyreltme İpucu',
        body: 'Çok yoğun kıvamlı yumuşatıcılar soğuk suda jelleşip sifonu tıkar. Yumuşatıcıyı bir miktar ılık suyla seyreltip Max çizgisini geçmeden doldurmak sorunu tamamen önler.',
      },
      {
        heading: 'Temizliğe Rağmen Almıyorsa: Su Alma Ventili',
        body: 'Çekmece ve musluk basıncı tam olduğu halde ana yıkama veya yumuşatıcı gözüne hiç su akmıyorsa çoklu su alma ventilinin ilgili bobini yanmıştır ve kolayca değiştirilir.',
      },
    ],
    proTip:
      'Toz deterjanı nemli çekmeceye döktüğünüzde topaklanıp taşlaşır; çekmeceyi koymadan önce kuru olmasına dikkat edin veya sıvı deterjan tercih edin.',
  },
  {
    id: 'camasir-makinesi-sigorta-attiriyor',
    category: 'Beyaz Eşya',
    readTime: '4 dk okuma',
    date: 'Güvenlik & Arıza',
    title: 'Çamaşır veya Bulaşık Makinesi Sigortayı Attırıyor: Rezistans Kaçağı Belirtileri',
    excerpt:
      'Makineyi başlattıktan 10–15 dakika sonra evin kaçak akım rölesi atıyorsa sorun neredeyse her zaman kireçten çatlayan ısıtıcı rezistanstır.',
    iconName: 'washing',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    highlights: [
      'Yıkamaya başladıktan 10–15 dk sonra sigorta atması tipik rezistans kaçağıdır.',
      'Fişi takar takmaz sigorta atıyorsa parazit filtresi (kondansatör) veya kart kısa devredir.',
      'Kaçak akım atan cihazı üçlü prizle veya zorlayarak tekrar çalıştırmayın.',
    ],
    sections: [
      {
        heading: 'Rezistans Neden Elektrik Kaçağı Yapar?',
        body: 'Kireçle kaplanan ısıtıcı rezistans ısısını suya aktaramaz, metal kılıfı aşırı ısınıp mikro çatlak oluşturur. İçeri sızan su elektrik hattını topraklamaya iletir ve kaçak akım rölesi can güvenliğiniz için elektriği keser.',
      },
      {
        heading: 'Diğer Olası Nedenler: Pompa Sızıntısı ve Motor',
        body: 'Bulaşık makinesinde alt tabana sızan su sirkülasyon motoru soketine değdiğinde, çamaşır makinesinde ise körük deliğinden sızan su motor soketine ulaştığında aynı şekilde sigorta atar.',
      },
      {
        heading: 'Soğuk Program Testi İle Ön Fikir Edinme',
        body: 'Teknik servis gelmeden önce makineyi tekrar zorlamayın. Teknisyenimiz izolasyon ölçüm cihazı ile kaçağın kaynağını 5 dakikada tespit edip orijinal parçayla değiştirir.',
      },
    ],
    proTip:
      'Kaçak akım rölesini iptal ettirmek veya topraklamasız prize takmak hayati elektrik çarpması riski taşır; mutlaka arızalı parça onarılmalıdır.',
  },
  {
    id: 'bulasik-makinesi-bardak-cizme-bugulanma',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Kullanım Rehberi',
    title: 'Bulaşık Makinesi Bardakları Neden Çizer ve Puslu Bırakır? Tuz & Su Sertliği Ayarı',
    excerpt:
      'Yeni aldığınız cam bardaklar birkaç yıkamada süt gibi bulanıklaşıyorsa sorun deterjan değil, su sertlik ayarı ve tuz kapağı sızıntısı olabilir.',
    iconName: 'dishwasher',
    deviceOption: 'Bulaşık Makinesi',
    highlights: [
      'Beyaz kireç pusunu sirkeyle sildiğinizde çıkıyorsa su sert (tuz yetersiz) demektir.',
      'Sirkeyle çıkmayan kalıcı puslanma aşırı yumuşak su + yüksek sıcaklık kaynaklı cam korozyonudur.',
      'Tuz kapağı tam sıkılmadığında tuzlu su yıkamaya karışıp bardakları matlaştırır.',
    ],
    sections: [
      {
        heading: 'Kireç Lekesi mi, Kalıcı Cam Korozyonu mu?',
        body: 'Bir bardağın üzerine birkaç damla beyaz sirke damlatıp silin. Leke anında parlayıp çıkıyorsa makinede tuz bitmiş veya sertlik ayarı düşük kalmıştır. Çıkmıyorsa cam yüzeyi aşırı sıcaklık ve yumuşak sudan aşınmıştır.',
      },
      {
        heading: 'Hepsi Bir Arada Tablet Kullanırken Tuz Gerekir mi?',
        body: 'Samsun şebeke suyu orta-sert seviyededir. Çok fonksiyonlu tabletler orta sertliğe kadar yeterlidir ancak cam parlaklığı ve makine reçinesinin korunması için tuz haznesini dolu tutup ayarı 2–3 kademesinde kullanmak idealdir.',
      },
      {
        heading: 'Parlatıcı Dozajı ve Program Sıcaklığı',
        body: 'Hassas cam bardakları 70°C yoğun tencere programında yıkamayın; 45–50°C cam/eko programları ve 2–3 kademeli parlatıcı ayarı çizilmeyi önler.',
      },
    ],
    proTip:
      'Makineye tuz ekledikten hemen sonra kısa bir durulama programı çalıştırın; hazne dışına taşan tuz taneleri paslanmaz çelik tabanda zamanla delinme (korozyon) yapabilir.',
  },
  {
    id: 'ankastre-davlumbaz-cekmiyor-ses',
    category: 'Beyaz Eşya',
    readTime: '3 dk okuma',
    date: 'Bakım Rehberi',
    title: 'Ankastre Davlumbaz Çekmiyor ve Yağ Damlatıyor: Filtre, Baca & Motor Bakımı',
    excerpt:
      'Yemek kokusunu mutfaktan atamayan, yüksek sesle çalışan veya ocak üzerine yağ damlatan davlumbazlarda çözümler ve güvenlik uyarıları.',
    iconName: 'oven',
    deviceOption: 'Fırın / Ocak / Ankastre',
    highlights: [
      'Alüminyum yağ filtreleri ayda bir sıcak suyla yıkanmazsa çekiş %50’ye kadar düşer.',
      'Bacalı kullanımda daraltılmış veya keskin kıvrımlı baca borusu sesi ve geri tepmeyi artırır.',
      'Karbon filtreli (bacasız) davlumbazlarda karbon filtreler 6 ayda bir yenilenmelidir.',
    ],
    sections: [
      {
        heading: 'Yağ Filtresi Tıkanıklığı ve Motor Aşırı Isınması',
        body: 'Gözenekleri yağla dolmuş alüminyum filtreler motorun hava çekmesini engeller. Zorlanan motor hem çok ses çıkarır hem de sargıları ısınıp zamanla kapasitör veya motor arızası verir.',
      },
      {
        heading: 'Davlumbaz Çekişini Artıran Doğru Kullanım',
        body: 'Yemeği ocağa koymadan 3–5 dakika önce davlumbazı 1. kademede açarak mutfakta hava akımı başlatın. Pişirme bitince de 5 dakika daha çalıştırmak bacadaki buharın yağlaşmasını önler.',
      },
      {
        heading: 'Tuş Takımı ve Motor Kapasitörü Arızaları',
        body: 'Davlumbaz ışığı yanıyor ama motor hiç dönmüyor ya da sadece uğulduyorsa motor kalkış kapasitörü veya kontrol kartı arızalıdır; yerinde kısa sürede onarılır.',
      },
    ],
    proTip:
      'Alüminyum filtreleri bulaşık makinesinde 70°C yoğun programda yıkarsanız metal kararabilir; 50°C programda tek başına yıkamak parlaklığını korur.',
  },
  {
    id: 'dyson-tetik-kirilmasi-siklon-temizligi',
    category: 'Küçük Ev Aletleri',
    readTime: '4 dk okuma',
    date: 'Dyson Rehberi',
    title: 'Dyson Süpürge Tetiği Boşa Çıktı veya Çekişi Düştü: Tetik & Siklon Rehberi',
    excerpt:
      'Dyson V10 ve V11 modellerinde en sık görülen kırık kırmızı tetik arızası, siklon içi ince toz birikimi ve motor ömrünü koruyan profesyonel bakım.',
    iconName: 'vacuum',
    deviceOption: 'Dyson / Robot Süpürge',
    highlights: [
      'V10 ve V11 serilerinde orijinal plastik tetik zamanla çatlayıp basınca çalışmaz hale gelir.',
      'Güçlendirilmiş yeni nesil tetik montajı ile sorun kalıcı olarak çözülür.',
      'Siklon konilerinin içindeki ince un/inşaat tozu yıkanarak değil özel basınçlı temizlikle açılır.',
    ],
    sections: [
      {
        heading: 'Kırmızı Tetik Neden Kırılır ve Nasıl Onarılır?',
        body: 'Dyson V10 ve V11’de tetik mekanizması ince bir plastik bacak üzerinden anahtara basar. Sürekli basılı tutulduğu için bu bacak çatlar ve tetik gevşek kalır. Gövde sökülerek güçlendirilmiş ağır hizmet tipi tetik takılır.',
      },
      {
        heading: 'Filtre Temiz Olduğu Halde Çekiş Neden Düşer?',
        body: 'Filtreyi yıkamanıza rağmen süpürge kesik kesik çalışıyor veya kötü koku yayıyorsa siklon bloklarının içindeki küçük koniler ince tozla dolmuştur. Siklon kesinlikle suya sokulmamalı, sökülüp kuru basınçlı temizlik yapılmalıdır.',
      },
      {
        heading: 'Islak Çekim Sonrası Ne Yapılmalı?',
        body: 'Dyson süpürgeye az miktarda bile su çekildiyse tetiğe tekrar basmayın! Dijital motor kartı anında yanabilir. Cihazı hemen servisimize ulaştırdığınızda kurutma ve oksit temizliğiyle motor kurtarılabilir.',
      },
    ],
    proTip:
      'Dyson HEPA filtresini soğuk suyla yıkadıktan sonra kalorifer üzerine koymayın; oda sıcaklığında en az 24 saat kuruduktan sonra takın.',
  },
  {
    id: 'robot-supurge-paspas-su-vermiyor',
    category: 'Küçük Ev Aletleri',
    readTime: '3 dk okuma',
    date: 'Robot Süpürge',
    title: 'Robot Süpürge Paspas Yaparken Su Vermiyor: Su Pompası ve Nozul Tıkanıklığı',
    excerpt:
      'Roborock, Xiaomi ve Dreame robot süpürgelerde su haznesi dolu olduğu halde paspas bezi kuru kalıyorsa sebebi kireç, deterjan köpüğü veya mikro pompa tıkanıklığıdır.',
    iconName: 'vacuum',
    deviceOption: 'Dyson / Robot Süpürge',
    highlights: [
      'Su haznesine yüzey temizleyici veya çamaşır suyu koymak mikro su pompasını tıkar.',
      'Arıtılmış veya kaynatılıp soğutulmuş su kullanmak kireç tıkanmasını önler.',
      'İstasyonlu modellerde kirli su tankı contası hava kaçırırsa yıkama vakumu çalışmaz.',
    ],
    sections: [
      {
        heading: 'Deterjan Kullanımı Su Pompasını Neden Bozar?',
        body: 'Robot süpürgelerin içindeki su hortumları 1–2 mm inceliğindedir. Normal yer silme deterjanları kuruduğunda jelleşir ve elektrikli mikro peristaltik pompayı ya da damlatma nozullarını tamamen tıkar.',
      },
      {
        heading: 'Evde Yapabileceğiniz 2 Güvenli Kontrol',
        body: 'Paspas bezini takmadan önce elinizle hafifçe ıslatıp sıkın ve uygulama üzerinden su akış seviyesini "Yüksek" olarak test edin. Su haznesi altındaki küçük filtre tıkaçlarını ılık suyla durulayın.',
      },
      {
        heading: 'Pompa Değişimi ve İç Hat Temizliği',
        body: 'Su akışı hiç başlamıyorsa cihaz içi su pompası yanmış veya elektronik kart pompa çıkışı arızalanmış olabilir. Atakum atölyemizde test edilip garantili onarım yapılır.',
      },
    ],
    proTip:
      'Paspas bezi kirliyse robotun altından koku yayılır; her paspas sonrası bezi çıkarıp yıkayıp kurutun ve su haznesini boş bırakın.',
  },
  {
    id: 'espresso-makinesi-kopuk-sut-sistemi',
    category: 'Küçük Ev Aletleri',
    readTime: '3 dk okuma',
    date: 'Kahve Makinesi',
    title: 'Tam Otomatik Kahve Makinesi Süt Köpürtmüyor: LatteGo ve Buhar Çubuğu Bakımı',
    excerpt:
      'Philips LatteGo, DeLonghi ve Siemens espresso makinelerinde süt sadece ısınıp köpürmüyor veya hiç süt çekmiyorsa bu 3 noktaya bakın.',
    iconName: 'coffee',
    deviceOption: 'Küçük Ev Aleti (Ütü, Kahve, Fön, Mikrodalga)',
    highlights: [
      'Süt kanallarındaki ince hava emiş deliği süt yağıyla tıkandığında köpük oluşmaz.',
      'Soğuk (+4°C) ve protein oranı yüksek tam yağlı süt en yoğun köpüğü verir.',
      'Buhar basıncı zayıfsa termoblok kireçlenmiş veya selenoid valf arızalanmıştır.',
    ],
    sections: [
      {
        heading: 'Hava Emiş Kanalı ve Süt Karafı Temizliği',
        body: 'Süt köpüğü buhar ile havanın mikro bir kanalda karışmasıyla oluşur. Karaf veya buhar ucundaki toplu iğne ucu kadar hava deliği kurumuş süt yağıyla kapanırsa süt sadece sıcak akar. Parçaları ılık su ve süt sistemi temizleyicisinde bekletin.',
      },
      {
        heading: 'Buhar Çıkışı Zayıfladıysa Kireç ve Conta Kontrolü',
        body: 'Süt köpürtme sırasında buhar cılız çıkıyor ve kesik kesik geliyorsa termoblok kireçlenmiş veya buhar bağlantısındaki küçük O-ring contalar sertleşip basınç kaçırıyor demektir.',
      },
      {
        heading: 'Demleme Grubu Yağlama ve Yıllık Revizyon',
        body: 'Her 500 fincanda bir demleme grubu contalarının gıda uyumlu silikon gresle yağlanması hem su kaçaklarını hem de dişli motor zorlanmasını önler.',
      },
    ],
    proTip:
      'Sütlü içecek hazırladıktan hemen sonra sıcak su/buhar durulamasını çalıştırın; süt kanalı içinde 1 saat bekleyen süt yağı taşlaşarak tıkanıklığa yol açar.',
  },
  {
    id: 'mikrodalga-kivilcim-mika-plaka',
    category: 'Küçük Ev Aletleri',
    readTime: '3 dk okuma',
    date: 'Güvenlik & Arıza',
    title: 'Mikrodalga Fırında Kıvılcım Çıkıyor: Mika Plaka Yanığı ve Güvenli Onarım',
    excerpt:
      'Mikrodalganın sağ iç duvarında parlak kıvılcım ve yanık kokusu görüyorsanız cihazı hemen durdurun; küçük bir mika plaka değişimiyle magnetron kurtulabilir.',
    iconName: 'microwave',
    deviceOption: 'Küçük Ev Aleti (Ütü, Kahve, Fön, Mikrodalga)',
    highlights: [
      'Sağ iç duvardaki gri karton görünümlü parça dalga kılavuzu (mika plaka) kapağıdır.',
      'Üzerine sıçrayan yağ yemek kalıntıları zamanla karbonlaşıp kıvılcım çıkarır.',
      'Kıvılcım varken çalıştırmaya devam etmek pahalı magnetron antenini yakar.',
    ],
    sections: [
      {
        heading: 'Mika Plaka Nedir ve Neden Yanar?',
        body: 'Mikrodalganın iç yan duvarındaki gri dikdörtgen levha, magnetron dalgalarını içeri geçirirken yemek buharı ve yağın arkadaki yüksek voltajlı bölüme girmesini engeller. Yağ birikip karardığında dalgalar burada ark (kıvılcım) yapar.',
      },
      {
        heading: 'Metal Kaplar ve Yaldızlı Tabaklara Dikkat',
        body: 'Alüminyum folyo, altın/gümüş yaldızlı porselen tabaklar ve metal çatal-kaşık mikrodalga enerjisini yansıtarak saniyeler içinde kıvılcım ve yanık oluşturur.',
      },
      {
        heading: 'Ekonomik ve Güvenli Onarım',
        body: 'Erken fark edildiğinde sadece yanmış mika levha orijinal ölçüde yenilenip magnetron ucu kontrol edilerek cihaz ilk günkü güvenliğine kavuşturulur.',
      },
    ],
    proTip:
      'Mika levhayı kesinlikle söküp mikrodalgayı levhasız çalıştırmayın; dalga kılavuzuna giren nem kısa sürede magnetronu kalıcı olarak bozar.',
  },
  {
    id: 'sac-kurutma-duzlestirici-kablo-arizasi',
    category: 'Küçük Ev Aletleri',
    readTime: '3 dk okuma',
    date: 'Güvenlik Rehberi',
    title: 'Saç Kurutma ve Düzleştirici Kablo Oynatınca Kapanıyor: Neden Tehlikeli?',
    excerpt:
      'Sap dibinden kablosu kırılan saç kurutma makineleri ve düzleştiriciler kıvılcım, elde yanık ve sigorta atma riski taşır.',
    iconName: 'hairDryer',
    deviceOption: 'Küçük Ev Aleti (Ütü, Kahve, Fön, Mikrodalga)',
    highlights: [
      'Kabloyu makinenin gövdesine sıkıca sarmak dip noktadaki bakır telleri kırar.',
      'Kablo oynatınca gidip geliyorsa içeride ark (kıvılcım) oluşuyor demektir.',
      'Bantlamak geçici ve tehlikelidir; kablo dip koruyucuyla birlikte yenilenmelidir.',
    ],
    sections: [
      {
        heading: 'Kablo Kırılması Neden Yangın ve Çarpılma Riski Taşır?',
        body: 'Saç kurutma makineleri 1800–2400W gibi çok yüksek akım çeker. Sap dibinde kopmak üzere olan birkaç tel üzerinden bu akım geçerken aşırı ısınır, plastik kılıfı eritir ve kıvılcım patlatabilir.',
      },
      {
        heading: 'Döner Kablo (Swivel) Temassızlığı',
        body: 'Saç düzleştirici ve maşalarda 360 derece dönen kablo mafsalındaki bakır kontaklar zamanla oksitlenip aşınır. Cihaz hareket ettikçe kapanıp açılır.',
      },
      {
        heading: 'Arka Filtre Temizliği ve Termal Sigorta',
        body: 'Saç kurutma makinesinin arka süzgeci tozla tıkandığında rezistans soğuyamaz ve termal sigorta atar. Kablo ve termal sigorta değişimi atölyemizde aynı gün yapılır.',
      },
    ],
    proTip:
      'Kullanım sonrası kabloyu cihazın etrafına sertçe dolamak yerine gevşek halka şeklinde toplayın; kablo ömrü 3 kat uzar.',
  },
  {
    id: 'beyaz-esya-elektrik-faturasi-dusurme',
    category: 'Güvenlik & Enerji',
    readTime: '4 dk okuma',
    date: 'Tasarruf Rehberi',
    title: 'Evdeki Beyaz Eşyalarla Aylık Elektrik Faturasını %30 Düşüren 8 Alışkanlık',
    excerpt:
      'Yeni cihaz almadan, yalnızca doğru sıcaklık, program ve basit bakım alışkanlıklarıyla evinizin elektrik tüketimini ciddi oranda azaltabilirsiniz.',
    iconName: 'ac',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Çamaşır makinesinde enerjinin %85’i suyu ısıtmak için harcanır; 30–40°C günlük yük için yeterlidir.',
      'Bulaşık makinesini elde ön durulama yapmadan tam dolu ve Eco modda çalıştırın.',
      'Buzdolabı +4°C / -18°C, klima yazın 25°C ayarı en yüksek tasarrufu sağlar.',
    ],
    sections: [
      {
        heading: '1. Soğutma Cihazlarında Hava Akışı ve Conta',
        body: 'Buzdolabının arka kondenser peteğini 6 ayda bir süpürmek ve sıcak yemek koymamak kompresör çalışma süresini %15 azaltır. Klima filtrelerini ayda bir yıkamak da tüketimi doğrudan düşürür.',
      },
      {
        heading: '2. Çamaşır, Bulaşık ve Kurutmada Doğru Program',
        body: 'Eco programlar daha uzun sürse de suyu daha düşük ısıda ve verimli kullandığı için hızlı programlardan %30–40 daha az elektrik harcar. Kurutma makinesine atmadan önce çamaşırları 1000–1200 devirde sıktırmak kurutma süresini yarıya indirir.',
      },
      {
        heading: '3. Fırın ve Küçük Ev Aletlerinde Gizli Tüketim',
        body: 'Fırın kapağını pişirme sırasında her açışta iç ısının %20’si kaybolur. Su ısıtıcısında sadece ihtiyacınız kadar su kaynatmak ve kahve/ütü kirecini temiz tutmak rezistans verimini maksimumda tutar.',
      },
    ],
    proTip:
      'Blog sayfamızdaki Elektrik Tasarrufu Hesaplayıcı aracıyla kendi cihazlarınızın yıllık bakım sonrası ne kadar TL tasarruf edeceğini anında hesaplayabilirsiniz.',
  },
  {
    id: 'su-basma-hortum-emniyet-kontrolu',
    category: 'Güvenlik & Enerji',
    readTime: '3 dk okuma',
    date: 'Güvenlik Rehberi',
    title: 'Evde Su Basmasını Önlemek İçin Çamaşır & Bulaşık Hortumu Güvenlik Kontrolü',
    excerpt:
      'Alt komşuya su akması ve parkelerin kabarması çoğunlukla 5 yıldan eski, çatlamış basit bir su giriş hortumundan kaynaklanır.',
    iconName: 'dishwasher',
    deviceOption: 'Bulaşık Makinesi',
    highlights: [
      'Standart plastik su giriş hortumları basınç nedeniyle 5–7 yılda sertleşip çatlayabilir.',
      'Aquastop (emniyet valfli) veya çelik örgülü hortumlar patlama riskini ortadan kaldırır.',
      'Uzun tatillere çıkarken makine musluklarını kapatmak en güvenli önlemdir.',
    ],
    sections: [
      {
        heading: 'Su Giriş Hortumu ve Musluk Contası Kontrolü',
        body: 'Makine arkasındaki musluk bağlantısında kireçlenme, yeşil oksitlenme veya nem görüyorsanız conta yıpranmıştır. Hortumda şişme veya sertleşme varsa patlamadan yenilenmelidir.',
      },
      {
        heading: 'Tahliye Hortumu Yüksekliği Neden Önemlidir?',
        body: 'Çamaşır ve bulaşık makinesi gider hortumu zeminden 60–90 cm yüksekte (sifon bağlantısında) olmalıdır. Yere yakın bırakılırsa makine aldığı suyu anında gidere kaçırır ve sürekli su alır.',
      },
      {
        heading: 'Aquastop Hortumu Nedir?',
        body: 'İç içe çift katmanlı ve elektromanyetik valfli Aquastop hortumlar, iç hortum delindiğinde saniyeler içinde suyu musluk başından keserek evi su basmasından korur.',
      },
    ],
    proTip:
      'Evde yokken çamaşır veya bulaşık makinesini gece/tatil boyunca çalışır bırakmayın; olası bir hortum sızıntısına erken müdahale şansınız kalmaz.',
  },
  {
    id: 'ikinci-el-beyaz-esya-alirken-kontrol',
    category: 'Güvenlik & Enerji',
    readTime: '4 dk okuma',
    date: 'Usta Tavsiyesi',
    title: 'İkinci El Buzdolabı veya Çamaşır Makinesi Alırken Usta Gözüyle 6 Kontrol',
    excerpt:
      'Dışı tertemiz görünen ikinci el bir beyaz eşyada gizli rulman, pas veya gaz kaçağı arızasını satın almadan önce 5 dakikada nasıl anlarsınız?',
    iconName: 'washing',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    highlights: [
      'Çamaşır makinesinde kazanı elle yukarı-aşağı oynatıp çevirin; boşluk ve uğultu rulman arızasıdır.',
      'Buzdolabı arkasında kaynak izi ve şarj valfi (sibop) varsa daha önce gaz işlemi görmüştür.',
      'Alt gövdede paslanma, kapı körüğünde küf/yırtık ve ses testi mutlaka yapılmalıdır.',
    ],
    sections: [
      {
        heading: 'Çamaşır Makinesinde 30 Saniyelik Rulman & Amortisör Testi',
        body: 'Kapağı açıp çelik tamburu elinizle kuvvetlice döndürün; pürüzsüz ve sessiz dönmelidir. Tamburu üstten tutarak yukarı aşağı salladığınızda tıkırtı/boşluk hissediyorsanız rulman ve mil masrafı yakındır.',
      },
      {
        heading: 'Buzdolabında Kompresör ve Conta İncelemesi',
        body: 'Dolabın arkasındaki kompresör borularına bakın; servis sibobu ve taze gümüş kaynak izi varsa cihazda geçmişte gaz kaçağı işlemi yapılmış demektir. Ayrıca kapı contalarının yırtık olmadığına ve dolabın çalışırken soğuttuğuna emin olun.',
      },
      {
        heading: 'Bulaşık Makinesi ve Klima Alırken Nelere Bakmalı?',
        body: 'Bulaşık makinesinde alt taban sacında pas ve su lekesi olmamalıdır. İkinci el klimada ise gazın profesyonelce toplanarak sökülüp sökülmediğini ve iç-dış ünite model eşleşmesini mutlaka sorgulayın.',
      },
    ],
    proTip:
      'İkinci el beyaz eşyayı fişe takıp denemeden ve mümkünse 15 dakika soğutma/sıkma testini görmeden teslim almayın.',
  },
  {
    id: 'tamir-mi-yeni-cihaz-mi-karar-rehberi',
    category: 'Güvenlik & Enerji',
    readTime: '4 dk okuma',
    date: 'Maliyet Rehberi',
    title: 'Cihazı Tamir Ettirmek mi, Yenisini Almak mı? Usta Maliyet-Ömür Hesabı',
    excerpt:
      'Arızalanan beyaz eşyayı hemen çöpe atmak çoğu zaman gereksiz masraftır; ancak bazı durumlarda tamir ekonomik olmaz. İşte net karar formülü.',
    iconName: 'refrigerator',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    highlights: [
      'Onarım maliyeti muadil yeni cihazın %35–40’ının altındaysa tamir neredeyse her zaman mantıklıdır.',
      'Pompa, rezistans, sensör, kapı kilidi, termik ve röle arızaları çok ekonomik ve uzun ömürlü onarımlardır.',
      'Gövde içi gizli gaz kaçağı veya tamamen çürümüş kasa durumlarında yeni cihaz önerilir.',
    ],
    sections: [
      {
        heading: 'Hangi Arızalar Kesinlikle Tamir Edilmelidir?',
        body: 'Çamaşır makinesinde tahliye pompası, rezistans, kapı kilidi, motor kömürü, amortisör; buzdolabında defrost sensörü/rezistansı, fan motoru, termik röle; bulaşıkta ısı pompası ve akış ölçer değişimleri cihazınıza 4–6 yıl daha sorunsuz ömür kazandırır.',
      },
      {
        heading: 'Hangi Durumda Yeni Cihaz Daha Mantıklı Olabilir?',
        body: '12–15 yaşını aşmış bir buzdolabında gövde içi köpük altından onarılamayan gaz kaçağı varsa ya da aynı anda hem kompresör hem anakart arızalıysa, yeni A sınıfı inverter bir cihaz elektrik tasarrufuyla farkı kapatabilir.',
      },
      {
        heading: 'Yılmaz Soğutma’da Dürüst Ön Ekspertiz',
        body: 'Teknisyenimiz arıza tespiti sonrası size hem net onarım fiyatını hem de cihazın genel kondisyonunu dürüstçe söyler. Tamiri ekonomik olmayan bir cihaz için sizi asla boşuna masrafa sokmayız.',
      },
    ],
    proTip:
      'Eski nesil kaliteli gövdeye sahip birçok makine (özellikle Bosch, Siemens, Miele, eski Arçelik serileri) basit bir parça değişimiyle yeni giriş seviyesi modellerden çok daha uzun süre dayanır.',
  },
];

export interface PreServiceCheckItem {
  id: string;
  title: string;
  detail: string;
}

export interface PreServiceDeviceGroup {
  id: string;
  label: string;
  deviceOption: string;
  checks: PreServiceCheckItem[];
}

export const PRE_SERVICE_CHECKLIST_BY_DEVICE: PreServiceDeviceGroup[] = [
  {
    id: 'buzdolabi',
    label: 'Buzdolabı',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    checks: [
      {
        id: 'fr-power',
        title: 'Priz ve Elektrik Kontrolü',
        detail: 'Dolap hiç çalışmıyorsa aynı prize telefon şarjı takarak prizde elektrik olduğunu doğrulayın.',
      },
      {
        id: 'fr-temp',
        title: 'Derece & Hızlı Dondurma Ayarı',
        detail: 'Ön ekranda +4°C / -18°C ayarının seçili ve Tatil/Eco modunun yanlışlıkla açık olmadığını kontrol edin.',
      },
      {
        id: 'fr-seal',
        title: 'Kapı Contası ve Kapanma Kontrolü',
        detail: 'Kapak tam kapanıyor mu, iç raflar kapağı itiyor mu ve lastik kenarında boşluk var mı bakın.',
      },
      {
        id: 'fr-air',
        title: 'Arka Duvar Hava Boşluğu',
        detail: 'Dolabın arkasında en az 5 cm boşluk bırakın; elektrik kesildiyse fişi 5 dk bekletip takın.',
      },
    ],
  },
  {
    id: 'camasir',
    label: 'Çamaşır & Kurutma',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    checks: [
      {
        id: 'wm-water',
        title: 'Su Musluğu ve Giriş Hortumu',
        detail: 'Su alma hatasında (E02, 4E, IE) musluğun açık ve arka hortumun ezilmemiş olduğunu doğrulayın.',
      },
      {
        id: 'wm-filter',
        title: 'Ön Alt Pompa Filtresi',
        detail: 'Su boşaltmama hatasında (E18, 5E, OE) alt kapağı açıp bozuk para veya toka sıkışmasını temizleyin.',
      },
      {
        id: 'wm-lock',
        title: 'Kapak & Çocuk Kilidi (CL)',
        detail: 'Program başlamıyor veya tuşlar basmıyorsa kapağın tam kapandığından ve CL kilidinin kapalı olduğundan emin olun.',
      },
      {
        id: 'wm-dryer',
        title: 'Kurutma Su Tankı & Tiftik Filtresi',
        detail: 'Kurutma makinesi duruyorsa üst su çekmecesini boşaltın ve kapak tiftik filtresini temizleyin.',
      },
    ],
  },
  {
    id: 'bulasik',
    label: 'Bulaşık Makinesi',
    deviceOption: 'Bulaşık Makinesi',
    checks: [
      {
        id: 'dw-water',
        title: 'Tezgâh Altı Su Vanası',
        detail: 'Makine su almıyorsa tezgâh altındaki musluğun tam açık ve hortumun bükülmemiş olduğunu kontrol edin.',
      },
      {
        id: 'dw-filter',
        title: 'Taban Süzgeci & Pompa Yuvası',
        detail: 'Su boşaltmama veya kötü koku varsa taban filtresindeki yemek artıklarını çıkarıp durulayın.',
      },
      {
        id: 'dw-arm',
        title: 'Fıskiye Pervanesi Dönüşü',
        detail: 'Uzun kepçe veya büyük tabakların alt/üst yıkama kollarının dönmesini engellemediğinden emin olun.',
      },
      {
        id: 'dw-salt',
        title: 'Tuz & Parlatıcı Kontrolü',
        detail: 'Lekeli veya ıslak yıkamada tuz/parlatıcı seviyesini ve doğru sıcak program seçimini kontrol edin.',
      },
    ],
  },
  {
    id: 'klima',
    label: 'Klima',
    deviceOption: 'Klima',
    checks: [
      {
        id: 'ac-mode',
        title: 'Kumanda Modu (Cool / Heat)',
        detail: 'Soğutma için Kar Tanesi (Cool), ısıtma için Güneş (Heat) modunun ve doğru sıcaklığın seçili olduğundan emin olun.',
      },
      {
        id: 'ac-filter',
        title: 'İç Ünite Toz Filtreleri',
        detail: 'Hava akışı zayıfsa veya su damlatıyorsa ön kapağı açıp toz filtrelerini ılık suyla yıkayıp kurutun.',
      },
      {
        id: 'ac-drain',
        title: 'Drenaj Gider Hortumu',
        detail: 'Odaya su damlıyorsa dışarıdaki gider hortumunun kıvrılmadığını ve ucunun su dolu bidona dalmadığını kontrol edin.',
      },
      {
        id: 'ac-breaker',
        title: 'Klima Sigortası Reset',
        detail: 'Hata kodu veriyorsa sigortayı 3–5 dakika kapatıp tekrar açın; hata sürüyorsa cihazı zorlamayın.',
      },
    ],
  },
  {
    id: 'firin',
    label: 'Fırın & Ocak',
    deviceOption: 'Fırın / Ocak / Ankastre',
    checks: [
      {
        id: 'ov-clock',
        title: 'Dijital Saat / Zamanlayıcı Kilidi',
        detail: 'Elektrik kesintisi sonrası saati yanıp sönen ankastre fırınlar manuel saat ayarlanmadan ısıtmaya geçmez.',
      },
      {
        id: 'ov-power',
        title: 'Priz & Sigorta Kontrolü',
        detail: 'Fırın hiç açılmıyorsa sigorta panosundaki fırın/mutfak sigortasının atmadığını kontrol edin.',
      },
      {
        id: 'ov-gas',
        title: 'Ocak Gaz Vanası & Bek Kapakları',
        detail: 'Ocak yanmıyor veya sarı alev veriyorsa gaz vanasının açık ve bek şapkalarının tam oturmuş olduğundan emin olun.',
      },
      {
        id: 'ov-igniter',
        title: 'Çakmak Islaklık Kontrolü',
        detail: 'Temizlik sonrası çakmak sürekli atıyorsa fişi çekip 1 gün kurumasını bekleyin.',
      },
    ],
  },
  {
    id: 'kucuk-aletler',
    label: 'Küçük Ev Aletleri',
    deviceOption: 'Elektrikli / Robot Süpürge',
    checks: [
      {
        id: 'sa-filter',
        title: 'Süpürge Boru & HEPA Filtre',
        detail: 'Dyson/şarjlı süpürge kesik çalışıyorsa boruda tıkanıklık veya filtrede doluluk/ıslaklık olup olmadığına bakın.',
      },
      {
        id: 'sa-robot',
        title: 'Robot Süpürge Sensör & Fırça',
        detail: 'Harita sapması veya şarj kopmasında alt sensörleri ve bakır şarj kontaklarını kuru bezle silin.',
      },
      {
        id: 'sa-coffee',
        title: 'Kahve Makinesi Hazne & Kilit',
        detail: 'Su tankının tam oturduğunu, demleme grubu kapağının kilitli olduğunu ve kireç ikazı yanmadığını kontrol edin.',
      },
      {
        id: 'sa-iron',
        title: 'Ütü / Airfryer Hazne & Kablo',
        detail: 'Airfryer sepetinin tam kapandığından, ütü tabanının ısınmasının tamamlandığından emin olun.',
      },
    ],
  },
];

export interface MaintenanceTask {
  device: string;
  action: string;
  iconName: ServiceItem['iconName'];
}

export interface MaintenanceScheduleItem {
  id: string;
  frequency: string;
  shortTag: string;
  modeLabel: 'Evde Pratik Bakım' | 'Profesyonel Teknik Bakım';
  summary: string;
  tasks: MaintenanceTask[];
}

export const MAINTENANCE_SCHEDULE: MaintenanceScheduleItem[] = [
  {
    id: 'monthly',
    frequency: 'Ayda 1 Kez',
    shortTag: 'Rutin Temizlik',
    modeLabel: 'Evde Pratik Bakım',
    summary: '5 dakikalık basit ev rutinleriyle koku, tıkanıklık ve performans kaybını önleyin.',
    tasks: [
      {
        device: 'Çamaşır Makinesi',
        action: '90°C’de boş kazan temizliği çalıştırıp kapağı havalandırın.',
        iconName: 'washing',
      },
      {
        device: 'Bulaşık Makinesi',
        action: 'Taban süzgecini çıkarıp sıcak suyla yıkayın; tuz ve parlatıcıyı kontrol edin.',
        iconName: 'dishwasher',
      },
      {
        device: 'Klima Filtresi',
        action: 'İç ünite ön toz filtrelerini ılık suyla yıkayıp tamamen kurutun.',
        iconName: 'ac',
      },
      {
        device: 'Robot Süpürge',
        action: 'Ana fırçadaki saçları temizleyin, alt düşme sensörlerini kuru bezle silin.',
        iconName: 'vacuum',
      },
      {
        device: 'Kurutma Makinesi',
        action: 'Alt kondenser süngerini ve kapak tiftik kanalını tozdan arındırın.',
        iconName: 'washing',
      },
      {
        device: 'Buzdolabı İç Düzeni',
        action: 'Hava üfleme kanallarının önünü kapatan gıda/poşetleri düzenleyin.',
        iconName: 'refrigerator',
      },
    ],
  },
  {
    id: 'quarterly',
    frequency: '3 Ayda 1 Kez',
    shortTag: 'Mevsimsel Kontrol',
    modeLabel: 'Evde Pratik Bakım',
    summary: 'Kireç birikimini ve pompa sıkışmalarını büyümeden engelleyen mevsimlik adımlar.',
    tasks: [
      {
        device: 'Çamaşır Pompa Filtresi',
        action: 'Ön alt kapağı açıp bozuk para, toka ve biriken tortuları temizleyin.',
        iconName: 'washing',
      },
      {
        device: 'Buzdolabı Contası',
        action: 'Kapı lastiklerini ılık sabunlu bezle silip sızdırmazlığını kontrol edin.',
        iconName: 'refrigerator',
      },
      {
        device: 'Kahve Makinesi',
        action: 'Sirke kullanmadan uygun kireç çözücü ile kireç temizleme programı çalıştırın.',
        iconName: 'coffee',
      },
      {
        device: 'Bulaşık Pervaneleri',
        action: 'Alt ve üst fıskiye kolu deliklerinin tıkalı olmadığını kontrol edin.',
        iconName: 'dishwasher',
      },
      {
        device: 'Saç Kurutma Makinesi',
        action: 'Arka hava giriş ızgarasında biriken tozları yumuşak fırçayla alın.',
        iconName: 'hairDryer',
      },
      {
        device: 'Airfryer & Küçük Mutfak',
        action: 'Üst rezistans çevresi ve sepet altı yağ kalıntılarını nazikçe silin.',
        iconName: 'blender',
      },
    ],
  },
  {
    id: 'biannual',
    frequency: '6 Ayda 1 Kez',
    shortTag: 'Derin Temizlik',
    modeLabel: 'Evde Pratik Bakım',
    summary: 'Yılda iki kez yapılan bu kontroller kompresör ve motor ömrünü belirgin şekilde uzatır.',
    tasks: [
      {
        device: 'Buzdolabı Arka Petek',
        action: 'Fişi çekip arka kondenser ızgarasındaki birikmiş tozları süpürgeyle alın.',
        iconName: 'refrigerator',
      },
      {
        device: 'Buhar Kazanlı Ütü',
        action: 'Kazan kireç tahliye kapağını açıp üretici talimatına göre durulayın.',
        iconName: 'iron',
      },
      {
        device: 'Dyson / Şarjlı Süpürge',
        action: 'HEPA filtreyi yıkayıp 24 saat kurutun; siklon ağızlarını kontrol edin.',
        iconName: 'vacuum',
      },
      {
        device: 'Kurutma Nem Sensörü',
        action: 'Kazan ağzındaki metal nem algılama çubuklarını yumuşak nemli bezle silin.',
        iconName: 'washing',
      },
      {
        device: 'Ankastre Davlumbaz',
        action: 'Alüminyum yağ filtrelerini sıcak su veya bulaşık makinesinde yıkayın.',
        iconName: 'oven',
      },
      {
        device: 'Derin Dondurucu',
        action: 'Buz tabakası 5 mm’yi geçtiyse güvenli şekilde eritip içini kurulayın.',
        iconName: 'refrigerator',
      },
    ],
  },
  {
    id: 'yearly',
    frequency: 'Yılda 1 Kez',
    shortTag: 'Uzman Bakımı',
    modeLabel: 'Profesyonel Teknik Bakım',
    summary: 'Teknisyen ekipmanı gerektiren yıllık bakımlar arıza riskini %80 azaltır ve elektrik tasarrufu sağlar.',
    tasks: [
      {
        device: 'Klima Antibakteriyel Bakım',
        action: 'Özel koruma brandasıyla iç-dış ünite petek ve fan tamburu yıkaması.',
        iconName: 'ac',
      },
      {
        device: 'Klima Gaz & Akım Ölçümü',
        action: 'Soğutucu gaz basıncı, kaçak kontrolü ve kompresör akım testi.',
        iconName: 'ac',
      },
      {
        device: 'Ticari Soğutma Dolapları',
        action: 'Kondenser basınçlı temizlik, fan motoru ve dijital termostat kalibrasyonu.',
        iconName: 'commercial',
      },
      {
        device: 'Ankastre Ocak Emniyeti',
        action: 'Gaz bağlantı hortumu, enjektör ve termokupl güvenlik kontrolü.',
        iconName: 'oven',
      },
      {
        device: 'Isı Pompalı Kurutma',
        action: 'İç eşanjör derin tiftik temizliği, kayış ve tahliye pompası bakımı.',
        iconName: 'washing',
      },
      {
        device: 'Espresso & Kahve Makinesi',
        action: 'Demleme grubu conta yenileme, öğütücü ayarı ve termoblok kireç bakımı.',
        iconName: 'coffee',
      },
    ],
  },
];

export type GlossaryCategory =
  | 'Soğutma & Klima'
  | 'Çamaşır & Bulaşık'
  | 'Fırın & Küçük Aletler';

export interface GlossaryTerm {
  id: string;
  term: string;
  device: string;
  category: GlossaryCategory;
  image: string;
  explanation: string;
  symptom: string;
  deviceOption: string;
}

export const APPLIANCE_GLOSSARY: GlossaryTerm[] = [
  {
    id: 'kompresor',
    term: 'Kompresör (Motor)',
    device: 'Buzdolabı & Klima',
    category: 'Soğutma & Klima',
    image: '/parts/kompresor.jpg',
    explanation:
      'Soğutucu gazı devre içinde sıkıştırıp dolaştıran ana kalp parçasıdır. Soğutma çevrimini başlatır.',
    symptom: 'Dolap veya klima hiç soğutmaz, motordan sık tık sesi gelir ya da sigorta atar.',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
  },
  {
    id: 'termik-role',
    term: 'Termik & Kalkış Rölesi',
    device: 'Buzdolabı',
    category: 'Soğutma & Klima',
    image: '/parts/termik-role.jpg',
    explanation:
      'Kompresöre ilk kalkış gücünü veren ve aşırı ısındığında motoru korumak için elektriği kesen güvenlik parçalarıdır.',
    symptom: 'Buzdolabı arkasından 1–2 dakikada bir "tık" sesi gelip motor devreye girmez.',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
  },
  {
    id: 'defrost-rezistansi',
    term: 'Defrost Rezistansı',
    device: 'No-Frost Buzdolabı',
    category: 'Soğutma & Klima',
    image: '/parts/defrost-rezistansi.jpg',
    explanation:
      'Dondurucu arka panelinde biriken gizli buzları belirli aralıklarla eriterek hava kanallarının açık kalmasını sağlayan ısıtıcıdır.',
    symptom: 'Dondurucu taş gibi soğuturken alt soğutucu bölme tamamen ılıklaşır.',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
  },
  {
    id: 'damper',
    term: 'Damper (Hava Klapesi)',
    device: 'No-Frost Buzdolabı',
    category: 'Soğutma & Klima',
    image: '/parts/damper.jpg',
    explanation:
      'Dondurucudan alt soğutucu bölmeye geçen soğuk hava miktarını otomatik açıp kapatan motorlu kapakçıktır.',
    symptom: 'Sebzelikteki yiyecekler donar ya da alt bölüm yeterli soğuk hava alamaz.',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
  },
  {
    id: 'ntc-sensor',
    term: 'NTC Sıcaklık Sensörü',
    device: 'Tüm Beyaz Eşyalar',
    category: 'Soğutma & Klima',
    image: '/parts/ntc-sensor.jpg',
    explanation:
      'Buzdolabı içi, yıkama suyu veya klima odasındaki sıcaklığı ölçüp anakarta bildiren hassas elektronik parçadır.',
    symptom: 'Cihaz dereceyi yanlış algılar, suyu ısıtmaz veya ekranda sensör hata kodu verir.',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
  },
  {
    id: 'inverter-kart',
    term: 'İnverter Kart',
    device: 'Buzdolabı, Çamaşır, Klima',
    category: 'Soğutma & Klima',
    image: '/parts/inverter-kart.jpg',
    explanation:
      'Motorun devrini ihtiyaca göre kademeli ayarlayarak sessiz çalışma ve elektrik tasarrufu sağlayan güç kartıdır.',
    symptom: 'Motor hiç dönmez, cihaz açılır ama yük almaz veya voltaj sonrası LED arıza uyarısı yanar.',
    deviceOption: 'Klima',
  },
  {
    id: 'evaporator-kondenser',
    term: 'Evaporatör & Kondenser',
    device: 'Buzdolabı & Klima',
    category: 'Soğutma & Klima',
    image: '/parts/evaporator-kondenser.jpg',
    explanation:
      'Evaporatör soğuğu üreten iç petek, kondenser ise çekilen ısıyı dış ortama atan dış petektir.',
    symptom: 'Petek aşırı tozlandığında veya delindiğinde soğutma düşer, elektrik tüketimi artar.',
    deviceOption: 'Klima',
  },
  {
    id: 'dort-yollu-vana',
    term: '4 Yollu Vana',
    device: 'Klima',
    category: 'Soğutma & Klima',
    image: '/parts/dort-yollu-vana.jpg',
    explanation:
      'Klimanın soğutma ve ısıtma modları arasında soğutucu gaz akış yönünü tersine çeviren mekanik valftir.',
    symptom: 'Klima yazın soğutur ama kışın sıcak moda alındığında soğuk üflemeye devam eder.',
    deviceOption: 'Klima',
  },
  {
    id: 'kapasitor',
    term: 'Kapasitör (Kondansatör)',
    device: 'Klima & Motorlar',
    category: 'Soğutma & Klima',
    image: '/parts/kapasitor.jpg',
    explanation:
      'Dış ünite fanı ve klasik kompresörlerin ilk dönüş hareketini başlatan silindirik elektrik parçasıdır.',
    symptom: 'Klima dış ünite fanı uğuldar ama dönmez, kompresör kalkış yapamaz.',
    deviceOption: 'Klima',
  },
  {
    id: 'drenaj-hatti',
    term: 'Drenaj Hattı',
    device: 'Buzdolabı & Klima',
    category: 'Soğutma & Klima',
    image: '/parts/drenaj-hatti.jpg',
    explanation:
      'Yoğuşan veya defrost ile eriyen suyun cihaz içinden dışarıya ya da buharlaşma tavasına aktığı tahliye kanalıdır.',
    symptom: 'Klima iç ünitesinden odaya su damlar veya buzdolabı sebzeliğinin altında su birikir.',
    deviceOption: 'Klima',
  },
  {
    id: 'tahliye-pompasi',
    term: 'Tahliye Pompası',
    device: 'Çamaşır & Bulaşık',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/tahliye-pompasi.jpg',
    explanation:
      'Yıkama sonrası kirli suyu gider hortumundan dışarı atan elektrikli motordur.',
    symptom: 'Makine içinde su kalır, sıkmaya geçmez ve E18 / 5E / OE gibi boşaltma hatası verir.',
    deviceOption: 'Çamaşır Makinesi',
  },
  {
    id: 'sirkulasyon-motoru',
    term: 'Sirkülasyon (Yıkama) Motoru',
    device: 'Bulaşık Makinesi',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/sirkulasyon-motoru.jpg',
    explanation:
      'Suyu basınçla alt ve üst pervanelere pompalayarak bulaşıkların temiz yıkanmasını sağlayan ana motordur.',
    symptom: 'Makine su alır ama yıkama sesi gelmez, tablet erimez ve bulaşıklar kirli çıkar.',
    deviceOption: 'Bulaşık Makinesi',
  },
  {
    id: 'su-alma-ventili',
    term: 'Su Alma Ventili',
    device: 'Çamaşır & Bulaşık',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/su-alma-ventili.jpg',
    explanation:
      'Şebekeden gelen suyu anakart komutuyla açıp kapatan elektrikli musluk valfidir.',
    symptom: 'Musluk açık olmasına rağmen makine su almaz (4E, IE, E02) veya kapalıyken içine su sızar.',
    deviceOption: 'Çamaşır Makinesi',
  },
  {
    id: 'aquastop',
    term: 'Aquastop (Taşma Emniyeti)',
    device: 'Bulaşık & Çamaşır',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/aquastop.jpg',
    explanation:
      'Makinenin alt tabanına su sızdığında şamandıra yardımıyla su girişini kesip evi su basmasından koruyan güvenlik sistemidir.',
    symptom: 'Tahliye pompası durmaksızın çalışır ve ekranda E15 / E1 / F2 hatası yanar.',
    deviceOption: 'Bulaşık Makinesi',
  },
  {
    id: 'rezistans',
    term: 'Isı Pompası / Rezistans',
    device: 'Bulaşık, Çamaşır, Fırın',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/rezistans.jpg',
    explanation:
      'Yıkama suyunu veya fırın içini istenen sıcaklığa getiren yüksek güçlü ısıtıcı elemandır.',
    symptom: 'Makine soğuk suyla yıkar, bulaşıklar ıslak/yağlı kalır veya ısıtma anında kaçak akım atar.',
    deviceOption: 'Çamaşır Makinesi',
  },
  {
    id: 'prosestat',
    term: 'Prosestat (Su Seviye Anahtarı)',
    device: 'Çamaşır & Bulaşık',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/prosestat.jpg',
    explanation:
      'Kazan içine dolan su miktarını hava basıncıyla ölçerek su alımını durduran ve sıkmaya izin veren parçadır.',
    symptom: 'Makine gereğinden fazla su alır, taşma uyarısı verir ya da suyu boşaltmasına rağmen sıkmaz.',
    deviceOption: 'Çamaşır Makinesi',
  },
  {
    id: 'akis-olcer',
    term: 'Akış Ölçer (Flowmeter)',
    device: 'Bulaşık & Kahve Makinesi',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/akis-olcer.jpg',
    explanation:
      'İçinden geçen suyun litre/hacim miktarını manyetik pervane ile ölçüp anakarta bildiren sensördür.',
    symptom: 'Su akışı olduğu halde cihaz suyu algılayamaz ve Bosch E14 veya su eksik hatası verir.',
    deviceOption: 'Bulaşık Makinesi',
  },
  {
    id: 'rulman-kece',
    term: 'Rulman & Keçe Grubu',
    device: 'Çamaşır Makinesi',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/rulman-kece.jpg',
    explanation:
      'Kazanın yüksek devirde sessiz dönmesini sağlayan çelik bilyalı yatak ve suya karşı koruyan contadır.',
    symptom: 'Sıkma sırasında uçak kalkıyormuş gibi çok yüksek uğultu ve metalik sürtme sesi gelir.',
    deviceOption: 'Çamaşır Makinesi',
  },
  {
    id: 'amortisor-yay',
    term: 'Amortisör & Kazan Yayı',
    device: 'Çamaşır Makinesi',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/amortisor-yay.jpg',
    explanation:
      'Sıkma sırasında kazanın sarsıntısını sönümleyerek makinenin yürümesini ve vuruntu yapmasını engelleyen süspansiyon parçalarıdır.',
    symptom: 'Makine sıkmada şiddetli sallanır, yerinden yürür ve gövdeye vurma sesi çıkarır.',
    deviceOption: 'Çamaşır Makinesi',
  },
  {
    id: 'motor-komuru',
    term: 'Motor Kömürü (Fırça)',
    device: 'Çamaşır & Süpürge',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/motor-komuru.jpg',
    explanation:
      'Klasik fırçalı motorlarda elektrik akımını dönen rotora ileten karbon parçalardır.',
    symptom: 'Makine su alıp boşaltır ama kazan hiç dönmez; süpürgede kesik çalışma ve yanık kokusu olur.',
    deviceOption: 'Çamaşır Makinesi',
  },
  {
    id: 'kapi-kilidi',
    term: 'Kapı Kilidi (PTC)',
    device: 'Çamaşır Makinesi',
    category: 'Çamaşır & Bulaşık',
    image: '/parts/kapi-kilidi.jpg',
    explanation:
      'Yıkama sırasında kapağın açılmasını engelleyen ve programa başlama onayı veren emniyet kilididir.',
    symptom: 'Kapak kapalıyken "Kapak Açık" (dE, E01) uyarısı verir ya da yıkama bitince kapak açılmaz.',
    deviceOption: 'Çamaşır Makinesi',
  },
  {
    id: 'termokupl',
    term: 'Termokupl (Gaz Emniyeti)',
    device: 'Ankastre Ocak',
    category: 'Fırın & Küçük Aletler',
    image: '/parts/termokupl.jpg',
    explanation:
      'Ocak alevi yemek taşması veya rüzgarla söndüğünde gaz akışını otomatik kesen ısıya duyarlı güvenlik çubuğudur.',
    symptom: 'Ocak düğmesine basılı tutunca yanar ama elinizi çektiğiniz anda alev hemen söner.',
    deviceOption: 'Fırın / Ocak / Ankastre',
  },
  {
    id: 'termal-sigorta',
    term: 'Termal Sigorta',
    device: 'Fırın, Ütü, Airfryer, Fön',
    category: 'Fırın & Küçük Aletler',
    image: '/parts/termal-sigorta.jpg',
    explanation:
      'Cihaz aşırı ısındığında yangın riskini önlemek için devreyi tek seferlik keserek koruma sağlayan güvenlik sigortasıdır.',
    symptom: 'Cihaz bir anda tamamen susar, ışık dahi yanmaz ve prize elektrik gelmesine rağmen çalışmaz.',
    deviceOption: 'Küçük Ev Aleti (Ütü, Kahve, Fön, Mikrodalga)',
  },
  {
    id: 'termoblok',
    term: 'Termoblok',
    device: 'Kahve Makinesi & Ütü',
    category: 'Fırın & Küçük Aletler',
    image: '/parts/termoblok.jpg',
    explanation:
      'Suyu saniyeler içinde istenen sıcaklığa veya basınçlı buhara dönüştüren alüminyum ısıtma bloğudur.',
    symptom: 'Kahve soğuk akar, makine suyu ısıtamaz veya kireçten tıkanıp su veremez.',
    deviceOption: 'Küçük Ev Aleti (Ütü, Kahve, Fön, Mikrodalga)',
  },
  {
    id: 'selenoid-buhar-valfi',
    term: 'Selenoid Buhar Valfi',
    device: 'Buhar Kazanlı Ütü',
    category: 'Fırın & Küçük Aletler',
    image: '/parts/selenoid-buhar-valfi.jpg',
    explanation:
      'Ütü tetiğine basıldığında kazandaki basınçlı buharın tabana gitmesini açıp kapatan elektromanyetik valftir.',
    symptom: 'Ütü ısınır ama tetiğe basınca buhar gelmez ya da tetiği bırakınca buhar durmaz.',
    deviceOption: 'Küçük Ev Aleti (Ütü, Kahve, Fön, Mikrodalga)',
  },
  {
    id: 'lidar-kulesi',
    term: 'Lidar Sensör Kulesi',
    device: 'Robot Süpürge',
    category: 'Fırın & Küçük Aletler',
    image: '/parts/lidar-kulesi.jpg',
    explanation:
      'Odanın 360 derece lazer haritasını çıkaran dönen üst kule modülüdür.',
    symptom: 'Robot olduğu yerde döner, harita çıkaramaz ve uygulamada Hata 1 / LDS uyarısı verir.',
    deviceOption: 'Dyson / Robot Süpürge',
  },
  {
    id: 'bms-batarya',
    term: 'BMS Batarya Devresi',
    device: 'Dyson & Robot Süpürge',
    category: 'Fırın & Küçük Aletler',
    image: '/parts/bms-batarya.jpg',
    explanation:
      'Lityum-iyon pil hücrelerinin dengeli şarj olmasını ve aşırı ısınmadan korunmasını yöneten akıllı batarya kartıdır.',
    symptom: 'Süpürge şarj tutmaz, 1–2 dakikada kapanır veya kırmızı batarya ışığı yanıp söner.',
    deviceOption: 'Dyson / Robot Süpürge',
  },
  {
    id: 'magnetron',
    term: 'Magnetron',
    device: 'Mikrodalga Fırın',
    category: 'Fırın & Küçük Aletler',
    image: '/parts/magnetron.jpg',
    explanation:
      'Mikrodalga fırında yiyecekleri ısıtan yüksek frekanslı dalgaları üreten ana güç parçasıdır.',
    symptom: 'Mikrodalga tabağı döner, ışık yanar, normal ses gelir ama yemek hiç ısınmaz.',
    deviceOption: 'Küçük Ev Aleti (Ütü, Kahve, Fön, Mikrodalga)',
  },
];
