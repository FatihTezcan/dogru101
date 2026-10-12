/**
 * DOĞRU 101 - KURAL SİHİRBAZI & MASA KURAL KARTI
 * Apple/Notion Minimalist Mimari & State Yönetimi
 */

// ==========================================================================
// 1. KURAL TANIMLARI & KATEGORİLER
// ==========================================================================

const RULES_CONFIG = [
    // --- Kategori 1: Yerden Taş Alma & Açılış Kuralları ---
    {
        id: 'first_round_pickup',
        category: 'Yerden Taş Alma & Açılış',
        title: 'İlk Tur Yerden Taş Alma Kuralı',
        desc: 'Oyunun ilk turunda masaya atılan taşların yerden alınıp açılamayacağı.',
        options: [
            {
                value: 'forbidden',
                label: 'İlk tur kesinlikle yerden taş alınmaz',
                sublabel: 'En katı kural; ilk turda oyuncular yalnızca desteden taş çekebilir.',
                cardText: 'İlk tur boyunca yerden kesinlikle taş alınamaz; tüm oyuncular desteden taş çekmek zorundadır.'
            },
            {
                value: 'conditional',
                label: 'Yere biri okey düşerse veya 101 puan yazılırsa alınabilir',
                sublabel: 'Koşullu kural; yere okey atılırsa veya bir oyuncu 101 barajını geçerse ilk tur kilit açılır.',
                cardText: 'İlk turda yalnızca yere okey düşerse veya bir oyuncu 101 barajını açarsa yerden taş alınabilir; aksi halde alınamaz.'
            },
            {
                value: 'free',
                label: 'Hiçbir kısıtlama yok, ilk turda da yerden taş alınabilir',
                sublabel: 'Serbest kural; açma şartını sağlayan oyuncu ilk turda da yerden taş alabilir.',
                cardText: 'İlk turda herhangi bir kısıtlama yoktur; elini açabilen oyuncu ilk turda da yerden taş alabilir.'
            }
        ]
    },
    {
        id: 'pickup_34_rule',
        category: 'Yerden Taş Alma & Açılış',
        title: 'Yerden Taş Alarak Açma (34 Kuralı)',
        desc: 'Yerden taş alarak elini açmak isteyen oyuncunun per gereksinimi.',
        options: [
            {
                value: 'already_34',
                label: 'Yerden taş alabilmek için elimdeki serilerin halihazırda 34\'ü sağlaması şart',
                sublabel: 'Yerden taş çekmeden önce eldeki seriler en az 34 puanı karşılamalıdır.',
                cardText: 'Yerden taş alabilmek için oyuncunun elindeki serilerin taş alınmadan önce halihazırda en az 34 puanı sağlaması şarttır.'
            },
            {
                value: 'with_pickup_34',
                label: 'Yerden aldığım taş elimi/serilerimi 34\'e tamamlıyorsa taşı alıp direkt açabilirim',
                sublabel: 'Yerden gelen taş seriye eklendiğinde toplam 34 veya üzeri oluyorsa açılış geçerlidir.',
                cardText: 'Yerden alınan taş serileri 34 puana tamamlıyorsa, taş alınarak direkt el açılabilir.'
            }
        ]
    },

    // --- Kategori 2: Çifte Gidiş & Oyun İçi Hamleler ---
    {
        id: 'pairs_to_runs',
        category: 'Çifte Gidiş & Oyun İçi Hamleler',
        title: 'Çifte Gidenlerin Normal Açma Durumu',
        desc: 'Oyunda çift açmaya karar veren veya çift açan oyuncunun seriye dönebilme hakkı.',
        options: [
            {
                value: 'cannot_switch',
                label: 'Çifte giden seriye dönemez (Sadece çifte devam edebilir)',
                sublabel: 'Katı kural; çifte niyetlenen ya da çift açan oyuncu asla normal seri açamaz.',
                cardText: 'Çifte giden veya çift açan oyuncu kesinlikle normal seriye dönemez; oyunu sadece çift açarak tamamlamak zorundadır.'
            },
            {
                value: 'free_switch',
                label: 'İstediği an seriye dönüp normal açabilir',
                sublabel: 'Esnek kural; çift açmamışsa istediği tur elini normal seriye çevirip açabilir.',
                cardText: 'Çifte giden oyuncu henüz çift açmadıysa istediği tur seriye dönüp elini normal (seri) açabilir.'
            },
            {
                value: 'penalty_switch',
                label: '+101 ceza puanı alarak seriye dönebilir',
                sublabel: 'Bedelli dönüş; çiftten vazgeçip seriye dönmek isteyen oyuncuya +101 ceza puanı yazılır.',
                cardText: 'Çifte giden oyuncu ancak +101 ceza puanı almayı kabul ederek elini seriye çevirebilir.'
            }
        ]
    },
    {
        id: 'pairs_processing',
        category: 'Çifte Gidiş & Oyun İçi Hamleler',
        title: 'Çifte Gidenlerin İşleme Yapması (Taş İşleme)',
        desc: 'Çifte açan bir oyuncunun yerdeki serilere taş işleyip işleyemeyeceği.',
        options: [
            {
                value: 'cannot_process',
                label: 'Çifte giden oyuncu başkalarının açtığı taşlara işleme yapamaz',
                sublabel: 'Çift açan kişi sadece çift serileriyle bitmelidir, yerdeki serilere taş ekleyemez.',
                cardText: 'Çifte açan oyuncu, yerdeki serilere kesinlikle taş işleyemez; elindeki taşları sadece çift açarak bitirebilir.'
            },
            {
                value: 'can_process',
                label: 'Çifte giden oyuncu açılmış serilere serbestçe taş işleyebilir',
                sublabel: 'Çift açtıktan sonra yerdeki açılmış serilere uygun taşlarını işleyebilir.',
                cardText: 'Çifte açan oyuncu, çiftini açtıktan sonra masadaki diğer açık serilere serbestçe taş işleyebilir.'
            }
        ]
    },
    {
        id: 'draw_skip_penalty',
        category: 'Çifte Gidiş & Oyun İçi Hamleler',
        title: 'Taş Çekmeden Taş Atma Cezası',
        desc: 'Sırası geldiğinde ortadan taş çekmeyi unutup doğrudan yere taş atan oyuncunun durumu.',
        options: [
            {
                value: 'penalty_101',
                label: '+101 Ceza Puanı yazılır (Kural ihlali)',
                sublabel: 'Ciddi usul hatası; oyuncuya anında +101 ceza puanı eklenir.',
                cardText: 'Ortadan taş çekmeyi unutup doğrudan yere taş atan oyuncuya anında +101 ceza puanı yazılır; taş geri alınarak taş çektirilir.'
            },
            {
                value: 'free_rewind',
                label: 'Cezasız (Taş geri aldırılır, sıradan devam edilir)',
                sublabel: 'Hoşgörülü kural; unutkanlık durumunda ceza yazılmaz, taş geri aldırılır.',
                cardText: 'Taş çekmeden taş atılması durumunda ceza puanı uygulanmaz; atılan taş geri aldırılarak normal taş çektirilir.'
            }
        ]
    },

    // --- Kategori 3: Okey Kuralları ---
    {
        id: 'okey_finish_rule',
        category: 'Okey Kuralları',
        title: 'Okey ile Bitme Kuralı',
        desc: 'Eldeki son taş olarak okeyin yere atılıp atılamayacağı ve çarpan durumu.',
        options: [
            {
                value: 'allowed_double',
                label: 'Serbest (Okey son taş olarak atılabilir, x2 ceza)',
                sublabel: 'Standart kural; okeyle bitildiğinde kaybedenlerin cezası 2 katına çıkarılır.',
                cardText: 'Okey son bitiş taşı olarak yere atılabilir; bu durumda diğer tüm oyunculara cezaları 2 ile çarpılarak yazılır.'
            },
            {
                value: 'extra_heavy',
                label: 'Ekstra Ağır Ceza (Okey ile bitildiğinde ceza x4 yazılır)',
                sublabel: 'Büyük risk & ödül; okey atıldığında kaybedenlere x4 katlama cezası yazılır.',
                cardText: 'Okey son taş olarak atıldığında oyundaki tüm ceza puanları 4 ile çarpılarak yazılır.'
            },
            {
                value: 'forbidden',
                label: 'Yasak (Okey yere son taş olarak atılamaz)',
                sublabel: 'Okey yalnızca serilerde joker olarak kullanılabilir, yere atılarak bitilemez.',
                cardText: 'Okey taşı kesinlikle bitiş taşı olarak yere atılamaz; sadece serilerin içerisinde per olarak kullanılabilir.'
            }
        ]
    },
    {
        id: 'discarded_okey_rule',
        category: 'Okey Kuralları',
        title: 'Okeyin Yere Yanlışlıkla Atılması',
        desc: 'Okey taşının yanlışlıkla veya bilerek yere atılması durumunda taşın akıbeti.',
        options: [
            {
                value: 'waste_locked',
                label: 'Okey düşer / Çöpe gider (+101 Ceza Puanı)',
                sublabel: 'Yere okey atan oyuncuya +101 ceza puanı yazılır. Yere atılan okey kilitlenir; ne geri alınır ne de kimse yerden çekebilir.',
                cardText: 'Yere yanlışlıkla okey atan oyuncuya +101 ceza puanı yazılır; atılan okey taşı "çöpe gitmiş" sayılır, yerden hiçbir oyuncu tarafından alınamaz ve oyun okeysiz devam eder.'
            },
            {
                value: 'rewind_hand',
                label: 'Hata sayılır, geri alınır (Cezasız, ele döner)',
                sublabel: 'Dalgınlık koruması; ceza uygulanmaz, oyuncu taşı geri alır ve başka bir taş atar.',
                cardText: 'Yere yanlışlıkla atılan okey taşı cezasız olarak geri aldırılır; oyuncu elindeki başka bir taşı atarak turuna devam eder.'
            },
            {
                value: 'pickup_allowed',
                label: 'Yerden sıradaki oyuncu alabilir (+101 Ceza Puanı)',
                sublabel: 'Yere okey atan oyuncuya +101 ceza puanı yazılır. Açma şartını sağlayan sıradaki oyuncu yerdeki okeyi çekebilir.',
                cardText: 'Yere yanlışlıkla okey atan oyuncuya +101 ceza puanı yazılır; atılan okey taşı kilitlenmez, kuralına uygun şekilde açabilen veya açmış olan oyuncu yerden serbestçe alabilir.'
            }
        ]
    },

    // --- Kategori 4: Cezalar & Katlama Kuralları ---
    {
        id: 'partner_multiplier',
        category: 'Cezalar & Katlama Kuralları',
        title: 'Eşli Oyunlarda Katlama Kuralı',
        desc: 'Eşli oynandığında bir oyuncunun aldığı katlama veya cezanın eşine yansıması.',
        options: [
            {
                value: 'shared',
                label: 'Eşli oyunda ceza katlaması eşe de yansır (Eş katlama olur)',
                sublabel: 'Takım sorumluluğu; bir eş katlama yediğinde ceza katlaması eşine de uygulanır.',
                cardText: 'Eşli oyunda bir oyuncunun aldığı ceza katlaması doğrudan eşine de yansır (Eş katlama geçerlidir).'
            },
            {
                value: 'individual',
                label: 'Katlama sadece bireyseldir, eşe katlama olmaz',
                sublabel: 'Bireysel ceza; ceza katlaması yalnızca hatayı yapan veya katlanan oyuncuya yazılır.',
                cardText: 'Eşli oyunda ceza katlaması tamamen bireyseldir; bir eşin aldığı katlama cezası diğer eşe yansıtılamaz.'
            }
        ]
    },
    {
        id: 'playable_discard_penalty',
        category: 'Cezalar & Katlama Kuralları',
        title: 'İşlek Taş Atma Cezası',
        desc: 'Yere açılmış serilere uyabilecek veya başkası tarafından işlenebilecek taş atmanın cezası.',
        options: [
            {
                value: 'penalty_101',
                label: '+101 Ceza Puanı',
                sublabel: 'Standart kural; işlek taş atan oyuncuya +101 ceza puanı yazılır.',
                cardText: 'Yere açılmış serilere işlenebilecek (işlek) taş atan oyuncuya +101 ceza puanı yazılır.'
            },
            {
                value: 'penalty_200',
                label: '+200 Ceza Puanı',
                sublabel: 'Ağır ceza; masada dikkat seviyesini en üst düzeye çıkaran ceza.',
                cardText: 'İşlek taş atan oyuncuya ağır yaptırım olarak +200 ceza puanı yazılır.'
            },
            {
                value: 'none',
                label: 'Cezasız (Ceza puanı yazılmaz)',
                sublabel: 'Yumuşak oyun; işlek atılsa bile ceza puanı uygulanmaz.',
                cardText: 'İşlek taş atılması durumunda ceza puanı uygulanmaz, oyun normal akışında devam eder.'
            }
        ]
    },
    {
        id: 'unopened_hand_penalties',
        category: 'Cezalar & Katlama Kuralları',
        title: 'Hiç Açmadan Bitme Cezaları (Elden & Katlama)',
        desc: 'Bir oyuncu bittiğinde elini hiç açamamış oyunculara yazılacak ceza miktarı.',
        options: [
            {
                value: 'standard',
                label: 'Standart (Hiç açmayanlara 202 ceza, elden bitilirse x2)',
                sublabel: 'Biri bittiğinde açmayanlara 202, elden bitişte ise 404 ceza yazılır.',
                cardText: 'Oyun bittiğinde elini hiç açmamış olan oyunculara 202 ceza puanı; elden bitiş durumunda ise 2 katı (404 ceza) yazılır.'
            },
            {
                value: 'heavy',
                label: 'Ağır Ceza (Hiç açmayanlara 404 ceza, elden bitilirse x2/x4)',
                sublabel: 'Sert masa; açmayanlara doğrudan 404 ceza uygulanır.',
                cardText: 'Hiç açmayan oyunculara doğrudan 404 ceza puanı; elden veya okeyle bitişte katlamalı (808 ceza) uygulanır.'
            },
            {
                value: 'flat',
                label: 'Düz Ceza (Hiç açmayanlara 101 ceza, katlama uygulanmaz)',
                sublabel: 'Hafif kural; açmayanlara sabit 101 puan yazılır.',
                cardText: 'Hiç açmayan oyunculara sabit 101 ceza puanı yazılır; katlama çarpanı uygulanmaz.'
            }
        ]
    },
    {
        id: 'faulty_open_penalty',
        category: 'Cezalar & Katlama Kuralları',
        title: 'Yanlış Taş Açma / Hatalı Seri Cezası',
        desc: 'Toplamı 101 etmeyen veya kurala aykırı taş açmaya teşebbüs eden oyuncunun durumu.',
        options: [
            {
                value: 'penalty_101',
                label: '+101 Ceza Puanı yazılır ve taşlar ele geri toplanır',
                sublabel: 'Standart kural; hatalı açılışta ceza yazılır ve taşlar toplatılır.',
                cardText: 'Hatalı per açan veya 101 barajını tutturamadan taş açmaya teşebbüs eden oyuncuya +101 ceza yazılır ve taşları toplatılır.'
            },
            {
                value: 'penalty_202',
                label: '+202 Ceza Puanı yazılır (Ağır ceza)',
                sublabel: 'Ciddi disiplin cezası; oyuncuya +202 puan yazılır.',
                cardText: 'Hatalı taş açan veya barajı tutturamayan oyuncuya ağır yaptırım olarak +202 ceza puanı yazılır.'
            },
            {
                value: 'free_warning',
                label: 'Cezasız (Sadece taşlar geri toplanır ve uyarılır)',
                sublabel: 'Hoşgörülü yaklaşım; puan cezası uygulanmaz.',
                cardText: 'Hatalı taş açılması halinde ceza puanı uygulanmaz; taşlar oyuncunun eline geri toplatılır.'
            }
        ]
    },
    {
        id: 'discard_pickup_open_penalty',
        category: 'Cezalar & Katlama Kuralları',
        title: 'Yandan Alınan Taşla Açma Cezası',
        desc: 'Bir oyuncu bir önceki oyuncunun attığı taşı alarak elini açarsa, taşı atan oyuncuya uygulanacak yaptırım.',
        options: [
            {
                value: 'dynamic_multiplier',
                label: 'Dinamik Katlı Ceza (Aktif Olsun)',
                sublabel: 'Taşı atana taş değerinin; seri açılışta 10 katı, çift açılışta 20 katı ceza yazılır (Örn: 7 atıldıysa seri açana 70, çift açana 140 ceza).',
                cardText: 'Yandan alınan taşla el açıldığında taşı atan oyuncuya; atılan taş değerinin seri açılışta 10 katı, çift açılışta ise 20 katı ceza puanı yazılır.'
            },
            {
                value: 'fixed_penalty',
                label: 'Standart Sabit Ceza (+101)',
                sublabel: 'Taşın değerine bakılmaksızın taşı atan oyuncuya önceden belirlenen sabit ekstra ceza puanı (+101) yazılır.',
                cardText: 'Yandan alınan taşla el açıldığında, taşın sayısal değerine bakılmaksızın taşı atan oyuncuya sabit +101 ekstra ceza puanı yazılır.'
            },
            {
                value: 'pairs_only_dynamic',
                label: 'Sadece Çift Açılışlarda Ceza (20 Katı)',
                sublabel: 'Seri açılışta ceza uygulanmaz; yalnızca çift açılırsa taşı atana taş değerinin 20 katı ceza yazılır.',
                cardText: 'Yandan alınan taşla seri açıldığında ceza uygulanmaz; ancak çift açılırsa taşı atan oyuncuya atılan taş değerinin 20 katı ceza puanı yazılır.'
            },
            {
                value: 'none_classic',
                label: 'Şahsi Ceza Yok (Klasik Kural)',
                sublabel: 'Taşı atan oyuncuya özel şahsi ceza kesilmez; masadaki diğer oyuncular standart kurallarla devam eder.',
                cardText: 'Yandan alınan taşla el açıldığında taşı atan oyuncuya özel şahsi ceza uygulanmaz; standart oyun ve puanlama kuralları geçerlidir.'
            }
        ]
    }
];

