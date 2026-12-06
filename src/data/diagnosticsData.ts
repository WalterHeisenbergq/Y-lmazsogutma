import type { ServiceItem } from './siteData';

export interface SuspectPart {
  name: string;
  image: string;
}

export interface DiagnosisSymptom {
  id: string;
  label: string;
  urgency: 'Acil Müdahale' | 'Öncelikli Servis' | 'Planlı Bakım / Onarım';
  probableCause: string;
  serviceMode: 'Yerinde Onarım' | 'Atakum Atölye / Yerinde';
  estimatedTime: string;
  repairDuration: string;
  suspectParts: SuspectPart[];
  quickChecks: string[];
  userTip: string;
}

export interface DiagnosisDevice {
  id: string;
  label: string;
  deviceOption: string;
  iconName: ServiceItem['iconName'];
  symptoms: DiagnosisSymptom[];
}

export const DIAGNOSIS_DEVICES: DiagnosisDevice[] = [
  {
    id: 'buzdolabi',
    label: 'Buzdolabı',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    iconName: 'refrigerator',
    symptoms: [
      {
        id: 'alt-sogutmuyor',
        label: 'Alt bölme soğutmuyor, üst donduruyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'No-Frost hava kanalı buzlanması, defrost rezistansı/sensör arızası veya motorlu damper kapağının kapalı konumda sıkışması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Atakum 30–60 dk • Aynı Gün',
        repairDuration: 'Ort. 45–60 dk',
        suspectParts: [
          { name: 'Defrost Rezistansı', image: '/parts/defrost-rezistansi.jpg' },
          { name: 'Damper (Hava Klapesi)', image: '/parts/damper.jpg' },
        ],
        quickChecks: [
          'Dondurucu arka hava üfleme ızgaralarının poşetle kapanmadığını kontrol edin.',
          'Ekran ayarının +4°C / -18°C aralığında olduğunu doğrulayın.',
        ],
        userTip:
          'Gıdaların bozulmaması için kapakları sık açmayın; buzları bıçak veya tornavidayla kırmaya çalışmadan ekibimizi bekleyin.',
      },
      {
        id: 'hic-sogutmuyor',
        label: 'Hiç soğutmuyor / motor devreye girmiyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'Kompresör kalkış rölesi/termik arızası, soğutucu gaz kaçağı veya voltaj dalgalanmasına bağlı inverter kart arızası.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Acil Öncelikli • Aynı Gün',
        repairDuration: 'Ort. 45–90 dk',
        suspectParts: [
          { name: 'Kompresör (Motor)', image: '/parts/kompresor.jpg' },
          { name: 'Termik & Kalkış Rölesi', image: '/parts/termik-role.jpg' },
        ],
        quickChecks: [
          'Aynı prize başka bir cihaz takarak elektrik geldiğinden emin olun.',
          'Dolap arkasından 1–2 dakikada bir "tık" sesi gelip gelmediğini dinleyin.',
        ],
        userTip:
          'Arka kısımdan anormal yanık kokusu veya sürekli tıkırtı geliyorsa kompresörü korumak için fişi çekip bizi arayın.',
      },
      {
        id: 'su-akitiyor',
        label: 'Altından veya sebzelikten su akıtıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Defrost drenaj tahliye kanalının buz veya tortuyla tıkanması ya da motor üstü buharlaşma tavasının taşması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Atakum 45–60 dk • Yerinde',
        repairDuration: 'Ort. 30–45 dk',
        suspectParts: [
          { name: 'Drenaj Tahliye Hattı', image: '/parts/drenaj-hatti.jpg' },
          { name: 'Defrost Rezistansı', image: '/parts/defrost-rezistansi.jpg' },
        ],
        quickChecks: [
          'Sebzelik çekmecesini çıkarıp arka duvardaki küçük tahliye deliğinde buzlanma var mı bakın.',
          'Dolabın ön ayaklarının hafif yukarıda (geriye meyilli) durduğunu kontrol edin.',
        ],
        userTip:
          'Tahliye deliğini tel veya sert cisimle zorlamayın; buharlı temizlikle iç kanal hasarsız ve kalıcı açılır.',
      },
      {
        id: 'sesli-calisiyor',
        label: 'Aşırı ses, uğultu veya kırmızı ünlem alarmı',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Evaporatör fan pervanesinin biriken buza sürtmesi, NTC sıcaklık sensörü sapması veya kapı contası hava kaçağı.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Tespit',
        repairDuration: 'Ort. 40–60 dk',
        suspectParts: [
          { name: 'NTC Sıcaklık Sensörü', image: '/parts/ntc-sensor.jpg' },
          { name: 'Evaporatör Petek', image: '/parts/evaporator-kondenser.jpg' },
        ],
        quickChecks: [
          'Kapı lastiği arasına A4 kağıt sıkıştırıp çekerek vakum tutuşunu test edin.',
          'Dolap ile arka duvar arasında en az 5 cm hava boşluğu olduğunu doğrulayın.',
        ],
        userTip:
          'Kapağı açtığınızda sürtme sesi anında kesiliyorsa büyük ihtimalle iç fan buza çarpıyordur; erken müdahale fanı kurtarır.',
      },
      {
        id: 'sebzelik-donduruyor',
        label: 'Alt bölüm aşırı soğutuyor, sebzeler donuyor',
        urgency: 'Planlı Bakım / Onarım',
        probableCause:
          'Motorlu hava damperinin açık konumda takılı kalması veya soğutucu bölme NTC sensörünün yanlış derece okuması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Onarım',
        repairDuration: 'Ort. 35–50 dk',
        suspectParts: [
          { name: 'Damper (Hava Klapesi)', image: '/parts/damper.jpg' },
          { name: 'NTC Sıcaklık Sensörü', image: '/parts/ntc-sensor.jpg' },
        ],
        quickChecks: [
          'Hızlı Soğutma (Super Cool) modunun yanlışlıkla açık kalmadığını kontrol edin.',
          'Gıdaları arka soğuk hava çıkış kanalına yapıştırmadan yerleştirin.',
        ],
        userTip:
          'Dereceyi +6°C’ye almanıza rağmen sebzelik hâlâ donuyorsa sensör veya damper değişimi gerekir.',
      },
    ],
  },
  {
    id: 'camasir',
    label: 'Çamaşır Makinesi',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    iconName: 'washing',
    symptoms: [
      {
        id: 'su-bosaltmiyor',
        label: 'Suyu boşaltmıyor / sıkmaya geçmiyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'Tahliye pompa motoruna bozuk para/tel kaçması, pompa sargısının yanması veya gider hortumu tıkanması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Atakum 45–60 dk • Aynı Gün',
        repairDuration: 'Ort. 30–45 dk',
        suspectParts: [
          { name: 'Tahliye Pompası', image: '/parts/tahliye-pompasi.jpg' },
          { name: 'Prosestat (Su Seviye)', image: '/parts/prosestat.jpg' },
        ],
        quickChecks: [
          'Ön alt kapaktaki pompa filtresini havlu koyarak açıp yabancı cisim kontrolü yapın.',
          'Arka gider hortumunun ezilmemiş veya katlanmamış olduğunu doğrulayın.',
        ],
        userTip:
          'Pompa pervane kanatları elle dönmüyor ya da uğultu geliyorsa makineyi zorlamadan servis çağırın; anakart zarar görmesin.',
      },
      {
        id: 'cok-ses-titresim',
        label: 'Sıkmada aşırı gürültü ve yürüme yapıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Kazan rulman ve su keçesinin aşınması, alt amortisörlerin zayıflaması veya kazan yaylarının gevşemesi.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Tespit',
        repairDuration: 'Ort. 45–90 dk',
        suspectParts: [
          { name: 'Rulman & Keçe Grubu', image: '/parts/rulman-kece.jpg' },
          { name: 'Amortisör & Kazan Yayı', image: '/parts/amortisor-yay.jpg' },
        ],
        quickChecks: [
          'Makinenin dört ayağının zemine tam bastığını ve sallanmadığını kontrol edin.',
          'Tek parça ağır yorgan/battaniye dengesiz yük oluşturuyorsa yükü bölün.',
        ],
        userTip:
          'Sıkmada uçak kalkışını andıran uğultu varsa rulman dağılmaya başlamıştır; yüksek devirde çalıştırmayı durdurun.',
      },
      {
        id: 'kapak-acilmiyor',
        label: 'Kapak kilitli kaldı / program başlamıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Kapı emniyet kilidi (PTC) arızası, kapak mandal kırılması veya anakart kilit triyak devresi hatası.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Atakum 30–60 dk • Aynı Gün',
        repairDuration: 'Ort. 25–40 dk',
        suspectParts: [
          { name: 'Kapı Kilidi (PTC)', image: '/parts/kapi-kilidi.jpg' },
          { name: 'İnverter / Ana Kart', image: '/parts/inverter-kart.jpg' },
        ],
        quickChecks: [
          'Fişi çekip 3–5 dakika bekledikten sonra kilidin mekanik olarak açılıp açılmadığına bakın.',
          'Ekranda çocuk kilidi (CL) simgesinin aktif olmadığını doğrulayın.',
        ],
        userTip:
          'Kapağı sertçe çekmeyin; plastik kapak kolu kırılırsa ekstra parça maliyeti çıkar. Teknisyenimiz hasarsız açar.',
      },
      {
        id: 'su-almiyor',
        label: 'Su almıyor veya çok yavaş su dolduruyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Elektrikli su alma ventilinin arızalanması, giriş süzgecinin kireç/tortuyla tıkanması veya prosestat hatası.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Onarım',
        repairDuration: 'Ort. 30–45 dk',
        suspectParts: [
          { name: 'Su Alma Ventili', image: '/parts/su-alma-ventili.jpg' },
          { name: 'Prosestat (Su Seviye)', image: '/parts/prosestat.jpg' },
        ],
        quickChecks: [
          'Su musluğunun tam açık olduğunu ve şebeke basıncının normal aktığını kontrol edin.',
          'Hortumun makineye girdiği yerdeki küçük plastik süzgeci temizleyin.',
        ],
        userTip:
          'Makine kapalıyken bile kazanın içine yavaşça su doluyorsa su alma ventili kaçırıyordur; musluğu kapatıp servis isteyin.',
      },
      {
        id: 'kazan-donmuyor-isitmiyor',
        label: 'Kazan dönmüyor / suyu ısıtmıyor / sigorta atıyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'Motor kömürlerinin bitmesi, kayış kopması, ısıtıcı rezistansın kireçten şase yapması veya inverter kart arızası.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Onarım',
        repairDuration: 'Ort. 45–60 dk',
        suspectParts: [
          { name: 'Motor Kömürü (Fırça)', image: '/parts/motor-komuru.jpg' },
          { name: 'Isıtıcı Rezistans', image: '/parts/rezistans.jpg' },
        ],
        quickChecks: [
          'Yıkamanın 15. dakikasında kapak camına dokunarak ılıklaşıp ılıklaşmadığını hissedin.',
          'Kaçak akım rölesi atıyorsa makineyi tekrar fişe takmayın.',
        ],
        userTip:
          'Sigorta attıran rezistans arızası yerinde ölçümle tespit edilip tek ziyarette orijinal parçayla değiştirilir.',
      },
    ],
  },
  {
    id: 'bulasik',
    label: 'Bulaşık Makinesi',
    deviceOption: 'Bulaşık Makinesi',
    iconName: 'dishwasher',
    symptoms: [
      {
        id: 'isitmiyor-kurutmuyor',
        label: 'Suyu ısıtmıyor / bulaşıklar ıslak çıkıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Isı pompası/rezistans arızası, NTC sıcaklık sensörü hatası veya anakart üzerindeki ısıtma rölesinin yanması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Onarım',
        repairDuration: 'Ort. 45–60 dk',
        suspectParts: [
          { name: 'Isı Pompası / Rezistans', image: '/parts/rezistans.jpg' },
          { name: 'NTC Sıcaklık Sensörü', image: '/parts/ntc-sensor.jpg' },
        ],
        quickChecks: [
          'Ekonomik kısa program yerine 65°C standart programda kapağı aralayıp buhar kontrolü yapın.',
          'Parlatıcı haznesinin dolu olduğundan emin olun (kurutmayı doğrudan etkiler).',
        ],
        userTip:
          'Soğuk yıkayan makinede tablet tam erimez ve yağlar gideri tıkar; erken onarım pompayı da korur.',
      },
      {
        id: 'temiz-yikamiyor',
        label: 'Bulaşıkları lekeli veya kirli bırakıyor',
        urgency: 'Planlı Bakım / Onarım',
        probableCause:
          'Sirkülasyon (yıkama) motoru basınç kaybı, alt-üst fıskiye kollarının tıkanması veya su yumuşatma grubu arızası.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Tespit',
        repairDuration: 'Ort. 40–60 dk',
        suspectParts: [
          { name: 'Sirkülasyon Motoru', image: '/parts/sirkulasyon-motoru.jpg' },
          { name: 'Akış Ölçer (Flowmeter)', image: '/parts/akis-olcer.jpg' },
        ],
        quickChecks: [
          'Uzun kepçe veya büyük tabakların pervane kollarının dönmesini engellemediğini kontrol edin.',
          'Taban süzgecini çıkarıp sıcak suyla yıkayın ve makine tuzu seviyesini tamamlayın.',
        ],
        userTip:
          'Yıkama sırasında içeriden su püskürtme sesi yerine sadece ince uğultu geliyorsa sirkülasyon motoru arızalıdır.',
      },
      {
        id: 'su-sizdiriyor',
        label: 'Altından su sızdırıyor / sürekli pompa çalışıyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'Alt taban havuzuna su dolmasıyla Aquastop taşma emniyetinin devreye girmesi (E15/E1/F2), conta veya hortum kaçağı.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Acil Öncelikli • Aynı Gün',
        repairDuration: 'Ort. 45–60 dk',
        suspectParts: [
          { name: 'Aquastop Emniyet Sistemi', image: '/parts/aquastop.jpg' },
          { name: 'Tahliye Pompası', image: '/parts/tahliye-pompasi.jpg' },
        ],
        quickChecks: [
          'Tezgâh altı su vanasını hemen kapatın ve cihazın fişini çekin.',
          'Elde yıkama deterjanı kullanıldıysa aşırı köpük taşması sensörü tetiklemiş olabilir.',
        ],
        userTip:
          'Makineyi yana yatırmak geçici çözüm gibi görünse de sızıntı kaynağı onarılmazsa hata kısa sürede tekrarlar.',
      },
      {
        id: 'su-almiyor-bulasik',
        label: 'Su almıyor / musluk simgesi yanıp sönüyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Aquastop giriş valfinin kilitlenmesi, su alma ventili arızası veya akış ölçer (flowmeter) sensörünün okumaması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Atakum 45–60 dk • Aynı Gün',
        repairDuration: 'Ort. 30–50 dk',
        suspectParts: [
          { name: 'Su Alma Ventili', image: '/parts/su-alma-ventili.jpg' },
          { name: 'Akış Ölçer (Flowmeter)', image: '/parts/akis-olcer.jpg' },
        ],
        quickChecks: [
          'Tezgâh altı musluğun tam açık ve hortumun sıkışmamış olduğunu doğrulayın.',
          'Başlat tuşuna 3 saniye basılı tutarak programı sıfırlayıp tekrar deneyin.',
        ],
        userTip:
          'Su giriş hortumunun ucundaki gri kutu (Aquastop) tek başına değiştirilebilir; hortumu kesmeden bizi arayın.',
      },
      {
        id: 'program-takiliyor',
        label: 'Program bitmiyor / 1 dakikada takılı kalıyor',
        urgency: 'Planlı Bakım / Onarım',
        probableCause:
          'Su ısıtma süresinin aşılması, gider tahliye hızının düşmesi veya anakart program zamanlama hatası.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Tespit',
        repairDuration: 'Ort. 40–60 dk',
        suspectParts: [
          { name: 'Isı Pompası / Rezistans', image: '/parts/rezistans.jpg' },
          { name: 'Tahliye Pompası', image: '/parts/tahliye-pompasi.jpg' },
        ],
        quickChecks: [
          'Lavabo altı gider sifon bağlantısında tıkanıklık olup olmadığını kontrol edin.',
          'Cihazın fişini 5 dakika çekip elektronik kartı resetleyin.',
        ],
        userTip:
          '1 dakikada takılı kalma sorunu çoğunlukla makinenin suyu istenen sıcaklığa çıkaramamasından kaynaklanır.',
      },
    ],
  },
  {
    id: 'klima',
    label: 'Klima',
    deviceOption: 'Klima',
    iconName: 'ac',
    symptoms: [
      {
        id: 'sogutmuyor-isitmiyor',
        label: 'Soğuk veya sıcak üflemiyor / verim düşük',
        urgency: 'Acil Müdahale',
        probableCause:
          'Soğutucu gaz kaçağı, dış ünite kapasitör/inverter kart arızası veya yaz-kış geçişini yapan 4 yollu vana sıkışması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Müdahale',
        repairDuration: 'Ort. 45–90 dk',
        suspectParts: [
          { name: '4 Yollu Vana', image: '/parts/dort-yollu-vana.jpg' },
          { name: 'Kapasitör (Kondansatör)', image: '/parts/kapasitor.jpg' },
        ],
        quickChecks: [
          'Kumandada soğutma için Kar Tanesi (Cool), ısıtma için Güneş (Heat) modunun seçili olduğunu doğrulayın.',
          'İç ünite ön toz filtrelerini çıkarıp ışık altında doluluk kontrolü yapın.',
        ],
        userTip:
          'Klima gazı durup dururken bitmez; mutlaka kaçak noktası (rekor/kaynak) onarıldıktan sonra vakumlu gaz dolumu yapılmalıdır.',
      },
      {
        id: 'ic-unite-su',
        label: 'İç üniteden odaya su damlatıyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'Drenaj gider hortumunun yosun/tozla tıkanması, terazi eğiminin bozulması veya kirli petekte buzlanma oluşması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Atakum 45–60 dk • Aynı Gün',
        repairDuration: 'Ort. 30–45 dk',
        suspectParts: [
          { name: 'Drenaj Hattı', image: '/parts/drenaj-hatti.jpg' },
          { name: 'Evaporatör Petek', image: '/parts/evaporator-kondenser.jpg' },
        ],
        quickChecks: [
          'Dışarıdaki su tahliye hortumunun ucunun bidon içinde suya gömülüp ters basınç yapmadığına bakın.',
          'Altında priz veya TV varsa cihazı kapatıp koruma altına alın.',
        ],
        userTip:
          'Basınçlı drenaj açma ve iç tava temizliği ile akıntı aynı gün kalıcı olarak giderilir.',
      },
      {
        id: 'koku-bakim',
        label: 'Kötü koku geliyor / hava akışı zayıf',
        urgency: 'Planlı Bakım / Onarım',
        probableCause:
          'Nemli Samsun ikliminde iç ünite fan tamburu ve serpantinlerde küf, bakteri ve toz tabakası birikimi.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: '45 dk Antibakteriyel Bakım',
        repairDuration: 'Ort. 45 dk',
        suspectParts: [
          { name: 'Evaporatör & Kondenser', image: '/parts/evaporator-kondenser.jpg' },
          { name: 'Drenaj Hattı', image: '/parts/drenaj-hatti.jpg' },
        ],
        quickChecks: [
          'Ön kapağı kaldırıp yıkanabilir toz filtrelerini ılık suyla durulayıp tamamen kurutun.',
          'Klimayı kapatmadan 10 dk önce Fan (Üfleme) modunda çalıştırmak nem birikimini azaltır.',
        ],
        userTip:
          'Özel koruma brandasıyla duvarı kirletmeden yapılan yılda 1 bakım hem sağlığınızı korur hem faturayı %20’ye kadar düşürür.',
      },
      {
        id: 'dis-unite-calismiyor',
        label: 'Dış ünite devreye girmiyor / sigorta atıyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'Dış ünite inverter kart arızası, kalkış kapasitörü şişmesi, kompresör sıkışması veya haberleşme kablosu kopukluğu.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Müdahale',
        repairDuration: 'Ort. 60–90 dk',
        suspectParts: [
          { name: 'İnverter Kart', image: '/parts/inverter-kart.jpg' },
          { name: 'Kompresör (Motor)', image: '/parts/kompresor.jpg' },
        ],
        quickChecks: [
          'Klima sigortasının kapalı olmadığını doğrulayın; tekrar atıyorsa zorlamayın.',
          'İç ünitede yanıp sönen LED sayısını veya ekrandaki hata kodunu (E1, CH05 vb.) not alın.',
        ],
        userTip:
          'Hata kodunu WhatsApp’tan fotoğraf olarak göndermeniz teknisyenimizin doğru yedek parçayla gelmesini hızlandırır.',
      },
      {
        id: 'ic-unite-buzlanma',
        label: 'İç petek veya bakır borular karlanma yapıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Düşük soğutucu gaz basıncı, aşırı tıkalı iç serpantin hava akışı veya boru sıcaklık (NTC) sensörü hatası.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Onarım',
        repairDuration: 'Ort. 45–60 dk',
        suspectParts: [
          { name: 'NTC Sıcaklık Sensörü', image: '/parts/ntc-sensor.jpg' },
          { name: 'Evaporatör Petek', image: '/parts/evaporator-kondenser.jpg' },
        ],
        quickChecks: [
          'Klimayı soğutmadan çıkarıp sadece Fan moduna alarak buzların erimesini bekleyin.',
          'Toz filtreleri tamamen tıkalıysa temizleyip hava akışını kontrol edin.',
        ],
        userTip:
          'Buzlanmış klimayı çalıştırmaya devam etmek kompresöre sıvı dönmesine ve ağır motor arızasına yol açabilir.',
      },
    ],
  },
  {
    id: 'firin',
    label: 'Fırın & Ankastre',
    deviceOption: 'Fırın / Ocak / Ankastre',
    iconName: 'oven',
    symptoms: [
      {
        id: 'firin-isitmiyor',
        label: 'Fırın ışığı yanıyor ama hiç ısıtmıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Alt/üst veya turbo ısıtıcı rezistansın yanması, termostat/komütatör anahtarı arızası ya da termal sigorta atması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Aynı Gün Yerinde Onarım',
        repairDuration: 'Ort. 30–50 dk',
        suspectParts: [
          { name: 'Isıtıcı Rezistans', image: '/parts/rezistans.jpg' },
          { name: 'Termal Sigorta', image: '/parts/termal-sigorta.jpg' },
        ],
        quickChecks: [
          'Elektrik kesintisi sonrası dijital saat yanıp sönüyorsa manuel saat ayarı yapmadan fırın ısıtmaz.',
          'Üst ızgara ve turbo fan modlarını tek tek deneyerek hangi rezistansın çalışmadığını gözlemleyin.',
        ],
        userTip:
          'Sadece bir bölüm (ör. alt rezistans) ısıtmıyorsa yemeklerin altı çiğ kalır; tek parça değişimiyle kısa sürede çözülür.',
      },
      {
        id: 'ocak-sonuyor',
        label: 'Ankastre ocak eli çekince hemen sönüyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'Gaz emniyet çubuğu (termokupl) ucunun arızalanması, musluk içi manyetik bobinin tutmaması veya düğme tam basmaması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Atakum 45–60 dk • Aynı Gün',
        repairDuration: 'Ort. 30–45 dk',
        suspectParts: [
          { name: 'Termokupl (Gaz Emniyeti)', image: '/parts/termokupl.jpg' },
          { name: 'Termal Sigorta', image: '/parts/termal-sigorta.jpg' },
        ],
        quickChecks: [
          'Düğmeyi çıkarıp altında yemek artığı veya engel olup olmadığını kontrol edin.',
          'Bek şapkasının (siyah kapak) tam yerine oturduğundan ve sensör ucuna alev değdiğinden emin olun.',
        ],
        userTip:
          'Gaz emniyet sistemini iptal ettirmek ciddi güvenlik riskidir; orijinal termokupl değişimiyle güvenle çözülür.',
      },
      {
        id: 'firin-sigorta',
        label: 'Fırın çalışınca evin sigortasını attırıyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'Nem alan veya çatlayan fırın rezistansının gövdeye elektrik kaçağı (şase) yapması ya da terminal yanması.',
        serviceMode: 'Yerinde Onarım',
        estimatedTime: 'Acil Öncelikli • Aynı Gün',
        repairDuration: 'Ort. 35–50 dk',
        suspectParts: [
          { name: 'Isıtıcı Rezistans', image: '/parts/rezistans.jpg' },
          { name: 'Termal Sigorta', image: '/parts/termal-sigorta.jpg' },
        ],
        quickChecks: [
          'Fırın fişini prizden çekin ve kaçak akım rölesini tekrar zorlamayın.',
          'Fırın içi yeni yıkandıysa rezistans soketlerine nem kaçmış olabilir.',
        ],
        userTip:
          'Özel izolasyon ölçümü (Megger) ile hangi rezistansın kaçak yaptığı anında bulunup güvenli şekilde değiştirilir.',
      },
      {
        id: 'mikrodalga-isitmiyor',
        label: 'Mikrodalga dönüyor ve çalışıyor ama ısıtmıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Yüksek frekanslı magnetron parçasının ömrünü tamamlaması, yüksek voltaj sigortası/diyotu veya kapasitör arızası.',
        serviceMode: 'Atakum Atölye / Yerinde',
        estimatedTime: 'Aynı Gün Test & Onarım',
        repairDuration: 'Ort. 45–60 dk',
        suspectParts: [
          { name: 'Magnetron', image: '/parts/magnetron.jpg' },
          { name: 'Termal Sigorta', image: '/parts/termal-sigorta.jpg' },
        ],
        quickChecks: [
          'İçerideki mika (gri yan plaka) üzerinde yanık veya kıvılcım izi olup olmadığını kontrol edin.',
          'Metal kenarlı tabak veya alüminyum folyo kullanılmadığından emin olun.',
        ],
        userTip:
          'Mikrodalga içinde fiş çekili olsa bile yüksek voltaj depolanır; kapağını kesinlikle evde açmayın.',
      },
    ],
  },
  {
    id: 'supurge',
    label: 'Süpürge & Robot',
    deviceOption: 'Dyson / Robot Süpürge',
    iconName: 'vacuum',
    symptoms: [
      {
        id: 'sarj-batarya',
        label: 'Şarjı çok çabuk bitiyor / kırmızı ışık yanıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Lityum-iyon batarya hücre ömrünün dolması, BMS akıllı koruma devresi kilitlenmesi veya şarj adaptörü arızası.',
        serviceMode: 'Atakum Atölye / Yerinde',
        estimatedTime: 'Aynı Gün Test & Değişim',
        repairDuration: 'Ort. 30–60 dk',
        suspectParts: [
          { name: 'BMS Batarya Devresi', image: '/parts/bms-batarya.jpg' },
          { name: 'Termal Sigorta', image: '/parts/termal-sigorta.jpg' },
        ],
        quickChecks: [
          'Cihazı 3 saat kesintisiz şarjda bırakıp adaptör ucunda ısınma veya temassızlık var mı bakın.',
          'Boost / Max modda pil ömrü normalden 3 kat hızlı tükenir; Eco modda süreyi ölçün.',
        ],
        userTip:
          'Orijinal olmayan yüksek voltajlı adaptörler anakarta zarar verir; hücre yenileme veya orijinal batarya ile ilk günkü süreye döner.',
      },
      {
        id: 'cekis-motor',
        label: 'Çekiş gücü düştü veya kesik kesik çalışıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'HEPA/siklon tıkanması, tetik mekanizması kırılması, motor kömürü bitmesi veya dijital motor rulman arızası.',
        serviceMode: 'Atakum Atölye / Yerinde',
        estimatedTime: 'Aynı Gün Hızlı Onarım',
        repairDuration: 'Ort. 30–60 dk',
        suspectParts: [
          { name: 'Motor Kömürü (Fırça)', image: '/parts/motor-komuru.jpg' },
          { name: 'BMS Batarya Devresi', image: '/parts/bms-batarya.jpg' },
        ],
        quickChecks: [
          'Boru ve başlık içini çıkarıp tıkanıklık (çorap, kâğıt vb.) olmadığını kontrol edin.',
          'Yıkanan filtre tam 24 saat kurumadan takıldıysa motor kesik kesik çalışır.',
        ],
        userTip:
          'Yanlışlıkla su veya ıslak zemin çekildiyse cihazı tekrar çalıştırmadan aynı gün servisimize ulaştırın; motor yanmadan kurtarılabilir.',
      },
      {
        id: 'robot-lidar',
        label: 'Robot süpürge haritalama yapmıyor / dönüyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Lidar lazer kule motoru/kayışı arızası (Hata 1), tekerlek enkoderi sıkışması veya ön tampon mikro switch hatası.',
        serviceMode: 'Atakum Atölye / Yerinde',
        estimatedTime: '1 İş Günü İçinde Teslim',
        repairDuration: 'Ort. 1–2 saat',
        suspectParts: [
          { name: 'Lidar Sensör Kulesi', image: '/parts/lidar-kulesi.jpg' },
          { name: 'BMS Batarya Devresi', image: '/parts/bms-batarya.jpg' },
        ],
        quickChecks: [
          'Alt uçurum sensörlerini ve yan duvar sensörünü kuru mikrofiber bezle silin.',
          'Üst yuvarlak kule içinde saç/ip sıkışması olup olmadığını nazikçe kontrol edin.',
        ],
        userTip:
          'Roborock, Xiaomi, Dreame ve tüm robot süpürgelerde Lidar modülü ve tekerlek grubu garantili olarak yenilenir.',
      },
      {
        id: 'supurge-yanik-koku',
        label: 'Süpürgeden yanık kokusu geliyor / aşırı ısınıyor',
        urgency: 'Acil Müdahale',
        probableCause:
          'Motor sargı ısınması, fırça kömürlerinin bitip kollektörde ark yapması veya hava soğutma kanalının dolması.',
        serviceMode: 'Atakum Atölye / Yerinde',
        estimatedTime: 'Aynı Gün Ön Tespit',
        repairDuration: 'Ort. 45–60 dk',
        suspectParts: [
          { name: 'Motor Kömürü (Fırça)', image: '/parts/motor-komuru.jpg' },
          { name: 'Termal Sigorta', image: '/parts/termal-sigorta.jpg' },
        ],
        quickChecks: [
          'Cihazı derhal kapatıp fişten çekin; soğumadan tekrar çalıştırmayın.',
          'Toz haznesi ve HEPA filtrenin tamamen dolup hava akışını kesmediğini kontrol edin.',
        ],
        userTip:
          'Erken müdahalede sadece kömür ve iç temizlikle motor kurtulur; yanana kadar zorlanırsa komple motor değişimi gerekir.',
      },
    ],
  },
  {
    id: 'kahve-utu',
    label: 'Kahve & Ütü',
    deviceOption: 'Küçük Ev Aleti (Ütü, Kahve, Fön, Mikrodalga)',
    iconName: 'coffee',
    symptoms: [
      {
        id: 'kahve-basinc',
        label: 'Kahve makinesi su çekmiyor / soğuk akıtıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Termoblok içi kireç tıkanması, titreşimli su pompası arızası veya akış ölçer (flowmeter) sensör hatası.',
        serviceMode: 'Atakum Atölye / Yerinde',
        estimatedTime: 'Aynı Gün Ön Tespit',
        repairDuration: 'Ort. 45–90 dk',
        suspectParts: [
          { name: 'Termoblok Isıtıcı', image: '/parts/termoblok.jpg' },
          { name: 'Akış Ölçer (Flowmeter)', image: '/parts/akis-olcer.jpg' },
        ],
        quickChecks: [
          'Su haznesinin yerine tam oturduğunu ve alt mıknatıs şamandırasının takılmadığını kontrol edin.',
          'Kireç uyarı ışığı yanıyorsa sirke yerine uygun kireç çözücü ile temizlik programı başlatın.',
        ],
        userTip:
          'Sirke ve limon tuzu kahve makinesi contalarını ve alüminyum termobloğu eritir; profesyonel kireç temizliği ile ömrü uzar.',
      },
      {
        id: 'utu-buhar',
        label: 'Buhar kazanlı ütü buhar vermiyor / su akıtıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Selenoid buhar valfinin kireçten sıkışması, kazan içi kireç birikimi, taban termostatı veya tetik anahtarı arızası.',
        serviceMode: 'Atakum Atölye / Yerinde',
        estimatedTime: 'Aynı Gün / Ertesi Gün Teslim',
        repairDuration: 'Ort. 45–60 dk',
        suspectParts: [
          { name: 'Selenoid Buhar Valfi', image: '/parts/selenoid-buhar-valfi.jpg' },
          { name: 'Termoblok', image: '/parts/termoblok.jpg' },
        ],
        quickChecks: [
          'Tetiğe bastığınızda kazan içinden ince bir "tık" sesi gelip gelmediğini dinleyin.',
          'Kazan kireç tahliye tapasını soğukken açıp biriken tortuyu durulayın.',
        ],
        userTip:
          'Buhar kazanlı ütülerde kireçli musluk suyu yerine arıtılmış veya %50 saf su karışımı kullanmak valf ömrünü 2 kat uzatır.',
      },
      {
        id: 'sac-airfryer',
        label: 'Airfryer / Saç kurutma çalışmıyor veya ısıtmıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Aşırı ısınma sonucu termal sigorta atması, kablo dip kırılması, rezistans yanması veya fan motoru sıkışması.',
        serviceMode: 'Atakum Atölye / Yerinde',
        estimatedTime: 'Aynı Gün Hızlı Onarım',
        repairDuration: 'Ort. 30–60 dk',
        suspectParts: [
          { name: 'Termal Sigorta', image: '/parts/termal-sigorta.jpg' },
          { name: 'Isıtıcı Rezistans', image: '/parts/rezistans.jpg' },
        ],
        quickChecks: [
          'Airfryer sepetinin tam kilitlendiğini (kapak emniyet svici) kontrol edin.',
          'Saç kurutma makinesinin arka hava ızgarasındaki toz/saç birikimini temizleyin.',
        ],
        userTip:
          'Kablo dipten oynatınca gidip geliyorsa kıvılcım riski nedeniyle kullanmayı bırakın; güvenli kablo ve sigorta değişimi aynı gün yapılır.',
      },
      {
        id: 'kahve-su-kaciriyor',
        label: 'Espresso makinesi altından su / kahve kaçırıyor',
        urgency: 'Öncelikli Servis',
        probableCause:
          'Demleme grubu O-ring contalarının sertleşmesi, basınç tahliye valfi aşınması veya iç silikon hortum çatlaması.',
        serviceMode: 'Atakum Atölye / Yerinde',
        estimatedTime: '1 İş Günü İçinde Teslim',
        repairDuration: 'Ort. 60–90 dk',
        suspectParts: [
          { name: 'Termoblok', image: '/parts/termoblok.jpg' },
          { name: 'Selenoid Valf', image: '/parts/selenoid-buhar-valfi.jpg' },
        ],
        quickChecks: [
          'Damlama tepsisini ve atık kahve haznesini boşaltıp suyun tam nereden sızdığını gözlemleyin.',
          'Demleme ünitesi çıkarılabiliyorsa ılık suyla yıkayıp tam oturduğundan emin olun.',
        ],
        userTip:
          'Su kaçağı iç elektronik karta ulaşmadan yapılan conta ve hortum revizyonu makineyi büyük arızadan kurtarır.',
      },
    ],
  },
];

