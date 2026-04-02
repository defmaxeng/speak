export const germanConfig = {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    vocab: [
        // Level 1 — greetings & basics
        { word: 'Hallo', translation: 'Hello', pronunciation: '/ˈhaloː/', level: 1, category: 'greetings' },
        { word: 'Guten Morgen', translation: 'Good morning', pronunciation: '/ˌɡuːtən ˈmɔɐ̯ɡən/', level: 1, category: 'greetings' },
        { word: 'Guten Tag', translation: 'Good day', pronunciation: '/ˌɡuːtən ˈtaːk/', level: 1, category: 'greetings' },
        { word: 'Guten Abend', translation: 'Good evening', pronunciation: '/ˌɡuːtən ˈaːbənt/', level: 1, category: 'greetings' },
        { word: 'Auf Wiedersehen', translation: 'Goodbye', pronunciation: '/aʊf ˈviːdɐzeːən/', level: 1, category: 'greetings' },
        { word: 'Tschüss', translation: 'Bye', pronunciation: '/tʃʏs/', level: 1, category: 'greetings' },
        { word: 'Bitte', translation: 'Please', pronunciation: '/ˈbɪtə/', level: 1, category: 'basics' },
        { word: 'Danke', translation: 'Thank you', pronunciation: '/ˈdaŋkə/', level: 1, category: 'basics' },
        { word: 'Ja', translation: 'Yes', pronunciation: '/jaː/', level: 1, category: 'basics' },
        { word: 'Nein', translation: 'No', pronunciation: '/naɪn/', level: 1, category: 'basics' },
        { word: 'Ich', translation: 'I', pronunciation: '/ɪç/', level: 1, category: 'basics' },
        { word: 'Wie heißt du?', translation: 'What is your name?', pronunciation: '/viː haɪst duː/', level: 1, category: 'basics' },
        { word: 'Ich heiße...', translation: 'My name is...', pronunciation: '/ɪç ˈhaɪsə/', level: 1, category: 'basics' },
        // Level 2 — numbers & simple phrases
        { word: 'eins', translation: 'one', pronunciation: '/aɪns/', level: 2, category: 'numbers' },
        { word: 'zwei', translation: 'two', pronunciation: '/tsvaɪ/', level: 2, category: 'numbers' },
        { word: 'drei', translation: 'three', pronunciation: '/draɪ/', level: 2, category: 'numbers' },
        { word: 'vier', translation: 'four', pronunciation: '/fiːɐ̯/', level: 2, category: 'numbers' },
        { word: 'fünf', translation: 'five', pronunciation: '/fʏnf/', level: 2, category: 'numbers' },
        { word: 'zehn', translation: 'ten', pronunciation: '/tseːn/', level: 2, category: 'numbers' },
        { word: 'Was', translation: 'What', pronunciation: '/vas/', level: 2, category: 'basics' },
        { word: 'Wie viel', translation: 'How much', pronunciation: '/viː fiːl/', level: 2, category: 'basics' },
        { word: 'kaufen', translation: 'to buy', pronunciation: '/ˈkaʊfən/', level: 2, category: 'commerce' },
        { word: 'Geld', translation: 'Money', pronunciation: '/ɡɛlt/', level: 2, category: 'commerce' },
        { word: 'Euro', translation: 'Euro', pronunciation: '/ˈɔʏroː/', level: 2, category: 'commerce' },
        // Level 3 — market & transactions
        { word: 'Markt', translation: 'Market', pronunciation: '/maɐ̯kt/', level: 3, category: 'places' },
        { word: 'Straße', translation: 'Street', pronunciation: '/ˈʃtʁaːsə/', level: 3, category: 'places' },
        { word: 'Brot', translation: 'Bread', pronunciation: '/bʁoːt/', level: 3, category: 'food' },
        { word: 'Kaffee', translation: 'Coffee', pronunciation: '/ˈkafe/', level: 3, category: 'food' },
        { word: 'Buch', translation: 'Book', pronunciation: '/buːx/', level: 3, category: 'items' },
        { word: 'kosten', translation: 'to cost', pronunciation: '/ˈkɔstən/', level: 3, category: 'commerce' },
        { word: 'Preis', translation: 'Price', pronunciation: '/pʁaɪs/', level: 3, category: 'commerce' },
        { word: 'haben', translation: 'to have', pronunciation: '/ˈhaːbən/', level: 3, category: 'basics' },
        { word: 'möchte', translation: 'would like', pronunciation: '/ˈmœçtə/', level: 3, category: 'basics' },
        { word: 'gut', translation: 'good', pronunciation: '/ɡuːt/', level: 3, category: 'adjectives' },
        { word: 'teuer', translation: 'expensive', pronunciation: '/ˈtɔʏɐ/', level: 3, category: 'adjectives' },
        { word: 'billig', translation: 'cheap', pronunciation: '/ˈbɪlɪç/', level: 3, category: 'adjectives' },
        // Level 4 — business vocab
        { word: 'Geschäft', translation: 'Business/Shop', pronunciation: '/ɡəˈʃɛft/', level: 4, category: 'business' },
        { word: 'Arbeit', translation: 'Work', pronunciation: '/ˈaʁbaɪt/', level: 4, category: 'business' },
        { word: 'verdienen', translation: 'to earn', pronunciation: '/fɛɐ̯ˈdiːnən/', level: 4, category: 'business' },
        { word: 'Gewinn', translation: 'Profit', pronunciation: '/ɡəˈvɪn/', level: 4, category: 'business' },
        { word: 'Büro', translation: 'Office', pronunciation: '/byˈʁoː/', level: 4, category: 'places' },
        { word: 'Bank', translation: 'Bank', pronunciation: '/baŋk/', level: 4, category: 'places' },
        { word: 'Restaurant', translation: 'Restaurant', pronunciation: '/ʁɛstoˈʁɑ̃/', level: 4, category: 'places' },
        { word: 'Café', translation: 'Café', pronunciation: '/kaˈfeː/', level: 4, category: 'places' },
        { word: 'verkaufen', translation: 'to sell', pronunciation: '/fɛɐ̯ˈkaʊfən/', level: 4, category: 'commerce' },
        { word: 'Kunde', translation: 'Customer', pronunciation: '/ˈkʊndə/', level: 4, category: 'business' },
        // Level 5 — advanced business
        { word: 'Unternehmen', translation: 'Company', pronunciation: '/ˈʊntɐˌneːmən/', level: 5, category: 'business' },
        { word: 'Investition', translation: 'Investment', pronunciation: '/ɪnvɛstiˈʦiːoːn/', level: 5, category: 'business' },
        { word: 'erfolgreich', translation: 'successful', pronunciation: '/ɛɐ̯ˈfɔlkʁaɪç/', level: 5, category: 'adjectives' },
        { word: 'verhandeln', translation: 'to negotiate', pronunciation: '/fɛɐ̯ˈhandəln/', level: 5, category: 'business' },
        { word: 'Vertrag', translation: 'Contract', pronunciation: '/fɛɐ̯ˈtʁaːk/', level: 5, category: 'business' },
        { word: 'Aktie', translation: 'Share/Stock', pronunciation: '/ˈaktsiə/', level: 5, category: 'business' },
        { word: 'Eigentümer', translation: 'Owner', pronunciation: '/ˈaɪɡənˌtyːmɐ/', level: 5, category: 'business' },
        { word: 'Miete', translation: 'Rent', pronunciation: '/ˈmiːtə/', level: 5, category: 'business' },
    ],
    sentenceTemplates: [
        // Level 1
        { template: 'Hallo!', translation: 'Hello!', level: 1 },
        { template: 'Guten Morgen!', translation: 'Good morning!', level: 1 },
        { template: 'Ich heiße {name}.', translation: 'My name is {name}.', level: 1 },
        { template: 'Auf Wiedersehen!', translation: 'Goodbye!', level: 1 },
        // Level 2
        { template: 'Was kostet das?', translation: 'How much does this cost?', level: 2 },
        { template: 'Danke sehr!', translation: 'Thank you very much!', level: 2 },
        { template: 'Wie viel kostet {item}?', translation: 'How much does {item} cost?', level: 2 },
        // Level 3
        { template: 'Ich möchte {item} kaufen.', translation: 'I would like to buy {item}.', level: 3 },
        { template: 'Haben Sie {item}?', translation: 'Do you have {item}?', level: 3 },
        { template: 'Das ist gut!', translation: 'That is good!', level: 3 },
        // Level 4
        { template: 'Ich möchte ein Geschäft kaufen.', translation: 'I would like to buy a business.', level: 4 },
        { template: 'Wie viel Gewinn macht das?', translation: 'How much profit does that make?', level: 4 },
        { template: 'Kann ich das kaufen?', translation: 'Can I buy that?', level: 4 },
        // Level 5
        { template: 'Können wir verhandeln?', translation: 'Can we negotiate?', level: 5 },
        { template: 'Ich bin interessiert an einem Unternehmen.', translation: 'I am interested in a company.', level: 5 },
    ]
};
export const AREAS = [
    {
        id: 'strasse',
        germanName: 'Die Straße',
        englishName: 'The Street',
        xStart: 0,
        xEnd: 1100,
        bgColor: 0x3d6b47,
        minLevel: 1,
        introVocab: ['Hallo', 'Guten Morgen', 'Danke', 'Bitte', 'Ja', 'Nein', 'Straße', 'kaufen']
    },
    {
        id: 'markt',
        germanName: 'Der Markt',
        englishName: 'The Market',
        xStart: 1100,
        xEnd: 2200,
        bgColor: 0x6b5a3d,
        minLevel: 3,
        introVocab: ['Markt', 'Brot', 'Kaffee', 'kosten', 'Preis', 'möchte', 'teuer', 'billig']
    },
    {
        id: 'geschaeftsviertel',
        germanName: 'Das Geschäftsviertel',
        englishName: 'The Business District',
        xStart: 2200,
        xEnd: 3200,
        bgColor: 0x2d3a4c,
        minLevel: 5,
        introVocab: ['Geschäft', 'Büro', 'Bank', 'Gewinn', 'Unternehmen', 'Investition', 'Vertrag', 'Eigentümer']
    }
];
export const NPCS = [
    // Die Straße
    {
        id: 'hans',
        name: 'Hans',
        role: 'Straßenhändler',
        worldX: 350, worldY: 650,
        color: 0xe8a44a,
        area: 'strasse',
        minLevel: 1,
        exchanges: [
            {
                npcSays: 'Hallo! Guten Morgen!',
                npcSaysTranslation: 'Hello! Good morning!',
                expectedResponses: ['hallo', 'guten morgen', 'guten tag', 'hallo guten morgen'],
                keyWords: ['hallo', 'guten', 'morgen', 'tag'],
                hint: 'Greet Hans back in German',
                xpReward: 20, moneyReward: 5, minLevel: 1
            },
            {
                npcSays: 'Wie heißt du?',
                npcSaysTranslation: 'What is your name?',
                expectedResponses: ['ich heiße spieler', 'mein name ist spieler', 'ich heiße...', 'ich heiße max'],
                keyWords: ['ich', 'heiße', 'name'],
                hint: 'Tell him your name: "Ich heiße ___"',
                xpReward: 25, moneyReward: 5, minLevel: 1
            },
            {
                npcSays: 'Danke! Auf Wiedersehen!',
                npcSaysTranslation: 'Thank you! Goodbye!',
                expectedResponses: ['auf wiedersehen', 'tschüss', 'auf wiedersehen danke', 'tschüss danke'],
                keyWords: ['auf', 'wiedersehen', 'tschüss'],
                hint: 'Say goodbye: "Auf Wiedersehen!" or "Tschüss!"',
                xpReward: 15, moneyReward: 3, minLevel: 1
            }
        ]
    },
    {
        id: 'maria',
        name: 'Maria',
        role: 'Lehrerin',
        worldX: 650, worldY: 950,
        color: 0xe86a8a,
        area: 'strasse',
        minLevel: 1,
        exchanges: [
            {
                npcSays: 'Guten Tag! Wie viel kostet das Brot?',
                npcSaysTranslation: 'Good day! How much does the bread cost?',
                expectedResponses: ['das kostet zwei euro', 'zwei euro', 'es kostet zwei euro', 'das brot kostet zwei euro'],
                keyWords: ['kostet', 'euro', 'zwei', 'brot'],
                hint: 'Tell her the price: "Das kostet zwei Euro"',
                xpReward: 30, moneyReward: 10, minLevel: 1
            },
            {
                npcSays: 'Bitte, was kostet der Kaffee?',
                npcSaysTranslation: 'Please, how much is the coffee?',
                expectedResponses: ['der kaffee kostet drei euro', 'drei euro', 'kaffee kostet drei euro'],
                keyWords: ['kaffee', 'kostet', 'drei', 'euro'],
                hint: '"Der Kaffee kostet drei Euro"',
                xpReward: 35, moneyReward: 8, minLevel: 2
            }
        ]
    },
    {
        id: 'fritz',
        name: 'Fritz',
        role: 'Ladenbesitzer',
        worldX: 850, worldY: 750,
        color: 0x6aade8,
        area: 'strasse',
        minLevel: 2,
        exchanges: [
            {
                npcSays: 'Möchten Sie etwas kaufen?',
                npcSaysTranslation: 'Would you like to buy something?',
                expectedResponses: ['ja ich möchte kaufen', 'ja bitte', 'ich möchte kaufen', 'ja möchte ich'],
                keyWords: ['ja', 'möchte', 'kaufen', 'bitte'],
                hint: 'Say yes and that you want to buy: "Ja, ich möchte kaufen"',
                xpReward: 40, moneyReward: 15, minLevel: 2
            },
            {
                npcSays: 'Was möchten Sie kaufen?',
                npcSaysTranslation: 'What would you like to buy?',
                expectedResponses: ['ich möchte brot kaufen', 'ich möchte ein buch kaufen', 'ein brot bitte', 'ein buch bitte'],
                keyWords: ['ich', 'möchte', 'brot', 'buch', 'kaufen'],
                hint: '"Ich möchte Brot kaufen" or "Ich möchte ein Buch kaufen"',
                xpReward: 45, moneyReward: 20, minLevel: 2
            }
        ]
    },
    // Der Markt
    {
        id: 'klara',
        name: 'Klara',
        role: 'Marktverkäuferin',
        worldX: 1350, worldY: 700,
        color: 0x8ae86a,
        area: 'markt',
        minLevel: 3,
        exchanges: [
            {
                npcSays: 'Willkommen auf dem Markt! Haben Sie Interesse?',
                npcSaysTranslation: 'Welcome to the market! Are you interested?',
                expectedResponses: ['ja danke', 'ja ich bin interessiert', 'danke ja', 'ja bitte'],
                keyWords: ['ja', 'danke', 'interessiert', 'bitte'],
                hint: 'Say yes and thank her',
                xpReward: 50, moneyReward: 20, minLevel: 3
            },
            {
                npcSays: 'Das Brot ist frisch! Es kostet nur zwei Euro.',
                npcSaysTranslation: 'The bread is fresh! It only costs two euros.',
                expectedResponses: ['ich möchte brot kaufen', 'ich kaufe das brot', 'brot bitte', 'gut ich kaufe es'],
                keyWords: ['kaufe', 'brot', 'möchte', 'gut'],
                hint: '"Ich möchte Brot kaufen" — I would like to buy bread',
                xpReward: 55, moneyReward: 15, minLevel: 3
            }
        ]
    },
    {
        id: 'dieter',
        name: 'Dieter',
        role: 'Bäcker',
        worldX: 1700, worldY: 1050,
        color: 0xe8c46a,
        area: 'markt',
        minLevel: 3,
        exchanges: [
            {
                npcSays: 'Guten Tag! Unser Kaffee ist heute sehr gut!',
                npcSaysTranslation: 'Good day! Our coffee is very good today!',
                expectedResponses: ['ein kaffee bitte', 'ich möchte kaffee', 'danke ein kaffee', 'guten tag ein kaffee'],
                keyWords: ['kaffee', 'möchte', 'bitte', 'guten'],
                hint: 'Order a coffee: "Ein Kaffee, bitte"',
                xpReward: 60, moneyReward: 25, minLevel: 3
            },
            {
                npcSays: 'Wie viel Geld haben Sie dabei?',
                npcSaysTranslation: 'How much money do you have with you?',
                expectedResponses: ['ich habe zehn euro', 'ich habe geld', 'zehn euro', 'ich habe hundert euro'],
                keyWords: ['ich', 'habe', 'euro', 'geld', 'zehn'],
                hint: '"Ich habe zehn Euro" — I have ten euros',
                xpReward: 65, moneyReward: 20, minLevel: 4
            }
        ]
    },
    {
        id: 'stefan',
        name: 'Stefan',
        role: 'Buchhändler',
        worldX: 2000, worldY: 800,
        color: 0xb06ae8,
        area: 'markt',
        minLevel: 4,
        exchanges: [
            {
                npcSays: 'Guten Tag! Interessieren Sie sich für Bücher?',
                npcSaysTranslation: 'Good day! Are you interested in books?',
                expectedResponses: ['ja ich interessiere mich', 'ja ich liebe bücher', 'ja bitte', 'ja bücher sind gut'],
                keyWords: ['ja', 'bücher', 'interessiere', 'bitte', 'gut'],
                hint: 'Say you like books: "Ja, Bücher sind gut!"',
                xpReward: 70, moneyReward: 25, minLevel: 4
            },
            {
                npcSays: 'Kann ich Ihnen helfen, ein Geschäft zu kaufen?',
                npcSaysTranslation: 'Can I help you buy a business?',
                expectedResponses: ['ja ich möchte ein geschäft kaufen', 'ich möchte kaufen', 'ja bitte helfen sie mir'],
                keyWords: ['ja', 'möchte', 'geschäft', 'kaufen', 'helfen'],
                hint: '"Ja, ich möchte ein Geschäft kaufen" — Yes, I want to buy a business',
                xpReward: 80, moneyReward: 30, minLevel: 4
            }
        ]
    },
    // Das Geschäftsviertel
    {
        id: 'heinrich',
        name: 'Heinrich',
        role: 'Investor',
        worldX: 2450, worldY: 700,
        color: 0xe86a6a,
        area: 'geschaeftsviertel',
        minLevel: 5,
        exchanges: [
            {
                npcSays: 'Willkommen im Geschäftsviertel! Sind Sie ein Unternehmer?',
                npcSaysTranslation: 'Welcome to the business district! Are you an entrepreneur?',
                expectedResponses: ['ja ich bin unternehmer', 'ja ich bin eigentümer', 'ja ich habe geschäfte'],
                keyWords: ['ja', 'unternehmer', 'eigentümer', 'geschäfte', 'bin'],
                hint: '"Ja, ich bin Unternehmer!" — Yes, I am an entrepreneur!',
                xpReward: 100, moneyReward: 50, minLevel: 5
            },
            {
                npcSays: 'Ich kann Ihnen bei Ihrer Investition helfen.',
                npcSaysTranslation: 'I can help you with your investment.',
                expectedResponses: ['danke ich bin interessiert', 'ich möchte investieren', 'danke sehr'],
                keyWords: ['danke', 'investieren', 'interessiert', 'investition'],
                hint: '"Danke, ich bin interessiert" — Thank you, I am interested',
                xpReward: 110, moneyReward: 60, minLevel: 5
            }
        ]
    },
    {
        id: 'ingrid',
        name: 'Ingrid',
        role: 'Geschäftsführerin',
        worldX: 2750, worldY: 1000,
        color: 0x6ae8d4,
        area: 'geschaeftsviertel',
        minLevel: 6,
        exchanges: [
            {
                npcSays: 'Guten Tag! Ich suche einen Partner für mein Unternehmen.',
                npcSaysTranslation: 'Good day! I am looking for a partner for my company.',
                expectedResponses: ['ich bin interessiert', 'guten tag ich bin interessiert', 'ja ich möchte partner sein'],
                keyWords: ['interessiert', 'partner', 'unternehmen', 'ja'],
                hint: '"Ich bin interessiert!" — I am interested!',
                xpReward: 120, moneyReward: 75, minLevel: 6
            },
            {
                npcSays: 'Können wir einen Vertrag machen?',
                npcSaysTranslation: 'Can we make a contract?',
                expectedResponses: ['ja wir können verhandeln', 'ja einen vertrag bitte', 'ja können wir verhandeln'],
                keyWords: ['ja', 'vertrag', 'verhandeln', 'können'],
                hint: '"Ja, können wir verhandeln!" — Yes, we can negotiate!',
                xpReward: 130, moneyReward: 80, minLevel: 6
            }
        ]
    },
    {
        id: 'wolfgang',
        name: 'Wolfgang',
        role: 'Vorstandsvorsitzender',
        worldX: 3050, worldY: 800,
        color: 0xffd700,
        area: 'geschaeftsviertel',
        minLevel: 8,
        exchanges: [
            {
                npcSays: 'Beeindruckend! Sie sind sehr erfolgreich geworden.',
                npcSaysTranslation: 'Impressive! You have become very successful.',
                expectedResponses: ['danke ich arbeite hart', 'ja ich bin erfolgreich', 'danke sehr'],
                keyWords: ['danke', 'erfolgreich', 'arbeite', 'hart'],
                hint: '"Danke, ich arbeite hart!" — Thank you, I work hard!',
                xpReward: 200, moneyReward: 200, minLevel: 8
            }
        ]
    }
];
export const BUSINESSES = [
    {
        id: 'kiosk',
        name: 'Der Zeitungskiosk',
        nameTranslation: 'The Newsstand',
        cost: 50,
        incomePerMinute: 2,
        requiredLevel: 1,
        owned: false,
        worldX: 430, worldY: 480,
        width: 100, height: 80,
        color: 0xd4a444
    },
    {
        id: 'cafe',
        name: 'Das Café',
        nameTranslation: 'The Café',
        cost: 200,
        incomePerMinute: 8,
        requiredLevel: 3,
        owned: false,
        worldX: 720, worldY: 1200,
        width: 140, height: 100,
        color: 0xd47b44
    },
    {
        id: 'buchhandlung',
        name: 'Die Buchhandlung',
        nameTranslation: 'The Bookshop',
        cost: 500,
        incomePerMinute: 18,
        requiredLevel: 5,
        owned: false,
        worldX: 1450, worldY: 1150,
        width: 160, height: 110,
        color: 0x44a4d4
    },
    {
        id: 'restaurant',
        name: 'Das Restaurant',
        nameTranslation: 'The Restaurant',
        cost: 1200,
        incomePerMinute: 40,
        requiredLevel: 7,
        owned: false,
        worldX: 1900, worldY: 480,
        width: 200, height: 130,
        color: 0xd44444
    },
    {
        id: 'buerogebaeude',
        name: 'Das Bürogebäude',
        nameTranslation: 'The Office Building',
        cost: 5000,
        incomePerMinute: 150,
        requiredLevel: 9,
        owned: false,
        worldX: 2650, worldY: 500,
        width: 240, height: 300,
        color: 0x7744d4
    }
];
export const WORLD_LABELS = [
    // Die Straße
    { worldX: 200, worldY: 820, width: 120, height: 20, color: 0x888888, germanLabel: 'Die Straße', translation: 'The Street', pronunciation: '/diː ˈʃtʁaːsə/' },
    { worldX: 150, worldY: 580, width: 70, height: 50, color: 0x5a8a5a, germanLabel: 'Der Baum', translation: 'The Tree', pronunciation: '/deːɐ̯ baʊm/' },
    { worldX: 500, worldY: 820, width: 50, height: 30, color: 0x777777, germanLabel: 'Die Bank', translation: 'The Bench', pronunciation: '/diː baŋk/' },
    { worldX: 750, worldY: 580, width: 60, height: 50, color: 0x5a8a5a, germanLabel: 'Der Park', translation: 'The Park', pronunciation: '/deːɐ̯ paʁk/' },
    { worldX: 950, worldY: 820, width: 80, height: 15, color: 0x888888, germanLabel: 'Die Kreuzung', translation: 'The Intersection', pronunciation: '/diː ˈkʁɔʏtsʊŋ/' },
    // Der Markt
    { worldX: 1200, worldY: 820, width: 90, height: 20, color: 0x888888, germanLabel: 'Der Weg', translation: 'The Path', pronunciation: '/deːɐ̯ veːk/' },
    { worldX: 1550, worldY: 580, width: 80, height: 60, color: 0xd4a444, germanLabel: 'Der Stand', translation: 'The Stall', pronunciation: '/deːɐ̯ ʃtant/' },
    { worldX: 1800, worldY: 820, width: 60, height: 30, color: 0x777777, germanLabel: 'Das Tor', translation: 'The Gate', pronunciation: '/das toːɐ̯/' },
    { worldX: 2050, worldY: 580, width: 70, height: 50, color: 0x5a8a5a, germanLabel: 'Der Brunnen', translation: 'The Fountain', pronunciation: '/deːɐ̯ ˈbʁʊnən/' },
    // Das Geschäftsviertel
    { worldX: 2300, worldY: 820, width: 100, height: 20, color: 0x888888, germanLabel: 'Die Avenue', translation: 'The Avenue', pronunciation: '/diː avəˈnyː/' },
    { worldX: 2500, worldY: 1100, width: 90, height: 60, color: 0x445577, germanLabel: 'Das Gebäude', translation: 'The Building', pronunciation: '/das ɡəˈbɔʏdə/' },
    { worldX: 2850, worldY: 580, width: 70, height: 50, color: 0x445577, germanLabel: 'Das Büro', translation: 'The Office', pronunciation: '/das byˈʁoː/' },
    { worldX: 3100, worldY: 820, width: 80, height: 20, color: 0x888888, germanLabel: 'Die Brücke', translation: 'The Bridge', pronunciation: '/diː ˈbʁʏkə/' },
];