// ==========================================================================
// 2. HAZIR KURAL PAKETLERİ (PRESETS)
// ==========================================================================

const PRESETS = {
    kahvehane: {
        name: 'Geleneksel Kahvehane Masası',
        tagline: 'Kıraathane klasiği; sert, net ve tartışmaya kapalı kurallar.',
        badge: 'En Popüler',
        rules: {
            first_round_pickup: 'forbidden',
            pickup_34_rule: 'already_34',
            partner_multiplier: 'shared',
            playable_discard_penalty: 'penalty_101',
            pairs_to_runs: 'cannot_switch',
            pairs_processing: 'cannot_process',
            okey_finish_rule: 'allowed_double',
            draw_skip_penalty: 'penalty_101',
            discarded_okey_rule: 'waste_locked',
            unopened_hand_penalties: 'standard',
            faulty_open_penalty: 'penalty_101',
            discard_pickup_open_penalty: 'dynamic_multiplier'
        }
    },
    turnuva: {
        name: 'Resmi Turnuva',
        tagline: 'Federasyon ve turnuva standartlarında, objektif ve katı kurallar.',
        badge: 'Profesyonel',
        rules: {
            first_round_pickup: 'forbidden',
            pickup_34_rule: 'already_34',
            partner_multiplier: 'individual',
            playable_discard_penalty: 'penalty_101',
            pairs_to_runs: 'cannot_switch',
            pairs_processing: 'cannot_process',
            okey_finish_rule: 'allowed_double',
            draw_skip_penalty: 'penalty_101',
            discarded_okey_rule: 'waste_locked',
            unopened_hand_penalties: 'standard',
            faulty_open_penalty: 'penalty_101',
            discard_pickup_open_penalty: 'none_classic'
        }
    },
    dostluk: {
        name: 'Dost Masası (Yumuşak Kurallar)',
        tagline: 'Dargınlıkları önleyen, unutkanlıklara hoşgörülü ev & arkadaş oyunu.',
        badge: 'Eğlenceli',
        rules: {
            first_round_pickup: 'conditional',
            pickup_34_rule: 'with_pickup_34',
            partner_multiplier: 'individual',
            playable_discard_penalty: 'none',
            pairs_to_runs: 'free_switch',
            pairs_processing: 'can_process',
            okey_finish_rule: 'allowed_double',
            draw_skip_penalty: 'free_rewind',
            discarded_okey_rule: 'rewind_hand',
            unopened_hand_penalties: 'flat',
            faulty_open_penalty: 'free_warning',
            discard_pickup_open_penalty: 'none_classic'
        }
    },
    kurt: {
        name: 'Acımasız / Kurt Masası',
        tagline: 'Yüksek cezalar, maksimum katlamalar; hataya asla yer yok!',
        badge: 'Yüksek Risk',
        rules: {
            first_round_pickup: 'forbidden',
            pickup_34_rule: 'already_34',
            partner_multiplier: 'shared',
            playable_discard_penalty: 'penalty_200',
            pairs_to_runs: 'cannot_switch',
            pairs_processing: 'cannot_process',
            okey_finish_rule: 'extra_heavy',
            draw_skip_penalty: 'penalty_101',
            discarded_okey_rule: 'waste_locked',
            unopened_hand_penalties: 'heavy',
            faulty_open_penalty: 'penalty_202',
            discard_pickup_open_penalty: 'dynamic_multiplier'
        }
    }
};

