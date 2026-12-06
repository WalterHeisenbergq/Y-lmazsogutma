export const CONTACT_INFO = {
  brandName: 'Yılmaz Soğutma',
  city: 'Samsun',
  hubDistrict: 'Atakum',
  phoneDisplay: '0542 897 55 38',
  phoneHref: 'tel:+905428975538',
  whatsappNumber: '905428975538',
  whatsappDisplay: '0542 897 55 38',
  whatsappHref:
    'https://wa.me/905428975538?text=Merhaba%2C%20Samsun%20Y%C4%B1lmaz%20So%C4%9Futma%20teknik%20servisinden%20destek%20almak%20istiyorum.',
  email: 'servis@yilmazsogutma.com.tr',
  address: 'Cumhuriyet Mah. Adnan Menderes Blv. No: 42/A, Atakum / Samsun',
  workingHours: [
    { label: 'Pazartesi – Cumartesi', hours: '08:30 – 21:00' },
    { label: 'Pazar (Acil Arıza Hattı)', hours: '10:00 – 18:00' },
  ],
  serviceAreas: [
    'Atakum (Merkez)',
    'İlkadım',
    'Canik',
    'Tekkeköy',
    'Bafra',
    'Çarşamba',
    'Samsun Tüm İlçeler',
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Hizmetler', href: '#hizmetlerimiz' },
  { label: 'Yorumlar', href: '#yorumlar' },
  { label: 'İletişim', href: '#iletisim' },
] as const;

export const HERO_STATS = [
  { value: '15+ Yıl', label: 'Sektör Tecrübesi' },
  { value: '25+ Marka', label: 'Beyaz Eşya & Küçük Ev Aleti' },
  { value: '12 Ay', label: 'Parça & İşçilik Garantisi' },
  { value: 'Aynı Gün', label: 'Atakum & Samsun Müdahale' },
] as const;

export const TRUST_SIGNALS = [
  {
    title: 'Atakum & Samsun Aynı Gün Servis',
    description: 'Atakum merkezli mobil ekiplerimizle Samsun genelinde aynı gün adresinizdeyiz.',
  },
  {
    title: '1 Yıl Parça & İşçilik Garantisi',
    description: 'Değiştirilen her orijinal yedek parça ve işçilik faturalı garantilidir.',
  },
  {
    title: 'Şeffaf Fiyatlandırma',
    description: 'Arıza tespiti sonrası onayınız alınmadan hiçbir işleme başlanmaz.',
  },
  {
    title: 'Tüm Markalara Hizmet',
    description: 'Beyaz eşya, soğutma ve küçük ev aletlerinde tüm yerli/ithal markalara destek.',
  },
] as const;

export type ServiceGroup = 'Beyaz Eşya & Soğutma' | 'Küçük Ev Aletleri';

export interface ServiceItem {
  id: string;
  group: ServiceGroup;
  categoryLabel: string;
  title: string;
  shortLabel: string;
  deviceOption: string;
  description: string;
  faults: string[];
  iconName:
    | 'refrigerator'
    | 'washing'
    | 'dishwasher'
    | 'ac'
    | 'oven'
    | 'commercial'
    | 'vacuum'
    | 'coffee'
    | 'iron'
    | 'hairDryer'
    | 'blender'
    | 'microwave';
}

export const SERVICES: ServiceItem[] = [
  /* --- BEYAZ EŞYA & SOĞUTMA (6 HİZMET) --- */
  {
    id: 'buzdolabi',
    group: 'Beyaz Eşya & Soğutma',
    categoryLabel: 'Soğutma',
    title: 'Buzdolabı & Derin Dondurucu Servisi',
    shortLabel: 'Buzdolabı',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    description:
      'No-Frost, statik ve gardırop tipi tüm buzdolapları ile derin dondurucularda yerinde arıza tespiti, kompresör ve gaz devresi onarımı.',
    faults: [
      'Soğutmama / Karlanma',
      'Kompresör & Motor Arızası',
      'Anakart & Sensör Hatası',
      'Su Akıtma & Ses',
    ],
    iconName: 'refrigerator',
  },
  {
    id: 'camasir',
    group: 'Beyaz Eşya & Soğutma',
    categoryLabel: 'Beyaz Eşya',
    title: 'Çamaşır & Kurutma Makinesi Servisi',
    shortLabel: 'Çamaşır Makinesi',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    description:
      'Sıkma yapmayan, su almayan veya yüksek sesle çalışan çamaşır ve ısı pompalı kurutma makinelerinde hızlı mekanik ve elektronik onarım.',
    faults: [
      'Su Boşaltmama / Alma',
      'Kazan & Rulman Sesi',
      'Sıkma Yapmama',
      'Kapak Kilidi & Kart',
    ],
    iconName: 'washing',
  },
  {
    id: 'bulasik',
    group: 'Beyaz Eşya & Soğutma',
    categoryLabel: 'Beyaz Eşya',
    title: 'Bulaşık Makinesi Servisi',
    shortLabel: 'Bulaşık Makinesi',
    deviceOption: 'Bulaşık Makinesi',
    description:
      'Yıkama performansı düşen, ısıtmayan veya hata kodu veren tüm ankastre ve solo bulaşık makineleri için garantili teknik müdahale.',
    faults: [
      'Isıtmama / Kurutmama',
      'Temiz Yıkamama',
      'Su Sızdırma',
      'Pompa & Rezistans',
    ],
    iconName: 'dishwasher',
  },
  {
    id: 'klima',
    group: 'Beyaz Eşya & Soğutma',
    categoryLabel: 'Soğutma',
    title: 'Klima Bakım, Montaj & Gaz Dolumu',
    shortLabel: 'Klima',
    deviceOption: 'Klima',
    description:
      'Split, inverter ve salon tipi klimalarda profesyonel söküm-montaj, antibakteriyel detaylı bakım, vakumlu gaz dolumu ve elektronik kart tamiri.',
    faults: [
      'Soğutmama / Isıtmama',
      'Gaz Kaçağı & Dolum',
      'İç Ünite Su Damlatma',
      'Periyodik Bakım',
    ],
    iconName: 'ac',
  },
  {
    id: 'firin',
    group: 'Beyaz Eşya & Soğutma',
    categoryLabel: 'Beyaz Eşya',
    title: 'Fırın, Ocak & Ankastre Servisi',
    shortLabel: 'Fırın / Ankastre',
    deviceOption: 'Fırın / Ocak / Ankastre',
    description:
      'Ankastre fırın, indüksiyon/doğalgaz ocak ve davlumbazlarda rezistans, termostat, ateşleme ve gaz emniyet valfi onarımları.',
    faults: [
      'Isıtmama / Pişirmeme',
      'Termostat & Fan Arızası',
      'Ocak Ateşleme Sorunu',
      'Dokunmatik Panel',
    ],
    iconName: 'oven',
  },
  {
    id: 'ticari',
    group: 'Beyaz Eşya & Soğutma',
    categoryLabel: 'Ticari Soğutma',
    title: 'Ticari Soğutma & Dolap Sistemleri',
    shortLabel: 'Ticari Soğutma',
    deviceOption: 'Ticari Soğutma / Soğuk Oda',
    description:
      'Samsun genelindeki market, restoran, pastane ve kasaplar için sütlük, şarküteri dolabı, buz makinesi ve soğuk hava depolarında kesintisiz acil destek.',
    faults: [
      'Soğuk Oda Arızası',
      'Şarküteri & Sütlük Dolabı',
      'Buz Makinesi Tamiri',
      'Kompresör & Fan Değişimi',
    ],
    iconName: 'commercial',
  },

  /* --- KÜÇÜK EV ALETLERİ (6 HİZMET) --- */
  {
    id: 'supurge',
    group: 'Küçük Ev Aletleri',
    categoryLabel: 'Temizlik',
    title: 'Elektrikli & Robot Süpürge Servisi',
    shortLabel: 'Süpürge & Robot',
    deviceOption: 'Elektrikli / Robot Süpürge',
    description:
      'Dyson, Roborock, Xiaomi, Philips, Fakir ve Rowenta başta olmak üzere tüm dikey şarjlı, robot ve toz torbasız süpürgelerde motor, batarya ve sensör onarımı.',
    faults: [
      'Çekiş Gücü Düşmesi',
      'Batarya & Şarj Sorunu',
      'Lidar / Sensör Hatası',
      'Motor & Başlık Tamiri',
    ],
    iconName: 'vacuum',
  },
  {
    id: 'kahve',
    group: 'Küçük Ev Aletleri',
    categoryLabel: 'İçecek',
    title: 'Kahve, Espresso & Çay Makinesi Servisi',
    shortLabel: 'Kahve & Çay Makinesi',
    deviceOption: 'Kahve / Çay Makinesi',
    description:
      'Tam otomatik espresso makineleri, Türk kahvesi ve filtre kahve makineleri ile çaycılarda basınç pompası, rezistans, öğütücü ve kireç bakımı.',
    faults: [
      'Su Isıtmama / Akıtmama',
      'Pompa & Basınç Düşüklüğü',
      'Öğütücü & Kart Arızası',
      'Kireç & Genel Bakım',
    ],
    iconName: 'coffee',
  },
  {
    id: 'utu',
    group: 'Küçük Ev Aletleri',
    categoryLabel: 'Ütüleme',
    title: 'Ütü & Buhar Kazanlı Ütü Servisi',
    shortLabel: 'Ütü & Buhar Kazanı',
    deviceOption: 'Ütü / Buhar Kazanlı Ütü',
    description:
      'Buhar kazanlı ve standart ütülerde buhar basıncı kaybı, tabandan su/kireç akıtma, termostat, pompa ve kablo arızalarına garantili çözüm.',
    faults: [
      'Buhar Vermeme / Az Buhar',
      'Su & Kireç Akıtma',
      'Isıtmama & Termostat',
      'Kablo & Pompa Değişimi',
    ],
    iconName: 'iron',
  },
  {
    id: 'sac-kurutma',
    group: 'Küçük Ev Aletleri',
    categoryLabel: 'Kişisel Bakım',
    title: 'Saç Kurutma & Şekillendirici Servisi',
    shortLabel: 'Saç Kurutma & Fön',
    deviceOption: 'Saç Kurutma / Şekillendirici',
    description:
      'Profesyonel fön makineleri, Dyson Airwrap/Supersonic, saç düzleştirici ve maşalarda kablo kopması, ısı sensörü, rezistans ve motor onarımı.',
    faults: [
      'Hiç Çalışmama / Temassızlık',
      'Sıcak Üflememe',
      'Kablo & Fiş Yenileme',
      'Motor & Fan Temizliği',
    ],
    iconName: 'hairDryer',
  },
  {
    id: 'airfryer-blender',
    group: 'Küçük Ev Aletleri',
    categoryLabel: 'Mutfak',
    title: 'Airfryer, Blender & Mutfak Robotu Servisi',
    shortLabel: 'Airfryer & Blender',
    deviceOption: 'Airfryer / Blender / Robot',
    description:
      'Airfryer sıcak hava fritözleri, el blenderı, mutfak şefi, mikser ve tost makinelerinde dişli, rezistans, fan motoru ve elektronik kart tamiri.',
    faults: [
      'Airfryer Isıtmama / Fan',
      'Blender Dişli Sıyırması',
      'Tost Makinesi Rezistans',
      'Güç Kartı & Düğme Arızası',
    ],
    iconName: 'blender',
  },
  {
    id: 'mikrodalga-kettle',
    group: 'Küçük Ev Aletleri',
    categoryLabel: 'Mutfak',
    title: 'Mikrodalga, Kettle & Diğer Küçük Aletler',
    shortLabel: 'Mikrodalga & Kettle',
    deviceOption: 'Mikrodalga / Kettle / Diğer',
    description:
      'Solo/ankastre mikrodalga fırınlar, elektrikli su ısıtıcılar ve katı meyve sıkacaklarında magnetron, yüksek voltaj sigortası, dokunmatik panel ve soket tamiri.',
    faults: [
      'Mikrodalga Isıtmama',
      'Döner Tabla & Işık Arızası',
      'Kettle Taban & Termostat',
      'Sigorta & Kart Onarımı',
    ],
    iconName: 'microwave',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Arıza Kaydı',
    description:
      'Telefon, WhatsApp veya online talep formu üzerinden cihaz markanızı, ilçenizi ve arıza bilgisini birkaç saniyede iletin.',
  },
  {
    number: '02',
    title: 'Aynı Gün Yönlendirme',
    description:
      'Atakum merkezimizden veya Samsun bölge ekiplerimizden size en yakın teknisyenimiz donanımlı servis aracıyla yola çıkar.',
  },
  {
    number: '03',
    title: 'Yerinde Tespit & Onaylı Fiyat',
    description:
      'Cihazınız test edilir, arıza netleştirilir ve onarım maliyeti işlem öncesi şeffaf biçimde onayınıza sunulur.',
  },
  {
    number: '04',
    title: 'Garantili Onarım',
    description:
      'Onayınızla birlikte orijinal yedek parça kullanılarak onarım tamamlanır; cihaz çalışır halde teslim edilip 1 yıl garanti formu verilir.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Samsun’un hangi ilçelerine teknik servis hizmeti veriyorsunuz?',
    answer:
      'Atakum merkezli olmak üzere İlkadım, Canik ve Tekkeköy’de aynı gün hızlı müdahale sağlıyoruz. Ayrıca Bafra, Çarşamba, Terme, 19 Mayıs ve Samsun’un diğer tüm ilçelerine planlı ve acil mobil servis desteği sunuyoruz.',
  },
  {
    question: 'Hangi küçük ev aletlerinin tamirini yapıyorsunuz?',
    answer:
      'Dyson, Philips, Roborock, Xiaomi, Tefal, Rowenta, Fakir, Braun, Miele, De’Longhi ve Kärcher başta olmak üzere tüm marka şarjlı/robot süpürge, kahve ve çay makinesi, buhar kazanlı ütü, saç kurutma/şekillendirici, airfryer, blender, tost makinesi ve mikrodalga cihazlarının garantili onarımını yapıyoruz.',
  },
  {
    question: 'Servis ücreti nasıl belirleniyor? Gizli masraf çıkar mı?',
    answer:
      'Teknisyenimiz cihazın arızasını profesyonel ölçüm ekipmanlarıyla tespit eder ve parça + işçilik dahil net onarım tutarını size sunar. Onarım onaylanırsa arıza tespit ücreti toplam tutardan düşülür; onayınız olmadan hiçbir işlem yapılmaz.',
  },
  {
    question: 'Hangi marka beyaz eşya ve soğutma cihazlarına hizmet veriyorsunuz?',
    answer:
      'Arçelik, Beko, Bosch, Siemens, Vestel, Profilo, Samsung, LG, Altus, Regal, Electrolux, Indesit, Grundig ve Hotpoint başta olmak üzere tüm yerli ve ithal markaların garantisi sona ermiş cihazlarına özel teknik servis hizmeti sunuyoruz.',
  },
  {
    question: 'Değiştirilen yedek parçalar ve yapılan işçilik garantili mi?',
    answer:
      'Evet. Yılmaz Soğutma tarafından değiştirilen tüm orijinal yedek parçalar ve yapılan teknik işçilik 1 yıl (12 ay) süreyle servis garantisi altındadır. İşlem sonunda garanti bilgilerini içeren servis fişiniz tarafınıza teslim edilir.',
  },
  {
    question: 'Ödemeyi nasıl yapabilirim?',
    answer:
      'Onarım tamamlanıp cihazınızı çalışır durumda teslim aldıktan sonra kapıda veya servis merkezimizde nakit, kredi kartı / banka kartı (mobil POS) ya da havale/EFT ile ödeme yapabilirsiniz.',
  },
] as const;

export const DEVICE_TYPES = [
  'Buzdolabı / Derin Dondurucu',
  'Çamaşır / Kurutma Makinesi',
  'Bulaşık Makinesi',
  'Klima',
  'Fırın / Ocak / Ankastre',
  'Ticari Soğutma / Soğuk Oda',
  'Elektrikli / Robot Süpürge',
  'Kahve / Çay Makinesi',
  'Ütü / Buhar Kazanlı Ütü',
  'Saç Kurutma / Şekillendirici',
  'Airfryer / Blender / Robot',
  'Mikrodalga / Kettle / Diğer',
] as const;
