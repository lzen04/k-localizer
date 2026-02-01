export interface Language {
  code: string
  nativeName: string
}

export interface HeroTranslations {
  subtitle: string
  uploadPrompt: string
  analyzing: string
  cta: string
}

export const LANGUAGES: Language[] = [
  { code: 'ko', nativeName: '한국어' },
  { code: 'en', nativeName: 'English' },
  { code: 'ja', nativeName: '日本語' },
  { code: 'zh-Hans', nativeName: '简体中文' },
  { code: 'zh-Hant', nativeName: '繁體中文' },
  { code: 'fr', nativeName: 'Français' },
  { code: 'de', nativeName: 'Deutsch' },
  { code: 'es', nativeName: 'Español' },
  { code: 'it', nativeName: 'Italiano' },
  { code: 'pt-BR', nativeName: 'Português (Brasil)' },
  { code: 'pt-PT', nativeName: 'Português (Portugal)' },
  { code: 'ru', nativeName: 'Русский' },
  { code: 'ar', nativeName: 'العربية' },
  { code: 'hi', nativeName: 'हिन्दी' },
  { code: 'th', nativeName: 'ไทย' },
  { code: 'vi', nativeName: 'Tiếng Việt' },
  { code: 'id', nativeName: 'Bahasa Indonesia' },
  { code: 'tr', nativeName: 'Türkçe' },
  { code: 'pl', nativeName: 'Polski' },
  { code: 'nl', nativeName: 'Nederlands' },
  { code: 'sv', nativeName: 'Svenska' },
  { code: 'el', nativeName: 'Ελληνικά' },
  { code: 'cs', nativeName: 'Čeština' },
  { code: 'ro', nativeName: 'Română' },
  { code: 'hu', nativeName: 'Magyar' },
  { code: 'da', nativeName: 'Dansk' },
  { code: 'fi', nativeName: 'Suomi' },
  { code: 'no', nativeName: 'Norsk' },
  { code: 'he', nativeName: 'עברית' },
  { code: 'fa', nativeName: 'فارسی' },
  { code: 'ur', nativeName: 'اردو' },
  { code: 'bn', nativeName: 'বাংলা' },
  { code: 'ms', nativeName: 'Bahasa Melayu' },
  { code: 'fil', nativeName: 'Filipino' },
  { code: 'uk', nativeName: 'Українська' },
  { code: 'sk', nativeName: 'Slovenčina' },
  { code: 'bg', nativeName: 'Български' },
  { code: 'hr', nativeName: 'Hrvatski' },
  { code: 'sr', nativeName: 'Српски' },
  { code: 'sl', nativeName: 'Slovenščina' },
  { code: 'et', nativeName: 'Eesti' },
  { code: 'lv', nativeName: 'Latviešu' },
  { code: 'lt', nativeName: 'Lietuvių' },
  { code: 'sw', nativeName: 'Kiswahili' },
  { code: 'am', nativeName: 'አማርኛ' },
  { code: 'ta', nativeName: 'தமிழ்' },
  { code: 'te', nativeName: 'తెలుగు' },
  { code: 'mr', nativeName: 'मराठी' },
  { code: 'gu', nativeName: 'ગુજરાતી' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ' },
]

const defaultHero: HeroTranslations = {
  subtitle: "Planning your expansion into Korea? Let's start with a review of your website content.",
  uploadPrompt: 'Please enter your screenshot',
  analyzing: 'Analyzing...',
  cta: 'Get started in 3 seconds',
}

export const HERO_TRANSLATIONS: Record<string, HeroTranslations> = {
  ko: {
    subtitle: '한국 시장 진출을 계획 중이신가요? 웹사이트 콘텐츠 리뷰부터 시작해 보세요.',
    uploadPrompt: '스크린샷을 입력해주세요',
    analyzing: '분석 중...',
    cta: '3초 만에 시작하기',
  },
  en: defaultHero,
  ja: {
    subtitle: '韓国進出をお考えですか？ウェブサイトコンテンツのレビューから始めましょう。',
    uploadPrompt: 'スクリーンショットを入力してください',
    analyzing: '分析中...',
    cta: '3秒で始める',
  },
  'zh-Hans': {
    subtitle: '计划进军韩国市场？从网站内容审核开始吧。',
    uploadPrompt: '请上传您的截图',
    analyzing: '分析中...',
    cta: '3秒快速开始',
  },
  'zh-Hant': {
    subtitle: '計劃進軍韓國市場？從網站內容審核開始吧。',
    uploadPrompt: '請上傳您的截圖',
    analyzing: '分析中...',
    cta: '3秒快速開始',
  },
  fr: {
    subtitle: "Prévoyez-vous d'élargir en Corée ? Commencez par une revue de votre contenu web.",
    uploadPrompt: 'Veuillez entrer votre capture d\'écran',
    analyzing: 'Analyse en cours...',
    cta: 'Commencer en 3 secondes',
  },
  de: {
    subtitle: 'Planen Sie die Expansion nach Korea? Beginnen Sie mit einer Überprüfung Ihrer Website-Inhalte.',
    uploadPrompt: 'Bitte geben Sie Ihren Screenshot ein',
    analyzing: 'Analyse läuft...',
    cta: 'In 3 Sekunden starten',
  },
  es: {
    subtitle: '¿Planeas expandirte a Corea? Empieza con una revisión del contenido de tu web.',
    uploadPrompt: 'Introduce tu captura de pantalla',
    analyzing: 'Analizando...',
    cta: 'Empezar en 3 segundos',
  },
  it: {
    subtitle: 'Pianifichi l\'espansione in Corea? Inizia con una revisione dei contenuti del tuo sito.',
    uploadPrompt: 'Inserisci il tuo screenshot',
    analyzing: 'Analisi in corso...',
    cta: 'Inizia in 3 secondi',
  },
  'pt-BR': {
    subtitle: 'Planejando expandir para a Coreia? Comece com uma análise do conteúdo do seu site.',
    uploadPrompt: 'Insira sua captura de tela',
    analyzing: 'Analisando...',
    cta: 'Começar em 3 segundos',
  },
  'pt-PT': {
    subtitle: 'A planear a expansão para a Coreia? Comece com uma revisão do conteúdo do seu site.',
    uploadPrompt: 'Introduza a sua captura de ecrã',
    analyzing: 'A analisar...',
    cta: 'Começar em 3 segundos',
  },
  ru: {
    subtitle: 'Планируете выход на рынок Кореи? Начните с проверки контента вашего сайта.',
    uploadPrompt: 'Введите скриншот',
    analyzing: 'Анализ...',
    cta: 'Начать за 3 секунды',
  },
  ar: {
    subtitle: 'هل تخطط للتوسع في كوريا؟ ابدأ بمراجعة محتوى موقعك.',
    uploadPrompt: 'يرجى إدخال لقطة الشاشة',
    analyzing: 'جاري التحليل...',
    cta: 'ابدأ في 3 ثوانٍ',
  },
  hi: {
    subtitle: 'क्या आप कोरिया में विस्तार की योजना बना रहे हैं? अपनी वेबसाइट सामग्री की समीक्षा से शुरू करें।',
    uploadPrompt: 'कृपया अपना स्क्रीनशॉट दर्ज करें',
    analyzing: 'विश्लेषण हो रहा है...',
    cta: '3 सेकंड में शुरू करें',
  },
  th: {
    subtitle: 'วางแผนขยายสู่เกาหลี? เริ่มจากการตรวจสอบเนื้อหาเว็บไซต์ของคุณ',
    uploadPrompt: 'กรุณาใส่ภาพหน้าจอ',
    analyzing: 'กำลังวิเคราะห์...',
    cta: 'เริ่มใน 3 วินาที',
  },
  vi: {
    subtitle: 'Lên kế hoạch mở rộng sang Hàn Quốc? Hãy bắt đầu với việc xem xét nội dung website.',
    uploadPrompt: 'Vui lòng nhập ảnh chụp màn hình',
    analyzing: 'Đang phân tích...',
    cta: 'Bắt đầu trong 3 giây',
  },
  id: {
    subtitle: 'Merencanakan ekspansi ke Korea? Mulai dengan tinjauan konten situs web Anda.',
    uploadPrompt: 'Silakan masukkan tangkapan layar',
    analyzing: 'Menganalisis...',
    cta: 'Mulai dalam 3 detik',
  },
  tr: {
    subtitle: 'Kore\'ye genişleme mi planlıyorsunuz? Web sitenizin içeriğinin incelenmesiyle başlayın.',
    uploadPrompt: 'Lütfen ekran görüntünüzü girin',
    analyzing: 'Analiz ediliyor...',
    cta: '3 saniyede başlayın',
  },
  pl: {
    subtitle: 'Planujesz ekspansję do Korei? Zacznij od przeglądu treści swojej strony.',
    uploadPrompt: 'Wprowadź zrzut ekranu',
    analyzing: 'Analizowanie...',
    cta: 'Zacznij w 3 sekundy',
  },
  nl: {
    subtitle: 'Van plan om uit te breiden naar Korea? Begin met een beoordeling van uw website-inhoud.',
    uploadPrompt: 'Voer uw screenshot in',
    analyzing: 'Analyseren...',
    cta: 'Start in 3 seconden',
  },
  sv: {
    subtitle: 'Planerar du expansion till Korea? Börja med en granskning av din webbinnehåll.',
    uploadPrompt: 'Ange din skärmbild',
    analyzing: 'Analyserar...',
    cta: 'Kom igång på 3 sekunder',
  },
  el: {
    subtitle: 'Σχεδιάζετε επέκταση στην Κορέα; Ξεκινήστε με μια αξιολόγηση του περιεχομένου του site σας.',
    uploadPrompt: 'Εισάγετε το στιγμιότυπο οθόνης',
    analyzing: 'Ανάλυση...',
    cta: 'Ξεκινήστε σε 3 δευτερόλεπτα',
  },
  cs: {
    subtitle: 'Plánujete expanzi do Koreje? Začněte revizí obsahu vašich webových stránek.',
    uploadPrompt: 'Zadejte snímek obrazovky',
    analyzing: 'Analyzuji...',
    cta: 'Začít za 3 sekundy',
  },
  ro: {
    subtitle: 'Plănuiți expansiunea în Coreea? Începeți cu o revizie a conținutului site-ului.',
    uploadPrompt: 'Introduceți captura de ecran',
    analyzing: 'Se analizează...',
    cta: 'Începeți în 3 secunde',
  },
  hu: {
    subtitle: 'Koreai terjeszkedést tervez? Kezdje a weboldal tartalmának felülvizsgálatával.',
    uploadPrompt: 'Adja meg a képernyőképet',
    analyzing: 'Elemzés...',
    cta: 'Kezdés 3 másodperc alatt',
  },
  da: {
    subtitle: 'Planlægger du udvidelse til Korea? Start med en gennemgang af dit webindhold.',
    uploadPrompt: 'Indtast dit skærmbillede',
    analyzing: 'Analyserer...',
    cta: 'Kom i gang på 3 sekunder',
  },
  fi: {
    subtitle: 'Suunnittelet laajentumista Koreaan? Aloita verkkosivustosi sisällön tarkastelulla.',
    uploadPrompt: 'Syötä kuvakaappaus',
    analyzing: 'Analysoidaan...',
    cta: 'Aloita 3 sekunnissa',
  },
  no: {
    subtitle: 'Planlegger du ekspansjon til Korea? Start med en gjennomgang av nettstedets innhold.',
    uploadPrompt: 'Skriv inn skjermbildet',
    analyzing: 'Analyserer...',
    cta: 'Kom i gang på 3 sekunder',
  },
  he: {
    subtitle: 'מתכננים הרחבה לקוריאה? התחילו בבדיקת תוכן האתר שלכם.',
    uploadPrompt: 'הזן את צילום המסך',
    analyzing: 'מנתח...',
    cta: 'התחל תוך 3 שניות',
  },
  fa: {
    subtitle: 'قصد گسترش به کره را دارید؟ با بررسی محتوای وب‌سایت شروع کنید.',
    uploadPrompt: 'لطفاً اسکرین‌شات را وارد کنید',
    analyzing: 'در حال تحلیل...',
    cta: 'ظرف 3 ثانیه شروع کنید',
  },
  uk: {
    subtitle: 'Плануєте вихід на ринок Кореї? Почніть з перегляду контенту вашого сайту.',
    uploadPrompt: 'Введіть знімок екрана',
    analyzing: 'Аналіз...',
    cta: 'Почати за 3 секунди',
  },
}

export function getHeroTranslation(code: string): HeroTranslations {
  return HERO_TRANSLATIONS[code] ?? defaultHero
}