// ==========================================================================
// 3. UYGULAMA DURUMU (APP STATE)
// ==========================================================================

const state = {
    currentTab: 'wizard', // 'wizard' veya 'presets'
    meta: {
        tableName: 'Masa #1 - Dostlar Meclisi',
        date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
        players: 'Ahmet, Mehmet, Can, Burak',
        appliedPresetName: 'Kahvehane (Özel Uyarlama)'
    },
    selectedRules: { ...PRESETS.kahvehane.rules }
};

// ==========================================================================
// 4. BAŞLATMA VE RENDER METOTLARI
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initTabs();
    initMetaInputs();
    renderWizard();
    renderPresets();
    updateCardPreview();
    initActionButtons();
});

// Karanlık / Aydınlık Mod
function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        try {
            localStorage.setItem('dogru101-theme', isDark ? 'dark' : 'light');
        } catch (e) { /* localStorage kapalı olabilir */ }
    });
}

// Sekme Geçişleri
function initTabs() {
    const tabWizardBtn = document.getElementById('tab-wizard-btn');
    const tabPresetsBtn = document.getElementById('tab-presets-btn');
    const wizardContent = document.getElementById('wizard-content-section');
    const presetsContent = document.getElementById('presets-content-section');

    tabWizardBtn.addEventListener('click', () => {
        state.currentTab = 'wizard';
        tabWizardBtn.classList.add('active');
        tabPresetsBtn.classList.remove('active');
        wizardContent.classList.remove('hidden');
        presetsContent.classList.add('hidden');
    });

    tabPresetsBtn.addEventListener('click', () => {
        state.currentTab = 'presets';
        tabPresetsBtn.classList.add('active');
        tabWizardBtn.classList.remove('active');
        presetsContent.classList.remove('hidden');
        wizardContent.classList.add('hidden');
    });
}