export interface CustomerReview {
  id: string;
  author: string;
  initials: string;
  avatar: string;
  district: string;
  device: string;
  date: string;
  rating: number;
  comment: string;
}

export const GOOGLE_REVIEWS: CustomerReview[] = [
  {
    id: 'r1',
    author: 'Emre Karaca',
    initials: 'EK',
    avatar: '/avatars/r1.jpg',
    district: 'Atakum • Yeni Mahalle',
    device: 'Buzdolabı Servisi',
    date: '2 hafta önce',
    rating: 5,
    comment:
      'Akşam saatlerinde buzdolabımızın alt kısmı soğutmamaya başladı. Aradık, Atakum’dan 45 dakika içinde geldiler. Sensör ve fan arızasını yerinde tespit edip fiyat onayımızla hemen çözdüler. Garanti fişini de bıraktılar.',
  },
  {
    id: 'r2',
    author: 'Selin Demirtaş',
    initials: 'SD',
    avatar: '/avatars/r2.jpg',
    district: 'Atakum • Mimarsinan',
    device: 'Dyson Şarjlı Süpürge',
    date: '3 hafta önce',
    rating: 5,
    comment:
      'Dyson V11 süpürgemin tetiği kırılmış ve çekişi düşmüştü. Atakum’daki yerlerine bıraktım, aynı gün içinde hem tetiği yenilediler hem komple iç bakımını yaptılar. Gerçekten ilk günkü gibi oldu.',
  },
  {
    id: 'r3',
    author: 'Mustafa Aydın',
    initials: 'MA',
    avatar: '/avatars/r3.jpg',
    district: 'İlkadım • Derebahçe',
    device: 'Çamaşır Makinesi',
    date: '1 ay önce',
    rating: 5,
    comment:
      'Bosch çamaşır makinemiz E18 hatası verip su boşaltmıyordu. Çok kibar ve temiz çalışan bir usta geldi, tahliye pompasını orijinal parçayla değiştirdi. Fiyatı da gayet makul ve şeffaftı.',
  },
  {
    id: 'r4',
    author: 'Zeynep Kılıç',
    initials: 'ZK',
    avatar: '/avatars/r4.jpg',
    district: 'Atakum • Körfez',
    device: 'Klima Bakım & Gaz',
    date: '1 ay önce',
    rating: 5,
    comment:
      'Yaz öncesi iki klimamızın detaylı temizliği ve gaz kontrolü için çağırdık. Evi hiç kirletmeden özel koruma brandasıyla yıkadılar, koku tamamen gitti ve soğutması ciddi fark etti.',
  },
  {
    id: 'r5',
    author: 'Hakan Özdemir',
    initials: 'HÖ',
    avatar: '/avatars/r5.jpg',
    district: 'Canik • Karşıyaka',
    device: 'Ticari Sütlük Dolabı',
    date: '2 ay önce',
    rating: 5,
    comment:
      'Marketimizdeki sütlük dolabı Pazar günü arızalandı, ürünler bozulmadan yetişip kompresör ve gaz devresini onardılar. Samsun’da ticari soğutmada gözünüz kapalı güvenebileceğiniz bir ekip.',
  },
  {
    id: 'r6',
    author: 'Elif Şahin',
    initials: 'EŞ',
    avatar: '/avatars/r6.jpg',
    district: 'Atakum • Cumhuriyet Mah.',
    device: 'Buhar Kazanlı Ütü & Kahve Makinesi',
    date: '2 ay önce',
    rating: 5,
    comment:
      'Philips buhar kazanlı ütüm su akıtıyordu, kahve makinem de kireçten tıkanmıştı. İkisini birden tamir ettiler, ne işlem yapıldığını tek tek anlattılar. Atakum’da böyle dürüst esnaf bulmak harika.',
  },
];
