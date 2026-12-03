"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
const mode = process.env.SEED_MODE || 'all';
const L = (mr, en, hi) => ({ mr, en, hi });
const DISTRICTS = [
    { code: 'PUNE', mr: 'पुणे', en: 'Pune', hi: 'पुणे', talukas: ['शिरूर', 'हवेली', 'बारामती'] },
    { code: 'MUM', mr: 'मुंबई शहर', en: 'Mumbai City', hi: 'मुंबई शहर', talukas: ['मुंबई'] },
    { code: 'NAG', mr: 'नागपूर', en: 'Nagpur', hi: 'नागपुर', talukas: ['नागपूर ग्रामीण'] },
    { code: 'NAS', mr: 'नाशिक', en: 'Nashik', hi: 'नाशिक', talukas: ['नाशिक'] },
    { code: 'AUR', mr: 'छत्रपती संभाजीनगर', en: 'Chhatrapati Sambhajinagar', hi: 'छत्रपति संभाजीनगर', talukas: ['औरंगाबाद'] },
    { code: 'KOL', mr: 'कोल्हापूर', en: 'Kolhapur', hi: 'कोल्हापुर', talukas: ['करवीर'] },
    { code: 'SAT', mr: 'सातारा', en: 'Satara', hi: 'सातारा', talukas: ['सातारा'] },
    { code: 'SOL', mr: 'सोलापूर', en: 'Solapur', hi: 'सोलापुर', talukas: ['सोलापूर उत्तर'] },
    { code: 'AHM', mr: 'अहमदनगर', en: 'Ahmednagar', hi: 'अहमदनगर', talukas: ['अहमदनगर'] },
    { code: 'JAL', mr: 'जळगाव', en: 'Jalgaon', hi: 'जलगांव', talukas: ['जळगाव'] },
];
const PILLARS = [
    { key: 'inspired_teacher', mr: 'प्रेरित शिक्षक', en: 'Inspired teacher', hi: 'प्रेरित शिक्षक' },
    { key: 'community', mr: 'समुदाय', en: 'Community', hi: 'समुदाय' },
    { key: 'right_pedagogy', mr: 'योग्य अध्यापनशास्त्र', en: 'Right pedagogy', hi: 'सही शिक्षाशास्त्र' },
    { key: 'school_culture', mr: 'शाळा संस्कृती', en: 'School culture', hi: 'स्कूल संस्कृति' },
    { key: 'school_campus', mr: 'शाळा परिसर', en: 'School campus', hi: 'स्कूल परिसर' },
];
async function seedBase() {
    console.log('Seeding base…');
    for (const d of DISTRICTS) {
        const district = await prisma.district.upsert({
            where: { code: d.code },
            create: { code: d.code, name: L(d.mr, d.en, d.hi) },
            update: { name: L(d.mr, d.en, d.hi) },
        });
        for (const [i, tName] of d.talukas.entries()) {
            await prisma.taluka.upsert({
                where: { districtId_code: { districtId: district.id, code: `${d.code}-T${i + 1}` } },
                create: {
                    districtId: district.id,
                    code: `${d.code}-T${i + 1}`,
                    name: L(tName, tName, tName),
                },
                update: { name: L(tName, tName, tName) },
            });
        }
    }
    const pillarProgress = {
        inspired_teacher: 70,
        community: 55,
        right_pedagogy: 40,
        school_culture: 60,
        school_campus: 30,
    };
    for (const [i, p] of PILLARS.entries()) {
        const description = {
            ...L(`${p.mr} — प्रेरित शिक्षक, समुदाय आणि परिसरासोबत साप्ताहिक प्रगती.`, `${p.en} — weekly progress with teachers, community and campus.`, `${p.hi} — शिक्षकों, समुदाय और परिसर के साथ साप्ताहिक प्रगति।`),
            progressPercent: pillarProgress[p.key] ?? 40,
        };
        await prisma.pillar.upsert({
            where: { key: p.key },
            create: {
                key: p.key,
                sortOrder: i + 1,
                name: L(p.mr, p.en, p.hi),
                description,
            },
            update: { description },
        });
    }
    const pillars = await prisma.pillar.findMany({ orderBy: { sortOrder: 'asc' } });
    for (let n = 1; n <= 10; n++) {
        const level = await prisma.level.upsert({
            where: { number: n },
            create: {
                number: n,
                name: L(`स्तर ${n}`, `Level ${n}`, `स्तर ${n}`),
                description: L(`[नमुना] स्तर ${n} साठी साप्ताहिक कार्ये.`, `[Sample] Weekly tasks for level ${n}.`, `[नमूना] स्तर ${n} के साप्ताहिक कार्य।`),
            },
            update: {},
        });
        await prisma.badge.upsert({
            where: { key: `level_${n}` },
            create: {
                key: `level_${n}`,
                levelId: level.id,
                name: L(`स्तर ${n} बॅज`, `Level ${n} badge`, `स्तर ${n} बैज`),
                description: L('स्तर पूर्ण', 'Level complete', 'स्तर पूर्ण'),
            },
            update: {},
        });
        const existingTasks = await prisma.task.count({ where: { levelId: level.id } });
        if (existingTasks === 0) {
            let sort = 0;
            for (let week = 1; week <= 2; week++) {
                for (const pillar of pillars) {
                    sort += 1;
                    await prisma.task.create({
                        data: {
                            levelId: level.id,
                            pillarId: pillar.id,
                            weekNo: week,
                            sortOrder: sort,
                            type: sort % 2 === 0 ? 'UPLOAD' : 'ACTION',
                            isSample: true,
                            title: L(`[नमुना] आठवडा ${week} · ${pillar.name.mr}`, `[Sample] Week ${week} · ${pillar.name.en}`, `[नमूना] सप्ताह ${week} · ${pillar.name.hi}`),
                            body: L('कार्य पूर्ण करून फोटो अपलोड करा.', 'Complete the task and upload photos.', 'कार्य पूरा करें और फ़ोटो अपलोड करें।'),
                        },
                    });
                }
            }
        }
    }
    await prisma.badge.upsert({
        where: { key: 'mission_school' },
        create: {
            key: 'mission_school',
            name: L('मिशन शाळा', 'Mission School', 'मिशन स्कूल'),
            description: L('स्तर १० पूर्ण', 'Completed level 10', 'स्तर 10 पूर्ण'),
        },
        update: {},
    });
    for (const pillar of pillars) {
        const count = await prisma.assessmentQuestion.count({ where: { pillarId: pillar.id } });
        if (count === 0) {
            for (let i = 1; i <= 3; i++) {
                await prisma.assessmentQuestion.create({
                    data: {
                        pillarId: pillar.id,
                        sortOrder: i,
                        prompt: L(`[नमुना] ${pillar.name.mr} — प्रश्न ${i} (१–५)`, `[Sample] ${pillar.name.en} — question ${i} (1–5)`, `[नमूना] ${pillar.name.hi} — प्रश्न ${i} (1–5)`),
                    },
                });
            }
        }
    }
    const tracks = [
        {
            slug: 'teaching-method',
            trackKey: 'teaching_method',
            title: L('आमची शिक्षण पद्धत', 'Our teaching method', 'हमारी शिक्षण पद्धति'),
            description: L('करून शिकणे आणि पाच स्तंभ', 'Learning by doing and the 5 pillars', 'करके सीखना और पाँच स्तंभ'),
        },
        {
            slug: 'our-syllabus',
            trackKey: 'syllabus',
            title: L('आमचा अभ्यासक्रम', 'Our syllabus', 'हमारा पाठ्यक्रम'),
            description: L('इयत्तानिहाय कसे शिकवायचे', 'How to teach it, grade-wise', 'कक्षा के अनुसार कैसे पढ़ाएँ'),
        },
        {
            slug: 'school-development',
            trackKey: 'school_development',
            title: L('शाळा विकास कार्यक्रम', 'School development programme', 'स्कूल विकास कार्यक्रम'),
            description: L('समुदाय, परिसर, CSR', 'Community, campus, CSR', 'समुदाय, परिसर, CSR'),
        },
    ];
    for (const t of tracks) {
        const course = await prisma.course.upsert({
            where: { slug: t.slug },
            create: { ...t, isSample: true },
            update: {},
        });
        const mods = await prisma.courseModule.count({ where: { courseId: course.id } });
        if (mods === 0) {
            const mod = await prisma.courseModule.create({
                data: {
                    courseId: course.id,
                    sortOrder: 1,
                    title: L('नमुना मॉड्यूल १', 'Sample module 1', 'नमूना मॉड्यूल 1'),
                },
            });
            await prisma.lesson.create({
                data: {
                    moduleId: mod.id,
                    sortOrder: 1,
                    title: L('नमुना धडा', 'Sample lesson', 'नमूना पाठ'),
                    body: L('व्हिडिओ धडा लवकरच', 'Video lesson placeholder', 'वीडियो पाठ जल्द'),
                },
            });
        }
    }
    const DEMO_PASSWORD = 'Ware@1234';
    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
    async function upsertUser(mobile, data) {
        const user = await prisma.user.upsert({
            where: { mobile },
            create: {
                mobile,
                name: data.name,
                email: data.email,
                passwordHash,
                preferredLang: 'mr',
            },
            update: { passwordHash, name: data.name },
        });
        const existing = await prisma.userRole.findFirst({
            where: { userId: user.id, role: data.role },
        });
        if (!existing) {
            await prisma.userRole.create({
                data: {
                    userId: user.id,
                    role: data.role,
                    schoolId: data.schoolId,
                    companyId: data.companyId,
                },
            });
        }
        return user;
    }
    await upsertUser('9999999999', {
        name: 'Raytechi Super Admin',
        email: 'admin@wareguruji.com',
        role: client_1.Role.SUPER_ADMIN,
    });
    await upsertUser('9999999998', {
        name: 'Content Editor',
        email: 'editor@wareguruji.com',
        role: client_1.Role.CONTENT_EDITOR,
    });
    await upsertUser('9666666666', {
        name: 'Demo Visitor',
        role: client_1.Role.VISITOR,
    });
    const pune = await prisma.district.findUnique({ where: { code: 'PUNE' } });
    if (pune) {
        await prisma.whatsAppGroup.upsert({
            where: { id: '00000000-0000-4000-8000-000000000001' },
            create: {
                id: '00000000-0000-4000-8000-000000000001',
                districtId: pune.id,
                title: 'Pune Mission Schools',
                inviteUrl: 'https://chat.whatsapp.com/sample-pune-group',
            },
            update: {},
        });
    }
    const pages = [
        {
            key: 'home',
            title: L('मुख्यपृष्ठ', 'Home', 'होम'),
            sections: [
                {
                    key: 'hero',
                    sortOrder: 1,
                    blocks: {
                        headline: L('शाळा हा जगण्याचा, शिकण्याचा ठिकाण आहे', 'School is a place of living and learning', 'स्कूल जीवन और सीखने की जगह है'),
                        quote: L('शाळा हा मुलांच्या जगण्याचा, शिकण्याचा, साध्य करण्याचा, वाढण्याचा आणि कमावण्याचा ठिकाण आहे.', 'School is a place of living, learning, achieving, growing and earning.', 'स्कूल जीवन, सीखने, हासिल करने, बढ़ने और कमाने की जगह है।'),
                        slides: [
                            { type: 'video', src: '/videos/hero.mp4', poster: '/images/hero/jalindarnagar.jpg' },
                            { type: 'image', src: '/images/hero/jalindarnagar.jpg', alt: 'Jalindarnagar' },
                            { type: 'image', src: '/images/schools/school-1.jpg', alt: 'School campus' },
                            { type: 'image', src: '/images/schools/school-2.jpg', alt: 'Learning together' },
                            { type: 'image', src: '/images/schools/school-3.jpg', alt: 'Village school' },
                        ],
                        ticker: {
                            enabled: true,
                            message: L('मिशन रयतेची शाळा: गावातील शाळांसाठी सामील व्हा — वेळेवर अपडेट, लिंक्स आणि सूचना मिळवा.', 'Join Mission Raytechi Shala — get updates, links, and school-building notifications on your phone.', 'मिशन रयतेची शाळा से जुड़ें — अपडेट, लिंक और सूचनाएँ सीधे अपने फ़ोन पर पाएँ।'),
                            ctaLabel: L('सामील व्हा', 'Join Now', 'जुड़ें'),
                            ctaHref: '/join',
                        },
                    },
                },
                {
                    key: 'jalindarnagar_story',
                    sortOrder: 2,
                    blocks: {
                        eyebrow: L('जळिंदरनगर', 'Jalindarnagar', 'जलिंदरनगर'),
                        title: L('एक शिक्षकाचे मॉडेल, अनेक शाळांसाठी', "One teacher's model, ready for many schools", 'एक शिक्षक का मॉडल, कई स्कूलों के लिए'),
                        body: L('वेअर गुरुजी आणि समुदायाने दाखवले की गावातील ZP शाळा जागतिक दर्जाची विद्यार्थी-केंद्रित शाळा बनू शकते. वाबळेवाडी नंतर जळिंदरनगर सुमारे सात महिन्यांत अशा परिसरात बदलले जिथे मुले थांबायला आवडते — करून शिकणे, कौशल्य सराव आणि सन्मानाने वाढ.\n\nडॉ. विजय भाटकर यांनी जळिंदरनगरला भारतातील पहिली कौशल्य शाळा म्हणून घोषित केले. शिक्षक, पालक आणि शेजारी यांनी वर्गखोल्या, मैदान, पाणी व्यवस्था आणि शाळेनंतरचे बॅच एकत्र उभारले. विषय मित्र, टॅब्लेट शिक्षण, योग आणि फाउंडेशन कार्यक्रम नियमित अभ्यासक्रमासोबत चालतात.\n\nमिशन रयतेची शाळा आता हेच शिक्षक-नेतृत्वाचे मॉडेल महाराष्ट्रातील अनेक ZP शाळांसाठी उघडते — पाच स्तंभ आणि दहा स्तरांवर टप्प्याटप्प्याने — जेणेकरून प्रत्येक गाव शाळा जगणे, शिकणे, साध्य करणे, वाढणे आणि कमावणे या ठिकाणाकडे जाऊ शकते.', 'Ware Guruji and the community showed that a village ZP school can become a world-class, student-centric school. After the Wablewadi journey, Jalindarnagar was rebuilt in about seven months into a campus where children want to stay — learning by doing, practicing skills, and growing with dignity.\n\nDr. Vijay Bhatkar announced Jalindarnagar as India’s first skill school. Teachers, parents and neighbours shaped classrooms, playgrounds, water systems and after-school batches together. Subject Friends, tablet learning, yoga and foundation programmes sit beside regular syllabus work.\n\nMission Raytechi Shala now opens that same teacher-led model to many Maharashtra ZP schools — step by step across five pillars and ten levels — so every village school can move from survival to a place of living, learning, achieving, growing and earning.', 'वेयर गुरुजी और समुदाय ने दिखाया कि गाँव का ZP स्कूल विश्व-स्तर का विद्यार्थी-केंद्रित स्कूल बन सकता है। वाबलेवाड़ी के बाद जलिंदरनगर लगभग सात महीनों में ऐसे परिसर में बदला जहाँ बच्चे रुकना चाहते हैं — करके सीखना, कौशल अभ्यास और सम्मान के साथ बढ़ना।\n\nडॉ. विजय भाटकर ने जलिंदरनगर को भारत का पहला कौशल स्कूल घोषित किया। शिक्षकों, अभिभावकों और पड़ोसियों ने कक्षाएँ, मैदान, पानी व्यवस्था और स्कूल-बाद बैच साथ खड़े किए। विषय मित्र, टैबलेट लर्निंग, योग और फाउंडेशन कार्यक्रम नियमित पाठ्यक्रम के साथ चलते हैं।\n\nमिशन रयतेची शाळा अब यही शिक्षक-नेतृत्व मॉडल महाराष्ट्र के कई ZP स्कूलों के लिए खोलती है — पाँच स्तंभ और दस स्तरों पर कदम-दर-कदम — ताकि हर गाँव स्कूल जीवन, सीखने, हासिल करने, बढ़ने और कमाने की जगह बन सके।'),
                        float: L('भारतातील पहिली कौशल्य शाळा — डॉ. विजय भाटकर', "India's first skill school — announced by Dr. Vijay Bhatkar", 'भारत का पहला कौशल स्कूल — डॉ. विजय भाटकर'),
                        imageUrl: '/images/schools/school-1.jpg',
                    },
                },
                {
                    key: 'vision',
                    sortOrder: 3,
                    blocks: {
                        cards: [
                            {
                                key: 'vision',
                                title: L('दृष्टी', 'Vision', 'दृष्टि'),
                                short: L('शाळा हा केवळ १० ते ५ चा ठिकाण नाही — जगणे, शिकणे, साध्य करणे, वाढणे आणि कमावणे.', 'A school of living, learning, achieving, growing and earning — not only 10 to 5.', 'स्कूल सिर्फ 10 से 5 की जगह नहीं — जीवन, सीखना, हासिल करना, बढ़ना और कमाना।'),
                                body: L('आम्ही शाळेला मुलांच्या संपूर्ण दिवसाचे, समुदायाचे आणि भविष्याचे केंद्र मानतो. परिसर सुरक्षित व प्रेरणादायी असावा; शिकणे करून शिकणे असावे; आणि प्रत्येक मुलाला कौशल्य व मानवतेचे स्वरूप मिळावे.', 'We treat school as the centre of a child’s day, community and future. Campus should inspire; learning should be by doing; every child should grow skills and humanity.', 'हम स्कूल को बच्चे के दिन, समुदाय और भविष्य का केंद्र मानते हैं। परिसर प्रेरणादायक हो; सीखना करके हो; हर बच्चे को कौशल और मानवता मिले।'),
                            },
                            {
                                key: 'mission',
                                title: L('ध्येय', 'Mission', 'मिशन'),
                                short: L('करून शिकणे, मानवतेचे स्वरूप आणि विद्यार्थ्यांना थांबायला लावणारी पायाभूत सुविधा.', 'Learning by doing, humanity, and infrastructure that makes students want to stay.', 'करके सीखना, मानवता, और ऐसी सुविधा जहाँ विद्यार्थी रुकना चाहें।'),
                                body: L('पाच स्तंभांवर — प्रेरित शिक्षक, समुदाय, योग्य अध्यापनशास्त्र, शाळा संस्कृती आणि परिसर — प्रत्येक शाळा १० स्तरांतून प्रगती करते. आठवड्यानिहाय कार्ये, व्हिडिओ, दस्तऐवज आणि फोटो पुरावा यातून बदल दिसतो.', 'On five pillars — inspired teacher, community, right pedagogy, school culture and campus — each school progresses through 10 levels with weekly tasks, videos, guides and photo evidence.', 'पाँच स्तंभों पर — प्रेरित शिक्षक, समुदाय, सही शिक्षाशास्त्र, स्कूल संस्कृति और परिसर — हर स्कूल 10 स्तरों से आगे बढ़ता है।'),
                            },
                            {
                                key: 'beneficiaries',
                                title: L('लाभार्थी', 'Beneficiaries', 'लाभार्थी'),
                                short: L('विद्यार्थी, शिक्षक, पालक, समुदाय आणि ZP शाळा.', 'Students, teachers, parents, communities and ZP schools.', 'विद्यार्थी, शिक्षक, अभिभावक, समुदाय और ZP स्कूल।'),
                                body: L('मुले कौशल्य व आत्मविश्वास मिळवतात; शिक्षक पद्धत व साधने मिळवतात; पालक सहभागी होतात; गाव शाळेभोवती एकत्र येते; आणि ZP शाळा जळिंदरनगरसारखी विद्यार्थी-केंद्रित संस्था बनते.', 'Children gain skills and confidence; teachers gain methods and tools; parents participate; villages rally around the school; ZP schools become student-centric like Jalindarnagar.', 'बच्चों को कौशल मिलता है; शिक्षकों को विधि; अभिभावक जुड़ते हैं; गाँव स्कूल के इर्द-गिर्द एकत्र आता है।'),
                            },
                        ],
                    },
                },
                {
                    key: 'drive_links',
                    sortOrder: 20,
                    blocks: {
                        videosUrl: 'https://drive.google.com/drive/folders/1rU-unIDB5xjXp-TKLZ7TkxkWQLJatXgY',
                        documentsUrl: 'https://drive.google.com/drive/folders/1DMiyZuHOyl2BLzyqiDrJzQYZ7J26rVm8',
                    },
                },
                {
                    key: 'pillar_progress',
                    sortOrder: 4,
                    blocks: {
                        bars: [
                            { key: 'inspired_teacher', percent: 70 },
                            { key: 'community', percent: 55 },
                            { key: 'right_pedagogy', percent: 40 },
                            { key: 'school_culture', percent: 60 },
                            { key: 'school_campus', percent: 30 },
                        ],
                    },
                },
            ],
        },
        {
            key: 'about',
            title: L('वेअर गुरुजी', 'About Ware Guruji', 'वेयर गुरुजी'),
            sections: [
                {
                    key: 'bio',
                    sortOrder: 1,
                    blocks: {
                        title: L('मी दत्तात्रय वेअर', "I'm Dattatray Ware", 'मैं दत्तात्रय वेअर'),
                        subtitle: L('परिवर्तनाचे मुख्य शिल्पकार · जळिंदरनगर मुख्याध्यापक · वाबळेवाडी माजी प्राचार्य', 'Key architect of transformation · HM Jalindarnagar · Ex-Principal Wablewadi', 'परिवर्तन के वास्तुकार · जलिंदरनगर प्रधानाध्यापक · वाबलेवाड़ी पूर्व प्राचार्य'),
                        body: L('मी शिक्षक दत्तात्रय वेअर — अनेकांना वेअर गुरुजी म्हणून ओळखतात. वाबळेवाडी ZP शाळेचे प्राचार्य म्हणून आम्ही OJAS आंतरराष्ट्रीय शाळा मान्यता मिळवली, २५००+ प्रवेश प्रतीक्षा यादी तयार केली आणि देशातील पहिली झिरो एनर्जी शाळा उभी केली. जळिंदरनगर येथे सात महिन्यांत आंतरराष्ट्रीय दर्जाची शाळा उभारली — वाबळेवाडीची पुढची आवृत्ती. माझा भर विद्यार्थी-केंद्रित शिक्षण, समुदाय विकास आणि नवोपक्रमांवर आहे.', 'I am teacher Dattatray Ware — many call me Ware Guruji. As principal of ZP Wablewadi we earned OJAS international recognition, a 2500+ admission waitlist, and built the country’s first Zero Energy School. At Jalindarnagar we set up an international-standard school in seven months — the next version of Wablewadi. My work centres on student-centric learning, community development and innovation.', 'मैं शिक्षक दत्तात्रय वेअर हूँ — लोग मुझे वेअर गुरुजी कहते हैं। वाबलेवाड़ी में OJAS मान्यता, 2500+ प्रतीक्षा सूची और देश का पहला ज़ीरो एनर्जी स्कूल। जलिंदरनगर में सात महीनों में अंतरराष्ट्रीय स्कूल — वाबलेवाड़ी का अगला संस्करण।'),
                        imageUrl: '/images/brand/guru.png',
                    },
                },
            ],
        },
        {
            key: 'jalindarnagar',
            title: L('जळिंदरनगर मॉडेल', 'Jalindarnagar model', 'जलिंदरनगर मॉडल'),
            sections: [
                {
                    key: 'main',
                    sortOrder: 1,
                    blocks: {
                        body: L('२०२२ पासून वेअर गुरुजी जळिंदरनगर ZP शाळेचे मुख्याध्यापक आहेत. वाबळेवाडीहून बदली झाल्यानंतर सात महिन्यांत आंतरराष्ट्रीय दर्जाची रचना व विद्यार्थी गुणवत्ता उभी राहिली. डॉ. विजय भाटकर यांनी ही शाळा भारतातील पहिली कौशल्य शाळा म्हणून घोषित केली. अंतर्गत रचना, कौशल्य शिक्षण आणि समुदाय सहभाग यामुळे जळिंदरनगर वाबळेवाडीची पुढची आवृत्ती ठरले — मिशन रयतेची शाळा याच मॉडेलचे १० स्तर इतर शाळांना देते.', 'Since 2022 Ware Guruji has been Head Master at ZP Jalindarnagar. After transfer from Wablewadi, an international-standard school was set up in seven months. Dr. Vijay Bhatkar announced it as India’s first skill school. Internal structure, skills and community make Jalindarnagar the next version of Wablewadi — Mission Raytechi Shala packages this into 10 levels for any school.', '2022 से वेअर गुरुजी जलिंदरनगर के प्रधानाध्यापक हैं। सात महीनों में अंतरराष्ट्रीय स्कूल। डॉ. विजय भाटकर ने भारत का पहला कौशल स्कूल घोषित किया।'),
                        imageUrl: '/images/hero/jalindarnagar.jpg',
                    },
                },
            ],
        },
        {
            key: 'wablewadi',
            title: L('वाबळेवाडी शाळा', 'Wablewadi school', 'वाबलेवाड़ी स्कूल'),
            sections: [
                {
                    key: 'main',
                    sortOrder: 1,
                    blocks: {
                        body: L('२०१२–२०२२ दरम्यान वेअर गुरुजी वाबळेवाडी ZP शाळेचे प्राचार्य होते. ही देशातील पहिली झिरो एनर्जी शाळा आहे — चारही बाजूंनी स्लाइडिंग काच, डबल लेयर छत, विजेची गरज नाही, ४ लाख लिटर पावसाच्या पाण्याचे संचयन. OJAS आंतरराष्ट्रीय शाळा प्रकल्पांतर्गत मान्यता; पालकांकडून २५००+ प्रवेश प्रतीक्षा. गावकरी, पालक, शिक्षक, NGO आणि विद्यार्थ्यांच्या सहभागाने चमत्कार झाला. टॅब्लेट शाळा, विषय मित्र, ISO २०१२, आरोग्य-फिटनेस आणि इतर नवोपक्रम येथे जन्माला आले.', 'From 2012–2022 Ware Guruji was Principal of ZP Wablewadi — India’s first Zero Energy School: sliding glass walls, double-layer roof, no electricity needed, 4 lakh litres rainwater harvesting. OJAS international recognition; 2500+ admission waitlist. Villagers, parents, teachers, NGOs and students made the miracle. Tablet school, Subject Friend, ISO 2012, health & fitness and more innovations began here.', '2012–2022 में वाबलेवाड़ी — देश का पहला ज़ीरो एनर्जी स्कूल, OJAS मान्यता, 2500+ प्रतीक्षा सूची।'),
                        imageUrl: '/images/schools/school-2.jpg',
                    },
                },
            ],
        },
        {
            key: 'academy',
            title: L('प्रशिक्षण अकादमी', 'Training academy', 'प्रशिक्षण अकादमी'),
            sections: [
                {
                    key: 'intro',
                    sortOrder: 1,
                    blocks: {
                        title: L('शिक्षक व नेत्यांसाठी तीन ट्रॅक', 'Three tracks for teachers and leaders', 'शिक्षकों और नेताओं के लिए तीन ट्रैक'),
                        body: L('आमची शिक्षण पद्धत, अभ्यासक्रम आणि शाळा विकास — आठवड्यानिहाय धडे, सत्रे आणि साधने. अॅडमिन CMS मधून ट्रॅक व मजकूर संपादित करा.', 'Teaching method, syllabus and school development — weekly lessons, sessions and tools. Edit tracks and copy from the Admin CMS.', 'शिक्षण विधि, पाठ्यक्रम और स्कूल विकास — साप्ताहिक पाठ, सत्र और उपकरण।'),
                        imageUrl: '/images/schools/school-3.jpg',
                    },
                },
            ],
        },
    ];
    for (const p of pages) {
        const page = await prisma.page.upsert({
            where: { key: p.key },
            create: { key: p.key, title: p.title },
            update: { title: p.title },
        });
        for (const s of p.sections) {
            await prisma.section.upsert({
                where: { pageId_key: { pageId: page.id, key: s.key } },
                create: { pageId: page.id, key: s.key, sortOrder: s.sortOrder, blocks: s.blocks },
                update: { blocks: s.blocks, sortOrder: s.sortOrder },
            });
        }
    }
    const videos = [
        { youtubeId: 'I1FUzH00sgM', title: L('मिशन व्हिडिओ १', 'Mission video 1', 'मिशन वीडियो 1') },
        { youtubeId: 'Tm8Forhhwh4', title: L('मिशन व्हिडिओ २', 'Mission video 2', 'मिशन वीडियो 2') },
        { youtubeId: 't6Xb8bM20v4', title: L('मिशन व्हिडिओ ३', 'Mission video 3', 'मिशन वीडियो 3') },
        { youtubeId: 'eZka03HXMN8', title: L('मिशन व्हिडिओ ४', 'Mission video 4', 'मिशन वीडियो 4') },
    ];
    await prisma.videoLink.deleteMany({ where: { youtubeId: 'dQw4w9WgXcQ' } });
    for (const v of videos) {
        const exists = await prisma.videoLink.findFirst({ where: { youtubeId: v.youtubeId } });
        if (!exists) {
            await prisma.videoLink.create({
                data: { ...v, playlist: 'public', teacherOnly: false },
            });
        }
    }
    const milestones = [
        { yearLabel: '1996–2001', title: L('गडारेवाडी', 'Gardare Wadi', 'गडारेवाड़ी'), body: L('नवीन एक-शिक्षक शाळा; झाडाखाली वर्ग; गावकऱ्यांकडून जमीन; मुले व गाव १००% शाकाहारी व व्यसनमुक्त.', 'New one-teacher school under a tree; land from villagers; children and village made vegetarian and addiction-free.', 'एक-शिक्षक स्कूल; गाँव से ज़मीन।'), sortOrder: 1, imageUrl: '/images/schools/school-3.jpg' },
        { yearLabel: '2001–2012', title: L('जतेगाव खुर्द', 'Jategaon Khurd', 'जतेगाव खुर्द'), body: L('शाळा बागेत रूपांतर; शिष्यवृत्ती परंपरा; सात एकर जमीन; २००५ मध्ये सोलर प्रकाश; मोठ्या प्रमाणात वृक्षारोपण.', 'School became a garden; scholarship tradition resumed; seven acres; solar light in 2005; large-scale tree planting.', 'बगीचा स्कूल; सोलर; वृक्षारोपण।'), sortOrder: 2, imageUrl: '/images/schools/school-1.jpg' },
        { yearLabel: '2012–2022', title: L('वाबळेवाडी ZP', 'Wablewadi ZP', 'वाबलेवाड़ी ZP'), body: L('देशातील पहिली झिरो एनर्जी शाळा; OJAS आंतरराष्ट्रीय मान्यता; २५००+ प्रवेश प्रतीक्षा; टॅब्लेट शाळा व इतर नवोपक्रम.', 'First Zero Energy School; OJAS recognition; 2500+ waitlist; tablet school and innovations.', 'ज़ीरो एनर्जी; OJAS; नवोपक्रम।'), sortOrder: 3, imageUrl: '/images/schools/school-2.jpg' },
        { yearLabel: '2022–', title: L('जळिंदरनगर ZP', 'Jalindarnagar ZP', 'जलिंदरनगर ZP'), body: L('सात महिन्यांत आंतरराष्ट्रीय दर्जा; डॉ. विजय भाटकर यांची कौशल्य शाळा घोषणा; वाबळेवाडीची पुढची आवृत्ती.', 'International standard in seven months; skill school announcement by Dr. Vijay Bhatkar; next version of Wablewadi.', 'सात महीने में अंतरराष्ट्रीय स्कूल।'), sortOrder: 4, imageUrl: '/images/hero/jalindarnagar.jpg' },
    ];
    if ((await prisma.milestone.count()) === 0) {
        await prisma.milestone.createMany({ data: milestones });
    }
    const innovations = [
        { slug: 'tablet-school', title: L('भारतातील पहिली टॅब्लेट शाळा', 'First Tablet School in India', 'भारत का पहला टैबलेट स्कूल'), body: L('इयत्ता १ पासून सर्व विद्यार्थी टॅब्लेटवर शिकतात. डॉ. विजय भाटकर म्हणाले ही त्यांची स्वप्न शाळा.', 'All students from Std 1 learn on tablets. Dr. Vijay Bhatkar called it his dream school.', 'कक्षा 1 से टैबलेट पर सीखना।'), coverUrl: '/images/news/1.png', sortOrder: 1 },
        { slug: 'subject-friend', title: L('विषय मित्र', 'Subject Friend', 'विषय मित्र'), body: L('ज्या विद्यार्थ्याला विषय चांगला येतो तो कनिष्ठांना शिकवतो — शिक्षकांच्या देखरेखीखाली.', 'Strong students teach juniors under teacher guidance — solving teacher shortage and building confidence.', 'मजबूत विद्यार्थी कनिष्ठों को सिखाते हैं।'), coverUrl: '/images/news/2.png', sortOrder: 2 },
        { slug: 'iso-2012', title: L('ISO प्रमाणित शाळा (२०१२)', 'ISO Certified School (2012)', 'ISO प्रमाणित स्कूल (2012)'), body: L('२०१२ मध्ये ISO — पहिली ISO प्रमाणित सरकारी शाळा.', 'ISO certified in 2012 — first ISO certified government school.', '2012 में ISO सरकारी स्कूल।'), coverUrl: '/images/news/3.png', sortOrder: 3 },
        { slug: 'health-fitness', title: L('आरोग्य आणि फिटनेस', 'Health & Fitness', 'स्वास्थ्य और फिटनेस'), body: L('सकाळी योग; काही जूडो; संध्याकाळी खेळ.', 'Morning yoga; some learn judo; evening games.', 'सुबह योग; शाम खेल।'), coverUrl: '/images/news/4.png', sortOrder: 4 },
        { slug: 'zero-energy', title: L('झिरो एनर्जी शाळा', 'Zero Energy School', 'ज़ीरो एनर्जी स्कूल'), body: L('काच भिंती, डबल छत, वीज नको, ४ लाख लिटर पावसाचे पाणी.', 'Glass walls, double roof, no electricity, 4 lakh litres rainwater.', 'बिना बिजली का स्कूल।'), coverUrl: '/images/news/5.png', sortOrder: 5 },
        { slug: 'avishkar', title: L('आविष्कार लर्निंग', 'Avishkar Learning Innovation', 'आविष्कार लर्निंग'), body: L('शाळेनंतर बहुबुद्धिमत्ता क्षेत्रांवर संशोधनशील विद्यार्थी.', 'After-school design for research-oriented students across multiple intelligences.', 'स्कूल के बाद शोध-उन्मुख शिक्षा।'), coverUrl: '/images/news/6.png', sortOrder: 6 },
        { slug: 'foundation', title: L('फाउंडेशन बॅच', 'Foundation Batch', 'फाउंडेशन बैच'), body: L('७ वी पासून JEE/NEET आवडीसाठी पाया.', 'Foundation batches from Std 7 for engineering & medical careers.', 'कक्षा 7 से फाउंडेशन।'), coverUrl: '/images/news/7.png', sortOrder: 7 },
        { slug: 'palak-balak', title: L('पालक बालक फ्रेंड्स', 'Palak Balak Friends', 'पालक बालक फ्रेंड्स'), body: L('पालक प्रशिक्षण व करिअर नर्चरिंग सेंटर.', 'Parent training on education/psychology plus Career Nurturing Center.', 'अभिभावक प्रशिक्षण।'), coverUrl: '/images/news/8.png', sortOrder: 8 },
        { slug: 'international', title: L('आंतरराष्ट्रीय शाळा प्रकल्प', 'International School Project', 'अंतरराष्ट्रीय स्कूल प्रोजेक्ट'), body: L('जागतिक दृष्टिकोन, तंत्रज्ञान व सहकार्य.', 'Global perspectives, technology and cross-cultural learning.', 'वैश्विक दृष्टि।'), coverUrl: '/images/news/9.png', sortOrder: 9 },
        { slug: 'future-ready', title: L('फ्युचर रेडी एज्युकेशन', 'Future Ready Education', 'फ्यूचर रेडी एजुकेशन'), body: L('चिकित्सक विचार, समस्या सोडवणे, सर्जनशीलता.', 'Critical thinking, problem-solving, creativity and adaptability.', 'आलोचनात्मक सोच।'), coverUrl: '/images/schools/school-1.jpg', sortOrder: 10 },
    ];
    for (const inn of innovations) {
        await prisma.innovation.upsert({
            where: { slug: inn.slug },
            create: inn,
            update: { title: inn.title, body: inn.body, coverUrl: inn.coverUrl, sortOrder: inn.sortOrder },
        });
    }
    const partnerNames = ['Partner A', 'Partner B', 'Partner C', 'Partner D', 'Partner E', 'Partner F', 'Partner G', 'Partner H', 'Partner I', 'Partner J', 'Partner K', 'Partner L'];
    for (const [i, name] of partnerNames.entries()) {
        const slug = `partner-${i + 1}`;
        const logoUrl = `/images/partners/logo-${String(i + 1).padStart(2, '0')}.png`;
        await prisma.company.upsert({
            where: { slug },
            create: {
                slug,
                name,
                logoUrl,
                description: L(`${name} CSR`, `${name} CSR partner`, `${name} CSR`),
                isDemo: true,
            },
            update: { logoUrl },
        });
    }
    const gal = await prisma.gallery.upsert({
        where: { key: 'public-home' },
        create: { key: 'public-home', title: L('गॅलरी', 'Gallery', 'गैलरी') },
        update: {},
    });
    const galleryImages = ['/images/schools/school-1.jpg', '/images/schools/school-2.jpg', '/images/schools/school-3.jpg', '/images/hero/jalindarnagar.jpg', '/images/news/1.png', '/images/news/2.png'];
    if ((await prisma.galleryItem.count({ where: { galleryId: gal.id } })) === 0) {
        for (const [i, url] of galleryImages.entries()) {
            const asset = await prisma.mediaAsset.create({
                data: {
                    type: 'IMAGE',
                    url,
                    title: L(`फोटो ${i + 1}`, `Photo ${i + 1}`, `फ़ोटो ${i + 1}`),
                    theme: 'campus',
                    consentConfirmed: true,
                    moderationStatus: 'APPROVED',
                },
            });
            await prisma.galleryItem.create({
                data: { galleryId: gal.id, mediaAssetId: asset.id, sortOrder: i },
            });
        }
    }
    console.log('Base seed done. Demo password Ware@1234 · OTP 123456');
}
async function seedDemo() {
    console.log('Seeding demo…');
    const pune = await prisma.district.findUnique({ where: { code: 'PUNE' } });
    const taluka = pune
        ? await prisma.taluka.findFirst({ where: { districtId: pune.id } })
        : null;
    if (!pune || !taluka) {
        throw new Error('Run base seed first');
    }
    const demoSchool = await prisma.school.upsert({
        where: { udiseCode: '27250000001' },
        create: {
            name: 'ZP School Jalindarnagar (Demo)',
            udiseCode: '27250000001',
            slug: 'zp-jalindarnagar-demo',
            districtId: pune.id,
            talukaId: taluka.id,
            villageName: 'Jalindar Nagar',
            studentCount: 180,
            teacherCount: 8,
            currentLevel: 4,
            status: 'ACTIVE',
            publicProfileVisible: true,
            isDemo: true,
            joinedAt: new Date('2024-06-01'),
            lat: 18.7,
            lng: 74.2,
        },
        update: { isDemo: true },
    });
    const levels = await prisma.level.findMany({ orderBy: { number: 'asc' } });
    for (const level of levels) {
        const status = level.number < 4 ? 'APPROVED' : level.number === 4 ? 'IN_PROGRESS' : 'LOCKED';
        await prisma.schoolLevelProgress.upsert({
            where: { schoolId_levelId: { schoolId: demoSchool.id, levelId: level.id } },
            create: { schoolId: demoSchool.id, levelId: level.id, status },
            update: { status },
        });
    }
    const passwordHashDemo = await bcrypt.hash('Ware@1234', 10);
    const principal = await prisma.user.upsert({
        where: { mobile: '9888888888' },
        create: { mobile: '9888888888', name: 'Demo Principal', preferredLang: 'mr', passwordHash: passwordHashDemo },
        update: { passwordHash: passwordHashDemo },
    });
    const teacher = await prisma.user.upsert({
        where: { mobile: '9888888887' },
        create: { mobile: '9888888887', name: 'Demo Teacher', preferredLang: 'mr', passwordHash: passwordHashDemo },
        update: { passwordHash: passwordHashDemo },
    });
    const hasSchoolRole = await prisma.userRole.findFirst({
        where: { userId: principal.id, schoolId: demoSchool.id },
    });
    if (!hasSchoolRole) {
        await prisma.userRole.create({
            data: { userId: principal.id, role: client_1.Role.SCHOOL_PRINCIPAL, schoolId: demoSchool.id },
        });
    }
    const hasTeacherRole = await prisma.userRole.findFirst({
        where: { userId: teacher.id, role: client_1.Role.SCHOOL_TEACHER },
    });
    if (!hasTeacherRole) {
        await prisma.userRole.create({
            data: { userId: teacher.id, role: client_1.Role.SCHOOL_TEACHER, schoolId: demoSchool.id },
        });
    }
    const newsPosts = [
        {
            slug: 'jalindarnagar-skill-school',
            title: L('जळिंदरनगर: भारतातील पहिली कौशल्य शाळा', 'Jalindarnagar: India’s first skill school', 'जलिंदरनगर: भारत का पहला कौशल स्कूल'),
            excerpt: L('डॉ. विजय भाटकर यांनी घोषणा', 'Announced by Dr. Vijay Bhatkar', 'डॉ. विजय भाटकर द्वारा घोषित'),
            body: L('वेअर गुरुजी यांच्या नेतृत्वाखाली जळिंदरनगर ZP शाळेत सात महिन्यांत आंतरराष्ट्रीय दर्जाची विद्यार्थी-केंद्रित रचना उभी राहिली.', 'Under Ware Guruji’s leadership, ZP Jalindarnagar built an international-standard, student-centric school in seven months.', 'वेयर गुरुजी के नेतृत्व में जलिंदरनगर ZP स्कूल ने सात महीनों में अंतरराष्ट्रीय स्तर का विद्यार्थी-केंद्रित स्कूल खड़ा किया।'),
            coverUrl: '/images/news/1.png',
        },
        {
            slug: 'mission-schools-join-drive',
            title: L('मिशन शाळा जोडणी मोहीम', 'Mission schools join drive', 'मिशन स्कूल जोड़ने का अभियान'),
            excerpt: L('जिल्ह्यातील ZP शाळांचे नोंदणी आवाहन', 'Call for ZP schools across districts to register', 'जिलों में ZP स्कूलों के पंजीकरण का आह्वान'),
            body: L('मिशन रयतेची शाळा महाराष्ट्रातील ZP शाळांना पाच स्तंभ आणि दहा स्तरांवर सामील होण्यासाठी आमंत्रित करते.', 'Mission Raytechi Shala invites Maharashtra ZP schools to join across five pillars and ten levels.', 'मिशन रयतेची शाळा महाराष्ट्र के ZP स्कूलों को पाँच स्तंभ और दस स्तरों पर जुड़ने के लिए आमंत्रित करती है।'),
            coverUrl: '/images/news/2.png',
        },
        {
            slug: 'teacher-training-cohort',
            title: L('शिक्षक प्रशिक्षण कोहोर्ट', 'Teacher training cohort opens', 'शिक्षक प्रशिक्षण कोहोर्ट खुला'),
            excerpt: L('अध्यापन पद्धती आणि शाळा विकास ट्रॅक', 'Teaching method and school-development tracks', 'शिक्षण विधि और स्कूल-विकास ट्रैक'),
            body: L('अकादमीचे नवीन कोहोर्ट शिक्षकांना अध्यापन पद्धती, अभ्यासक्रम आणि शाळा विकास यावर सराव देतो.', 'The academy’s new cohort coaches teachers on teaching method, syllabus and school development.', 'अकादमी का नया कोहोर्ट शिक्षकों को शिक्षण विधि, पाठ्यक्रम और स्कूल विकास पर अभ्यास देता है।'),
            coverUrl: '/images/news/3.png',
        },
    ];
    await prisma.newsPost.updateMany({
        where: { slug: 'csr-partners-campus-day', deletedAt: null },
        data: { deletedAt: new Date(), publishedAt: null },
    });
    const newsDates = [
        new Date('2026-12-02T10:00:00.000Z'),
        new Date('2026-12-01T10:00:00.000Z'),
        new Date('2026-11-28T10:00:00.000Z'),
    ];
    for (const [i, post] of newsPosts.entries()) {
        const publishedAt = newsDates[i] ?? new Date('2026-12-01T10:00:00.000Z');
        await prisma.newsPost.upsert({
            where: { slug: post.slug },
            create: {
                ...post,
                publishedAt,
                isDemo: true,
            },
            update: {
                title: post.title,
                excerpt: post.excerpt,
                body: post.body,
                coverUrl: post.coverUrl,
                publishedAt,
                isDemo: true,
                deletedAt: null,
            },
        });
    }
    await prisma.campaign.upsert({
        where: { slug: 'sample-mission-drive' },
        create: {
            slug: 'sample-mission-drive',
            title: L('[नमुना] मिशन मोहीम', '[Sample] Mission drive', '[नमूना] मिशन अभियान'),
            goal: L('५० शाळा जोडा', 'Join 50 schools', '50 स्कूल जोड़ें'),
            progress: 12,
            target: 50,
            isSample: true,
            coverUrl: '/images/news/2.png',
        },
        update: {},
    });
    const company = await prisma.company.upsert({
        where: { slug: 'demo-csr-partner' },
        create: {
            slug: 'demo-csr-partner',
            name: 'Demo CSR Partner',
            logoUrl: '/images/partners/logo-13.png',
            description: L('नमुना कंपनी — लाँचपूर्वी काढा', 'Demo company — wipe before launch', 'नमूना कंपनी — लॉन्च से पहले हटाएँ'),
            isDemo: true,
        },
        update: { logoUrl: '/images/partners/logo-13.png' },
    });
    const companyUser = await prisma.user.upsert({
        where: { mobile: '9777777777' },
        create: { mobile: '9777777777', name: 'Demo Company User', passwordHash: passwordHashDemo },
        update: { passwordHash: passwordHashDemo },
    });
    if (!(await prisma.userRole.findFirst({
        where: { userId: companyUser.id, companyId: company.id },
    }))) {
        await prisma.userRole.create({
            data: { userId: companyUser.id, role: client_1.Role.COMPANY_USER, companyId: company.id },
        });
        await prisma.companyUser.create({
            data: { companyId: company.id, userId: companyUser.id },
        });
    }
    const existingProject = await prisma.csrProject.findFirst({
        where: { schoolId: demoSchool.id, companyId: company.id },
    });
    if (!existingProject) {
        await prisma.csrProject.create({
            data: {
                schoolId: demoSchool.id,
                companyId: company.id,
                title: 'Demo campus improvement',
                budgetInr: 250000,
                currentStage: 'WORK_STARTED',
                isDemo: true,
                stages: {
                    create: [
                        { stage: 'PROPOSAL', completedAt: new Date('2024-07-01') },
                        { stage: 'APPROVED', completedAt: new Date('2024-07-15') },
                        { stage: 'FUNDS_RELEASED', completedAt: new Date('2024-08-01') },
                        { stage: 'WORK_STARTED', completedAt: new Date('2024-08-20') },
                    ],
                },
            },
        });
    }
    await prisma.schoolNeed.createMany({
        data: [
            {
                schoolId: demoSchool.id,
                category: 'toilets',
                description: L('स्वच्छतागृह दुरुस्ती', 'Toilet repair', 'शौचालय मरम्मत'),
                estimateInr: 80000,
                status: 'OPEN',
            },
        ],
        skipDuplicates: true,
    });
    console.log('Demo seed done. School login 9888888888 / Company 9777777777 / Admin 9999999999');
}
async function main() {
    if (mode === 'base' || mode === 'all')
        await seedBase();
    if (mode === 'demo' || mode === 'all')
        await seedDemo();
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=index.js.map