// Masa Künyesi Dinleyicileri
function initMetaInputs() {
    const tableNameInput = document.getElementById('input-table-name');
    const dateInput = document.getElementById('input-date');
    const playersInput = document.getElementById('input-players');

    if (tableNameInput) {
        tableNameInput.value = state.meta.tableName;
        tableNameInput.addEventListener('input', (e) => {
            state.meta.tableName = e.target.value || 'İsimsiz Masa';
            updateCardPreview();
        });
    }

    if (dateInput) {
        dateInput.value = state.meta.date;
        dateInput.addEventListener('input', (e) => {
            state.meta.date = e.target.value || '';
            updateCardPreview();
        });
    }

    const formatInput = document.getElementById('input-format');
    if (formatInput) {
        formatInput.value = state.meta.appliedPresetName;
        formatInput.addEventListener('input', (e) => {
            state.meta.appliedPresetName = e.target.value || 'Özel Uyarlama';
            updateCardPreview();
        });
    }

    if (playersInput) {
        playersInput.value = state.meta.players;
        playersInput.addEventListener('input', (e) => {
            state.meta.players = e.target.value || 'Tüm Oyuncular';
            updateCardPreview();
        });
    }
}

// Özel Kural Sihirbazı Render
function renderWizard() {
    const container = document.getElementById('wizard-questions-list');
    if (!container) return;

    // Kategorilere göre grupla
    const categories = {};
    RULES_CONFIG.forEach(rule => {
        if (!categories[rule.category]) {
            categories[rule.category] = [];
        }
        categories[rule.category].push(rule);
    });

    let html = '';
    let globalIndex = 1;

    for (const [catName, rules] of Object.entries(categories)) {
        html += `
        <div class="mb-10">
            <div class="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
                <span class="w-2 h-2 rounded-full bg-blue-600"></span>
                <h3 class="text-sm font-semibold tracking-wider uppercase text-gray-500">${catName}</h3>
            </div>
            <div class="space-y-6">
        `;

        rules.forEach(rule => {
            const currentSelected = state.selectedRules[rule.id];
            html += `
                <div class="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm transition-all hover:border-gray-300">
                    <div class="flex items-start justify-between gap-4 mb-3">
                        <div>
                            <span class="inline-block text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-600 mb-1.5">Madde ${globalIndex}</span>
                            <h4 class="text-base font-semibold text-gray-900 leading-snug">${rule.title}</h4>
                            <p class="text-xs text-gray-500 mt-0.5">${rule.desc}</p>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 gap-2.5 mt-3">
                        ${rule.options.map((opt) => {
                            const isSelected = currentSelected === opt.value;
                            return `
                                <div onclick="selectRuleOption('${rule.id}', '${opt.value}')"
                                     class="rule-option-card cursor-pointer p-3.5 rounded-xl border flex items-start gap-3 select-none ${isSelected ? 'selected' : 'border-gray-200 bg-white'}">
                                    <div class="radio-circle mt-0.5 w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center shrink-0">
                                        <div class="radio-dot w-2 h-2 rounded-full bg-white"></div>
                                    </div>
                                    <div class="flex-1">
                                        <div class="text-xs font-medium ${isSelected ? 'text-blue-900 font-semibold' : 'text-gray-900'}">${opt.label}</div>
                                        <div class="text-[11px] text-gray-500 mt-0.5 leading-relaxed">${opt.sublabel}</div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
            globalIndex++;
        });

        html += `
            </div>
        </div>
        `;
    }

    container.innerHTML = html;
}

// Kural Seçimi Yapıldığında
window.selectRuleOption = function(ruleId, optionValue) {
    state.selectedRules[ruleId] = optionValue;
    state.meta.appliedPresetName = 'Özel Konfigürasyon';
    renderWizard();
    updateCardPreview();
};

// Hazır Paketleri Render
function renderPresets() {
    const container = document.getElementById('presets-list');
    if (!container) return;

    let html = '';
    for (const [key, preset] of Object.entries(PRESETS)) {
        html += `
        <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
                <div class="flex items-center justify-between mb-3">
                    <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        ${preset.badge}
                    </span>
                </div>
                <h3 class="text-lg font-bold text-gray-900 mb-1">${preset.name}</h3>
                <p class="text-xs text-gray-500 mb-5 leading-relaxed">${preset.tagline}</p>

                <div class="space-y-2 mb-6 bg-gray-50 p-3.5 rounded-xl text-xs text-gray-600">
                    <div class="flex items-center gap-2">
                        <span class="text-blue-600 font-bold">•</span>
                        <span>İlk Tur Yerden Alma: <strong>${getPresetShortLabel('first_round_pickup', preset.rules.first_round_pickup)}</strong></span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-blue-600 font-bold">•</span>
                        <span>34 Kuralı: <strong>${getPresetShortLabel('pickup_34_rule', preset.rules.pickup_34_rule)}</strong></span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-blue-600 font-bold">•</span>
                        <span>İşlek Cezası: <strong>${getPresetShortLabel('playable_discard_penalty', preset.rules.playable_discard_penalty)}</strong></span>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="text-blue-600 font-bold">•</span>
                        <span>Eşli Katlama: <strong>${getPresetShortLabel('partner_multiplier', preset.rules.partner_multiplier)}</strong></span>
                    </div>
                </div>
            </div>

            <button onclick="applyPreset('${key}')" 
                    class="w-full py-2.5 px-4 bg-gray-900 hover:bg-black text-white text-xs font-semibold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer">
                <span>Bu Paketi Masaya Uygula</span>
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
        </div>
        `;
    }

    container.innerHTML = html;
}

function getPresetShortLabel(ruleId, val) {
    const rule = RULES_CONFIG.find(r => r.id === ruleId);
    if (!rule) return val;
    const opt = rule.options.find(o => o.value === val);
    return opt ? opt.label : val;
}

// Hazır Paketi Uygula
window.applyPreset = function(presetKey) {
    const preset = PRESETS[presetKey];
    if (!preset) return;

    state.selectedRules = { ...preset.rules };
    state.meta.appliedPresetName = preset.name;

    const formatInput = document.getElementById('input-format');
    if (formatInput) {
        formatInput.value = preset.name;
    }

    // Sihirbaza geç ve render et
    state.currentTab = 'wizard';
    document.getElementById('tab-wizard-btn').classList.add('active');
    document.getElementById('tab-presets-btn').classList.remove('active');
    document.getElementById('wizard-content-section').classList.remove('hidden');
    document.getElementById('presets-content-section').classList.add('hidden');

    renderWizard();
    updateCardPreview();
    showToast(`"${preset.name}" kuralları başarıyla uygulandı!`);
};

// ==========================================================================
// 5. MASA KURAL KARTI CANLI ÖNİZLEME
// ==========================================================================

function updateCardPreview() {
    const cardContainer = document.getElementById('rule-card-export');
    if (!cardContainer) return;

    const rulesItemsRowsHtml = RULES_CONFIG.map((rule, idx) => {
        const selectedVal = state.selectedRules[rule.id];
        const selectedOpt = rule.options.find(o => o.value === selectedVal) || rule.options[0];

        return `
            <tr style="border-bottom: 1px solid #F3F4F6;">
                <td style="width: 36px; min-width: 36px; max-width: 36px; vertical-align: top; padding: 4.5px 6px 4.5px 0; text-align: left;">
                    <div style="width: 30px; height: 18px; line-height: 18px; text-align: center; font-size: 10px; font-weight: 700; color: #2563EB; background-color: #EFF6FF; border-radius: 4px; box-sizing: border-box; display: block; margin: 0; padding: 0;">
                        §${idx + 1}
                    </div>
                </td>
                <td style="vertical-align: top; padding: 4.5px 0 4.5px 0; text-align: left;">
                    <div style="font-size: 11px; font-weight: 600; color: #111827; line-height: 1.35; margin: 0; padding: 0;">${rule.title}</div>
                    <div style="font-size: 10px; font-weight: 400; color: #374151; line-height: 1.4; margin-top: 1.5px; padding: 0; word-break: break-word;">
                        ${selectedOpt.cardText}
                    </div>
                </td>
            </tr>
        `;
    }).join('');

    cardContainer.innerHTML = `
        <!-- Belge Başlığı & Rozet (Sabit Tablo) -->
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 4px; table-layout: fixed;">
            <tr>
                <td style="width: 26px; vertical-align: middle; padding: 0;">
                    <div style="width: 24px; height: 24px; line-height: 24px; background-color: #000000; color: #ffffff; border-radius: 5px; text-align: center; font-weight: 700; font-size: 11px; margin: 0; padding: 0; box-sizing: border-box;">101</div>
                </td>
                <td style="vertical-align: middle; padding-left: 6px; text-align: left;">
                    <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #9CA3AF; display: inline-block;">Resmi Masa Belgesi</span>
                </td>
                <td style="vertical-align: middle; text-align: right; width: 140px;">
                    <span class="print-rule-badge" style="display: inline-block; font-size: 11px; font-weight: 500; color: #6B7280; background-color: #F3F4F6; padding: 2px 10px; border-radius: 9999px;">
                        ${escapeHtml(state.meta.appliedPresetName)}
                    </span>
                </td>
            </tr>
        </table>
        
        <div style="font-size: 15px; font-weight: 700; color: #111827; margin-top: 4px; margin-bottom: 6px; text-align: left;">
            ${escapeHtml(state.meta.tableName)} - Masa Anayasası
        </div>

        <!-- Masa Künyesi (Sabit Tablo) -->
        <table style="width: 100%; border-collapse: collapse; border-top: 1px solid #F3F4F6; border-bottom: 1px solid #E5E7EB; margin-bottom: 6px; table-layout: fixed;">
            <tr>
                <td style="width: 50%; padding: 5px 0; font-size: 11px; color: #4B5563; vertical-align: middle; text-align: left;">
                    <span style="color: #9CA3AF;">Tarih:</span>
                    <strong style="color: #1F2937; margin-left: 4px; font-weight: 600;">${escapeHtml(state.meta.date)}</strong>
                </td>
                <td style="width: 50%; padding: 5px 0; font-size: 11px; color: #4B5563; vertical-align: middle; text-align: left;">
                    <span style="color: #9CA3AF;">Masa / Oyuncular:</span>
                    <strong style="color: #1F2937; margin-left: 4px; font-weight: 600;">${escapeHtml(state.meta.players)}</strong>
                </td>
            </tr>
        </table>

        <!-- Kurallar Listesi (Tek ve Kesintisiz Sabit Tablo) -->
        <table class="rules-main-table" style="width: 100%; border-collapse: collapse; table-layout: fixed; margin: 0; padding: 0; box-sizing: border-box;">
            ${rulesItemsRowsHtml}
        </table>

        <!-- İtirazsız Kabul & İmzalar Bölümü (Standart Tablo) -->
        <div style="width: 100%; margin-top: 10px; padding-top: 8px; border-top: 2px dashed #D1D5DB; box-sizing: border-box;">
            <div style="background-color: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 8px 10px; text-align: center; box-sizing: border-box;">
                <div style="font-size: 9.5px; color: #4B5563; font-weight: 500; line-height: 1.4; margin-bottom: 8px;">
                    ⚖️ <strong>Tarafların Mutabakatı:</strong> Bu masada oturan 4 oyuncu, oyun başlamadan önce yukarıda listelenen tüm maddeleri eksiksiz okumuş ve itirazsız kabul etmiştir. Oyun esnasında kural tartışması yapılamaz; bu belge tek ve nihai karar merciidir.
                </div>
                <table style="width: 100%; border-collapse: collapse; table-layout: fixed; margin-top: 4px;">
                    <tr>
                        <td style="width: 25%; text-align: center; padding: 0 4px; vertical-align: bottom;">
                            <div style="border-bottom: 1px solid #9CA3AF; height: 16px;"></div>
                            <div style="font-size: 8.5px; color: #6B7280; margin-top: 4px;">1. Oyuncu İmzası</div>
                        </td>
                        <td style="width: 25%; text-align: center; padding: 0 4px; vertical-align: bottom;">
                            <div style="border-bottom: 1px solid #9CA3AF; height: 16px;"></div>
                            <div style="font-size: 8.5px; color: #6B7280; margin-top: 4px;">2. Oyuncu İmzası</div>
                        </td>
                        <td style="width: 25%; text-align: center; padding: 0 4px; vertical-align: bottom;">
                            <div style="border-bottom: 1px solid #9CA3AF; height: 16px;"></div>
                            <div style="font-size: 8.5px; color: #6B7280; margin-top: 4px;">3. Oyuncu İmzası</div>
                        </td>
                        <td style="width: 25%; text-align: center; padding: 0 4px; vertical-align: bottom;">
                            <div style="border-bottom: 1px solid #9CA3AF; height: 16px;"></div>
                            <div style="font-size: 8.5px; color: #6B7280; margin-top: 4px;">4. Oyuncu İmzası</div>
                        </td>
                    </tr>
                </table>
            </div>
        </div>
    `;
}

// ==========================================================================
// 6. PDF İNDİRME VE YAZDIRMA AKSİYONLARI
// ==========================================================================

function initActionButtons() {
    const btnDownloadPdf = document.getElementById('btn-download-pdf');
    const btnPrint = document.getElementById('btn-print');

    if (btnDownloadPdf) {
        btnDownloadPdf.addEventListener('click', handleDownloadPdf);
    }

    if (btnPrint) {
        btnPrint.addEventListener('click', handlePrint);
    }
}

// A4 ölçüleri (mm) ve 96 DPI'da yazdırılabilir alanın piksel karşılığı
const A4 = { w: 210, h: 297, margin: 8 };
const MM_TO_PX = 96 / 25.4;
const PRINTABLE_W_PX = Math.floor((A4.w - A4.margin * 2) * MM_TO_PX); // ~733px
async function handleDownloadPdf() {
    const card = document.getElementById('rule-card-export');
    if (!card) return;

    if (typeof html2pdf === 'undefined') {
        showToast('PDF motoru yüklenemedi, yazdırma penceresi açılıyor...');
        handlePrint();
        return;
    }

    const btn = document.getElementById('btn-download-pdf');
    const originalText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `
            <svg class="animate-spin w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
            PDF Oluşturuluyor...
        `;
    }

    showToast('PDF oluşturuluyor, lütfen bekleyin...');

    // Geçici olarak kompakt yazdırma stilini uygula
    card.classList.add('compact-export', 'force-light');

    const fileName = `${(state.meta.tableName || 'Dogru-101-Masa-Anayasasi').replace(/[^a-zA-Z0-9_-]/g, '_')}.pdf`;

    const opt = {
        margin: [10, 10, 10, 10], // 10mm margins
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            logging: false,
            letterRendering: true,
            backgroundColor: '#FFFFFF',
            scrollX: 0,
            scrollY: 0
        },
        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait'
        },
        pagebreak: { mode: 'avoid-all' }
    };

    try {
        await html2pdf().set(opt).from(card).save();
        showToast('PDF başarıyla indirildi!');
    } catch (err) {
        console.error('PDF indirme hatası:', err);
        showToast('Doğrudan indirme başarısız oldu, yazdırma ekranı açılıyor...');
        setTimeout(() => {
            window.print();
        }, 300);
    } finally {
        card.classList.remove('compact-export', 'force-light');
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = originalText;
        }
    }
}

// Yazdırma için kartı tek A4 sayfaya sığdır
function fitCardForPrint() {
    const card = document.getElementById('rule-card-export');
    if (!card) return;
    card.classList.add('compact-export', 'force-light');
    card.style.setProperty('width', '100%', 'important');
    card.style.setProperty('box-sizing', 'border-box', 'important');
}

function resetCardAfterPrint() {
    const card = document.getElementById('rule-card-export');
    if (!card) return;
    card.classList.remove('compact-export', 'force-light');
    card.style.removeProperty('width');
    card.style.removeProperty('box-sizing');
}

window.addEventListener('beforeprint', fitCardForPrint);
window.addEventListener('afterprint', resetCardAfterPrint);

function handlePrint() {
    fitCardForPrint();
    setTimeout(() => {
        window.print();
    }, 50);
}


// Yardımcı Güvenli String Kaçış
function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// Toast Bildirimi
function showToast(message) {
    let toast = document.getElementById('app-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'app-toast';
        toast.className = 'fixed bottom-5 right-5 z-50 bg-gray-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium transition-all transform duration-300 opacity-0 translate-y-2 pointer-events-none flex items-center gap-2';
        document.body.appendChild(toast);
    }

    toast.innerHTML = `
        <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
        <span>${escapeHtml(message)}</span>
    `;

    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');

    setTimeout(() => {
        toast.classList.remove('opacity-100', 'translate-y-0');
        toast.classList.add('opacity-0', 'translate-y-2');
    }, 2800);
}
