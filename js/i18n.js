/* ==========================================================================
   i18n — English / Swahili dictionary for Luther Mwinuka's portfolio.
   Applied via text-node replacement; missing phrases fall back to English.
   ========================================================================== */
(function () {
    'use strict';

    window.PORTFOLIO_I18N = {
        en: {},
        sw: {
            // Navigation
            'Home': 'Nyumbani', 'About': 'Kuhusu', 'Skills': 'Ujuzi',
            'Services': 'Huduma', 'Experience': 'Uzoefu', 'Projects': 'Miradi',
            'Certificates': 'Vyeti', 'Education': 'Elimu', 'Blog': 'Makala',
            'Contact': 'Mawasiliano', 'Download CV': 'Pakua Wasifu',

            // Hero
            'LUTHER MWINUKA': 'LUTHER MWINUKA',
            'Available for opportunities': 'Ninapatikana kwa fursa',
            'Building Smart Digital Solutions That Solve Real-World Problems.':
                'Tunakilisha Suluhisho za Kidijitali Zinazotatua Matatizo ya Kweli.',
            'I am a': 'Mimi ni',
            'Full Stack Developer': 'Msanidi wa Mifumo Kamili',
            'Software Engineer': 'Mhandisi wa Programu',
            'IT Specialist': 'Mtaalamu wa TEHAMA',
            'Explore My Projects': 'Angalia Miradi Yangu', 'Hire Me': 'Niajiri',
            'Scroll to explore': 'Sogeza kuchunguza',

            // Section headings
            'About Me': 'Kunihusu', 'My Skills': 'Ujuzi Wangu',
            'What I Can Do For You': 'Ninavyoweza Kukusaidia',
            'Professional Experience': 'Uzoefu wa Kitaaluma',
            'Education & Training': 'Elimu na Mafunzo',
            'Featured Projects': 'Miradi Muhimu', 'Latest Articles': 'Makala za Hivi Karibuni',
            'Certificates & Achievements': 'Vyeti na Mafanikio',
            'What People Say': 'Wanasemaje Watu', 'Get In Touch': 'Wasiliana Nami',

            // About
            'IT Expert & Problem Solver': 'Mtaalamu wa TEHAMA na Mtatuzi wa Changamoto',
            "I'm Luther — a Tanzanian IT expert who believes technology should make life simpler, not harder.":
                'Mimi ni Luther, mtaalamu wa TEHAMA kutoka Tanzania ninayeamini kuwa teknolojia inapaswa kurahisisha maisha.',
            "From maintaining hospital information systems to building monitoring platforms for development organizations, I've spent the last few years solving real-world problems with code, networks, and data. My toolkit includes PHP, JavaScript, Python, SQL, and a growing list of technologies — but what drives me most is the moment a system finally works for the people using it.":
                'Kuanzia kutunza mifumo ya taarifa za hospitali hadi kujenga mifumo ya ufuatiliaji kwa mashirika ya maendeleo, nimetumia miaka ya karibuni kutatua changamoto kwa programu, mitandao na data. Natumia PHP, JavaScript, Python na SQL; kinachonipa hamasa zaidi ni kuona mfumo ukiwasaidia watu wanaoutumia.',
            "I'm currently finishing my degree in Information Technology and always looking for the next challenge to sink my teeth into.":
                'Ninakamilisha shahada yangu ya Teknolojia ya Habari na Mawasiliano na niko tayari kukabiliana na changamoto mpya.',
            'Name:': 'Jina:', 'Role:': 'Cheo:', 'Location:': 'Mahali:',
            'Email:': 'Barua pepe:', 'Education:': 'Elimu:', 'Status:': 'Hali:',
            'Iringa, Tanzania': 'Iringa, Tanzania',
            'Full Stack Developer & IT Specialist': 'Msanidi wa Mifumo Kamili na Mtaalamu wa TEHAMA',
            'Bachelor of IT — KIU (expected Dec 2026)': 'Shahada ya TEHAMA — KIU (inatarajiwa Des 2026)',
            'Open to work': 'Ninatafuta kazi',
            'Web, AI & Systems': 'Wavuti, AI na Mifumo',
            'Problem-first mindset': 'Mtazamo wa kwanza kutatua tatizo',
            'Clean, maintainable code': 'Msimbo safi na endelevu',
            'User-focused solutions': 'Suluhisho zenye mtumiaji katikati',

            // Skills
            'Frontend Development': 'Utengenezaji wa Mbele',
            'Backend Development': 'Utengenezaji wa Nyuma',
            'Database Management': 'Usimamizi wa Hifadhidata',
            'AI & Data Science': 'Akili Unde na Sayansi ya Data',
            'Networking & IT': 'Mitandao na TEHAMA',
            'Tools & Platforms': 'Zana na Majukwaa',
            'Programming Languages': 'Lugha za Programu',
            'Back-End & Database': 'Upande wa Nyuma na Hifadhidata',
            'Tools & Others': 'Zana na Nyingine',

            // Services
            'Custom Software Development': 'Utengenezaji wa Programu maalum',
            'Full Stack Web Development': 'Utengenezaji wa Tovuti wa Mifumo Kamili',
            'Database Design & Management': 'Ubunifu na Usimamizi wa Hifadhidata',
            'API Development & Integration': 'Utengenezaji na Uunganishaji wa API',
            'System Analysis & Design': 'Uchambuzi na Ubunifu wa Mifumo',
            'IT Technical Support': 'Msaada wa Kitaaluma wa TEHAMA',
            'Website Development': 'Utengenezaji wa Tovuti',
            'AI-Based Application Development': 'Utengenezaji wa Programu za Akili Unde',
            'Learn more': 'Jifunze zaidi',

            // Experience
            'Jun 2025 – Nov 2026': 'Jun 2025 – Nov 2026',
            'Jan 2023 – Present': 'Jan 2023 – Hadi Sasa',
            'Jun 2024 – Nov 2024': 'Jun 2024 – Nov 2024',
            'Oct 2023 – Expected Dec 2026': 'Okt 2023 – Inatarajiwa Des 2026',
            'IT Support Officer · Mbeya City Council': 'Afisa Msaada wa TEHAMA · Halmashauri ya Jiji la Mbeya',
            'ICT Technician · Rural Development Organization': 'Fundi wa TEHAMA · Rural Development Organization',
            'IT Consultant · Mbeya Zonal Referral Hospital': 'Mshauri wa TEHAMA · Hospitali ya Rufaa ya Kanda ya Mbeya',
            'Maintained computer systems and networks, supported staff, and improved the reliability and accessibility of ICT services.':
                'Alitunza mifumo ya kompyuta na mitandao, alitoa msaada kwa wafanyakazi na kuboresha upatikanaji na uaminifu wa huduma za TEHAMA.',
            'Developed and maintained the RDOMMS, supported data collection and reporting, troubleshot system issues, and trained users.':
                'Alitengeneza na kutunza RDOMMS, kusaidia ukusanyaji wa data na ripoti, kutatua hitilafu za mifumo na kutoa mafunzo kwa watumiaji.',
            'Supported computer systems and networks, hospital information systems, data backups, and staff training.':
                'Alitoa msaada kwa kompyuta na mitandao, mifumo ya taarifa za hospitali, nakala rudufu za data na mafunzo kwa wafanyakazi.',
            'Kampala International University, Dar es Salaam.': 'Kampala International University, Dar es Salaam.',

            // Education
            'Bachelor of Information Technology': 'Shahada ya Teknolojia ya Habari na Mawasiliano',
            'Kampala International University': 'Kampala International University',
            'Advanced Certificate of Secondary Education': 'Cheti cha Juu cha Elimu ya Sekondari',
            'Iwalanje Secondary School': 'Shule ya Sekondari ya Iwalanje',
            'Certificate of Secondary Education': 'Cheti cha Elimu ya Sekondari',
            'Kiyowela Secondary School': 'Shule ya Sekondari ya Kiyowela',
            'In progress': 'Inaendelea', 'Completed': 'Imekamilika',

            // Projects
            'All': 'Yote', 'Web Apps': 'Programu za Wavuti', 'APIs': 'APIs',
            'AI & Data': 'Akili Unde na Data', 'Learning Projects': 'Miradi ya Kujifunza',
            'Search projects...': 'Tafuta miradi...',
            'projects shown': 'miradi inaonekana',
            'View source': 'Tazama msimbo', 'Live site': 'Tovuti mubashara',
            'Details': 'Maelezo', 'Project details': 'Maelezo ya mradi',
            'No projects match your search.': 'Hakuna mradi unaolingana na utafutaji wako.',
            'Status': 'Hali', 'Technologies': 'Teknolojia', 'The Problem': 'Tatizo',
            'Key Features': 'Vipengele Muhimu', 'My Contribution': 'Mchango Wangu',
            'Live Demo': 'Onyesho la Moja kwa Moja',
            'Source Code': 'Msimbo wa Chanzo',

            // Blog
            'Read article': 'Soma makala', 'min read': 'dakika za kusoma',
            'Share': 'Shiriki',

            // Certificates
            'All Certificates': 'Vyeti Vyote', 'Professional': 'Kitaaluma',
            'Course Certificates': 'Vyeti vya Kozi', 'View certificate': 'Tazama cheti',
            'Download PDF': 'Pakua PDF', 'Issued by': 'Imetolewa na',
            'No certificates in this category.': 'Hakuna vyeti katika kategoria hii.',

            // Testimonials
            'Testimonials are on the way': 'Mawazo ya wateja yanakuja hivi karibuni',
            'I am currently gathering feedback from collaborators, clients, and colleagues. Check back soon — or reach out and be the first to share your experience working with me.':
                'Ninakusanya maoni kutoka kwa washirika, wateja na wenzangu. Rudi hivi karibuni — au wasiliana nami uwe wa kwanza kushiriki uzoefu wako wa kufanya kazi nami.',

            // Contact
            'Location': 'Mahali', 'Phone': 'Simu', 'WhatsApp': 'WhatsApp',
            'LinkedIn': 'LinkedIn', 'GitHub': 'GitHub',
            'Currently available for': 'Ninapatikana kwa',
            'freelance projects, remote roles & collaborations': 'miradi ya kujitegemea, nafasi za mbali na ushirikiano',
            'START A CONVERSATION': 'ANZISHA MAZUNGUMZO', 'Send a message': 'Tuma ujumbe',
            'Share a few details and I’ll get back to you.': 'Acha maelezo mafupi nami nitakujibu.',
            'Your Name': 'Jina Lako', 'Your Email': 'Barua Pepe Yako',
            'Subject': 'Mada', 'Your Message': 'Ujumbe Wako', 'Send Message': 'Tuma Ujumbe',
            'Sending...': 'Inatuma...',
            'Thank you! Your message has been sent.': 'Asante! Ujumbe wako umetumwa.',
            'Unable to send your message right now. Please try again later.': 'Ujumbe haukutumwa kwa sasa. Tafadhali jaribu tena baadaye.',
            'Please wait a few minutes before sending another message.': 'Tafadhali subiri dakika chache kabla ya kutuma ujumbe mwingine.',
            'Please enter a valid email address.': 'Tafadhali weka barua pepe sahihi.',
            'Please complete every field.': 'Tafadhali jaza sehemu zote.',
            'Please fix the highlighted fields and try again.': 'Tafadhali rekebisha sehemu zilizowekwa alama na ujaribu tena.',
            'Name is required.': 'Jina linahitajika.',
            'Please enter your name (at least 2 characters).': 'Tafadhali weka jina lako (angalau herufi 2).',
            'Subject is required.': 'Mada inahitajika.',
            'Message must be at least 10 characters.': 'Ujumbe lazima uwe na angalau herufi 10.',
            'I’ll use your details only to respond to your message.': 'Nitatumia taarifa zako kukujibu kuhusu ujumbe huu pekee.',

            // Footer
            'IT expert & full stack developer building practical digital solutions.':
                'Mtaalamu wa TEHAMA na msanidi wa mifumo kamili, ninayetengeneza suluhisho za kidijitali.',
            'Quick Links': 'Viungo vya Haraka',
            'All rights reserved.': 'Haki zote zimehifadhiwa.',
            'Back to top': 'Rudi juu',

            // Chat
            "Hello! I'm Luther's AI assistant. How can I help you today?":
                'Habari! Mimi ni msaidizi wa kidijitali wa Luther. Nikusaidie vipi?',
            'Type your message...': 'Andika ujumbe wako...',
            'Ask me about Luther': 'Niulize kuhusu Luther',
            'Who is Luther Mwinuka?': 'Luther Mwinuka ni nani?',
            'What technologies does he use?': 'Anatumia teknolojia gani?',
            'Tell me about his projects': 'Niambie kuhusu miradi yake',
            'What services does he provide?': 'Anatoa huduma gani?',
            'How can I contact him?': 'Ninawezaje kuwasiliana naye?',
            'Portfolio Assistant': 'Msaidizi wa Portfolio',
            'Online': 'Mtandaoni',

            // GitHub
            'GitHub Projects': 'Miradi ya GitHub',
            'Recent repositories from my GitHub profile': 'Madirisha ya hivi karibuni kutoka kwenye wasifu wangu wa GitHub',
            'View all on GitHub': 'Tazama yote kwenye GitHub',
            'Loading repositories...': 'Inapakia madirisha...',
            'GitHub repositories are unavailable right now. Visit my GitHub profile directly.':
                'Madirisha ya GitHub hayapatikani kwa sasa. Tembelea wasifu wangu wa GitHub moja kwa moja.',

            // Misc
            'Portrait of Luther Mwinuka': 'Picha ya Luther Mwinuka',
            'Luther Mwinuka portfolio logo': 'Nembo ya portfolio ya Luther Mwinuka',
            'Enable dark mode': 'Washa hali ya giza', 'Enable light mode': 'Washa hali ya mwanga',
            'Toggle color theme': 'Badili mwonekano wa rangi',
            'Switch to Swahili': 'Badili lugha iwe Kiswahili', 'Switch language to English': 'Badili lugha iwe Kiingereza',
            'Open navigation menu': 'Fungua menyu ya urambazaji', 'Close navigation menu': 'Funga menyu ya urambazaji',
            'Open AI Assistant': 'Fungua msaidizi wa kidijitali',
            'Primary navigation': 'Urambazaji mkuu',
            'Page not found': 'Ukurasa haukupatikana',
            'The page you are looking for does not exist or has been moved.': 'Ukurasa unaoutafuta haupo au umehamishwa.',
            'Back to Home': 'Rudi Nyumbani',
            'View my projects': 'Angalia miradi yangu',

            // ===== Updated content coverage =====
            // Hero
            "Hi, I'm": 'Habari, mimi ni',
            'I build scalable web applications, intelligent information systems, REST APIs, and data-driven digital solutions that solve real-world problems.':
                'Ninajenga programu za wavuti zinazoweza kupanuka, mifumo ya taarifa yenye akili, REST APIs, na suluhisho za kidijitali zinazotumia data zinazotatua matatizo ya kweli.',
            'Download My CV': 'Pakua Wasifu Wangu',
            "Let's Work Together": 'Hebu Tufanye Kazi Pamoja',
            'Professional Roles': 'Nafasi za Kitaaluma',
            'Projects Built': 'Miradi Iliyojengwa',
            'Full Stack': 'Mfumo Kamili', 'Developer': 'Mhandisi',
            'Open to remote work': 'Ninapatikana kazi ya mbali',
            'Software & Systems Developer': 'Mhandisi wa Programu na Mifumo',
            'Web Developer': 'Mtaalamu wa Wavuti',
            'REST API Developer': 'Mhandisi wa REST API',

            // About (current)
            'Software engineering, information systems, and practical IT solutions for organizations.':
                'Uhandisi wa programu, mifumo ya taarifa, na suluhisho za vitendo za TEHAMA kwa mashirika.',
            "I'm Luther — a Tanzanian Full Stack Developer and IT Specialist who builds technology that solves real-world problems.":
                'Mimi ni Luther — msanidi wa mifumo kamili na mtaalamu wa TEHAMA kutoka Tanzania ninayetengeneza teknolojia inayotatua matatizo ya kweli.',
            "I work across the full software lifecycle: designing and developing web applications, REST APIs, and information systems; managing databases; and deploying AI-powered features. Alongside development, I bring hands-on IT support and technical consulting experience from hospitals, local government, and development organizations — so I understand technology from both the builder's and the user's side.":
                'Ninafanya kazi katika mzunguko wote wa programu: kubuni na kutengeneza programu za wavuti, REST APIs, na mifumo ya taarifa; kusimamia hifadhidata; na kupeleka vipengele vya AI. Pamoja na utengenezaji, nina uzoefu wa vitendo wa msaada wa TEHAMA na ushauri wa kiufundi kutoka hospitali, serikali za mitaa, na mashirika ya maendeleo — hivyo ninaelewa teknolojia kutoka upande wa mtengenezaji na mtumiaji.',
            'My approach combines technical expertise with practical problem-solving: I start with the problem, choose the right tools, and deliver solutions that are reliable, maintainable, and genuinely useful to the people and organizations depending on them.':
                'Mbinu yangu inachanganya ujuzi wa kiufundi na utatuzi wa vitendo wa matatizo: huanza na tatizo, kuchagua zana sahihi, na kutoa suluhisho zinazotegemeka, zinazoweza kudumishwa, na zinazosaidia watu na mashirika yanayozitegemea.',
            'I start with the problem, not the technology.': 'Huanza na tatizo, si teknolojia.',
            'Code should be readable and easy to extend.': 'Msimbo unapaswa kusomeka na kuwa rahisi kupanuliwa.',
            'Technology serves people — always.': 'Teknolojia huwahudumia watu — daima.',
            'Quick Facts': 'Habari Muhimu',
            'Dar es Salaam, Tanzania — open to remote work': 'Dar es Salaam, Tanzania — inapatikana kazi ya mbali',
            '3 professional IT roles across health, government & NGOs': 'Nafasi 3 za TEHAMA katika afya, serikali na NGOs',
            'Full-stack, APIs, databases, AI & IT infrastructure': 'Mifumo kamili, APIs, hifadhidata, AI na miundombinu ya TEHAMA',
            '20+ certificates & completed trainings': 'Vyeti 20+ na mafunzo yaliyokamilika',
            'Completing BSc in Information Technology': 'Inakamilisha Shahada ya Teknolojia ya Habari',
            'Available for freelance & full-time opportunities': 'Inapatikana kwa fursa za kujitegemea na za kudumu',

            // Skills (current)
            'What I Bring to the Table': 'Ninachoweza Kutoa',
            'A practical toolkit shaped by real projects, internships, and professional experience.':
                'Zana za vitendo zilizoundwa na miradi halisi, mafunzo ya kazi, na uzoefu wa kitaaluma.',
            'Frontend': 'Mbele', 'Backend': 'Nyuma', 'Database': 'Hifadhidata',
            'API Development': 'Utengenezaji wa API', 'AI & Data Science': 'AI na Sayansi ya Data',
            'IT Infrastructure': 'Miundombinu ya TEHAMA', 'Development Tools': 'Zana za Utengenezaji',
            'Interfaces people enjoy using': 'Violesura ambavyo watu hufurahia',
            'Server-side logic and frameworks': 'Mantiki ya upande wa seva na mifumo',
            'Structured and NoSQL data': 'Data iliyopangwa na NoSQL',
            'APIs and integrations': 'API na miunganisho',
            'Machine learning and analytics': 'Kujifunza kwa mashine na uchanganuzi',
            'Systems, networks and support': 'Mifumo, mitandao na msaada',
            'Daily development workflow': 'Mtiririko wa kila siku wa utengenezaji',

            // Services sub + descriptions
            'Practical, reliable technology services for businesses, organizations, and individuals.':
                'Huduma za teknolojia za vitendo na za kutegemeka kwa biashara, mashirika, na watu binafsi.',
            'Tailored applications built around your specific workflows and business needs.':
                'Programu maalum zilizoundwa kulingana na mitiririko na mahitaji yako ya biashara.',
            'Complete web applications from database to polished, responsive interface.':
                'Programu kamili za wavuti kuanzia hifadhidata hadi kiolesura safi na kinachojibu vyombo vyote.',
            'Well-structured databases that keep your data organized, secure, and fast.':
                'Hifadhidata zilizopangwa vizuri zinazohifadhi data yako imepangwa, salama, na ya haraka.',
            'REST APIs and third-party integrations that connect your systems.':
                'REST APIs na miunganisho ya wahusika wengine inayounganisha mifumo yako.',
            'Analyze requirements and design systems that fit how your organization works.':
                'Chambua mahitaji na ubuni mifumo inayofaa jinsi shirika lako linavyofanya kazi.',
            'Hands-on support for hardware, networks, software, and day-to-day IT issues.':
                'Msaada wa vitendo kwa vifaa, mitandao, programu, na matatizo ya kila siku ya TEHAMA.',
            'Fast, modern, mobile-friendly websites for businesses and personal brands.':
                'Tovuti za haraka, za kisasa, na zinazofaa simu kwa biashara na chapa binafsi.',
            'Practical machine-learning features like classification, NLP, and automation.':
                'Vipengele vya vitendo vya kujifunza kwa mashine kama uainishaji, NLP, na otomatiki.',

            // Section subs
            'Real roles with real responsibilities — from local government to development organizations.':
                'Nafasi halisi zenye majukumu halisi — kuanzia serikali za mitaa hadi mashirika ya maendeleo.',
            'Academic foundation and technical certifications.': 'Msingi wa kitaaluma na vyeti vya kiufundi.',
            'A selection of projects built through work, internships, and personal learning.':
                'Uchaguzi wa miradi iliyojengwa kupitia kazi, mafunzo, na kujifunza binafsi.',
            'Notes on web development, AI, and building useful software.':
                'Maelezo kuhusu utengenezaji wa wavuti, AI, na kujenga programu muhimu.',
            'Verified certifications and completed training programs.':
                'Vyeti vilivyothibitishwa na programu za mafunzo zilizokamilika.',
            'Portfolio': 'Kazi Zangu', 'Credentials': 'Vyeti',
            'With Preview': 'Zenye Hakiki', 'PDF Documents': 'Nyaraka za PDF',
            'Click to preview': 'Bofya kuona', 'Click to view': 'Bofya kuona',

            // Blog content
            'Web Development': 'Utengenezaji wa Wavuti',
            'AI & Machine Learning': 'AI na Kujifunza kwa Mashine',
            'Building Better Monitoring Systems for Development Projects':
                'Kujenga Mifumo Bora ya Ufuatiliaji kwa Miradi ya Maendeleo',
            'How structured data, progress tracking, and clear reporting can help organizations make better project decisions.':
                'Jinsi data iliyopangwa, ufuatiliaji wa maendeleo, na ripoti wazi zinavyoweza kusaidia mashirika kufanya maamuzi bora ya miradi.',
            'Using AI to Detect Fake Reviews': 'Matumizi ya AI Kugundua Mapitio ya Uongo',
            'A practical look at how natural language processing can support more trustworthy review and feedback platforms.':
                'Mtazamo wa vitendo wa jinsi usindikaji wa lugha asilia unavyoweza kusaidia mifumo ya mapitio na maoni yenye uaminifu zaidi.',
            'Making Campus Events Easier to Discover': 'Kufanya Matukio ya Chuo Kiwikoe Kubainika kwa Urahisi',
            'Why a focused event platform can improve communication, registration, and participation across a campus community.':
                'Kwa nini jukwaa la matukio lililolengwa linaweza kuboresha mawasiliano, usajili, na ushiriki katika jamii ya chuo.',

            // Accomplishments
            'Accomplishments': 'Mafanikio',
            '— Completed web development internship projects.': '— Alikamilisha miradi ya mafunzo ya utengenezaji wa wavuti.',
            '— Built a monitoring system used by a development organization.': '— Alijenga mfumo wa ufuatiliaji unaotumiwa na shirika la maendeleo.',
            '— Full-stack AI project for fake review detection.': '— Mradi wa AI wa mifumo kamili wa kugundua mapitio ya uongo.',
            '— Campus event platform for discovery and registration.': '— Jukwaa la matukio ya chuo kwa ugunduzi na usajili.',
            '— Experience at city council, NGO, and referral hospital.': '— Uzoefu katika halmashauri ya jiji, NGO, na hospitali ya rufaa.',
            '— Active GitHub profile with public repositories.': '— Wasifu wa GitHub wenye shughuli na hifadhidata za umma.',

            // FAQ
            'Frequently Asked Questions': 'Maswali Yanayoulizwa Mara kwa Mara',
            "Quick answers about working with me. Can't find what you're looking for? Reach out — I usually reply within 24 hours.":
                'Majibu ya haraka kuhusu kufanya kazi nami. Hujapata unachotafuta? Wasiliana nami — huwa najibu ndani ya saa 24.',
            'Ask a question': 'Uliza swali',
            'What services do you offer?': 'Unatoa huduma gani?',
            'Full-stack web development (PHP, JavaScript, Python), REST APIs, database design, IT support, networking, and AI-powered applications. I also take on monitoring systems and internal tools for organizations.':
                'Utengenezaji wa wavuti wa mifumo kamili (PHP, JavaScript, Python), REST APIs, ubunifu wa hifadhidata, msaada wa TEHAMA, mitandao, na programu za AI. Pia huchukua mifumo ya ufuatiliaji na zana za ndani kwa mashirika.',
            'Do you work remotely?': 'Je, hufanya kazi kwa mbali?',
            "Yes — I work remotely with clients and teams anywhere. I'm based in Dar es Salaam, Tanzania (UTC+3) and flexible with overlapping hours for international collaboration.":
                'Ndiyo — hufanya kazi kwa mbali na wateja na timu popote. Niko Dar es Salaam, Tanzania (UTC+3) na nina flexibility ya masaa yanayolingana kwa ushirikiano wa kimataifa.',
            'What is your typical project timeline?': 'Muda wa kawaida wa mradi ni upi?',
            "It depends on scope. Small websites take 1–3 weeks, full-stack applications 4–12 weeks. I share a clear milestone plan before starting so you always know what's next.":
                'Inategemea wigo. Tovuti ndogo huchukua wiki 1–3, programu za mifumo kamili wiki 4–12. Nashiriki mpango wazi wa hatua kabla ya kuanza ili ujue kila kinachofuata.',
            'How do we start working together?': 'Tunawezaje kuanza kufanya kazi pamoja?',
            "Send me a message through the contact form or email with your project idea. We'll schedule a short call to discuss requirements, then I send a proposal with timeline and pricing.":
                'Nitumie ujumbe kupitia fomu ya mawasiliano au barua pepe na wazo la mradi wako. Tutapanga simu fupi kujadili mahitaji, kisha nitakutumia pendekezo na muda na bei.',
            'Do you provide ongoing maintenance?': 'Je, hutoa matengenezo endelevu?',
            'Yes. I offer maintenance and support packages for hosting, bug fixes, security updates, and small feature additions after launch.':
                'Ndiyo. Ninatoa vifurushi vya matengenezo na msaada kwa uandikishaji, marekebisho ya hitilafu, masasisho ya usalama, na nyongeza ndogo baada ya uzinduzi.',

            // Contact
            "Have a project in mind or looking for a dedicated IT professional? Let's connect and build something impactful.":
                'Una mradi akilini au unatafuta mtaalamu wa TEHAMA aliyejitolea? Tuungane na tujenge kitu chenye athari.',
            'Start a Conversation': 'Anza Mazungumzo',
            'Chat on WhatsApp': 'Ongea WhatsApp',
            'Send Message': 'Tuma Ujumbe',
            'Your Name': 'Jina Lako', 'Your Email': 'Barua Pepe Yako',
            'Subject': 'Mada', 'Your Message': 'Ujumbe Wako',
            'Sending...': 'Inatuma...',
            'Thank you! Your message has been sent.': 'Asante! Ujumbe wako umetumwa.',
            'Unable to send your message right now. Please try again later.': 'Ujumbe haukutumwa kwa sasa. Tafadhali jaribu tena baadaye.',
            'Please wait a few minutes before sending another message.': 'Tafadhali subiri dakika chache kabla ya kutuma ujumbe mwingine.',
            'Please enter a valid email address.': 'Tafadhali weka barua pepe sahihi.',
            'Please complete every field.': 'Tafadhali jaza sehemu zote.',
            'Please fix the highlighted fields and try again.': 'Tafadhali rekebisha sehemu zilizowekwa alama na ujaribu tena.',
            'Name is required.': 'Jina linahitajika.',
            'Please enter your name (at least 2 characters).': 'Tafadhali weka jina lako (angalau herufi 2).',
            'Subject is required.': 'Mada inahitajika.',
            'Message must be at least 10 characters.': 'Ujumbe lazima uwe na angalau herufi 10.',
            "I'll use your details only to respond to your message.": 'Nitatumia taarifa zako kukujibu kuhusu ujumbe huu pekee.',
            'Currently available for freelance projects, remote roles & collaborations':
                'Inapatikana kwa miradi ya kujitegemea, nafasi za mbali na ushirikiano',
            'Share a few details and I’ll get back to you.': 'Acha maelezo mafupi nami nitakujibu.',
            'START A CONVERSATION': 'ANZISHA MAZUNGUMZO',
            'Send a message': 'Tuma ujumbe',

            // GitHub widget
            'GitHub Projects': 'Miradi ya GitHub',
            'View all on GitHub': 'Tazama yote kwenye GitHub',
            'Loading repositories...': 'Inapakia hifadhidata...',
            'GitHub repositories are unavailable right now. Visit my GitHub profile directly.':
                'Hifadhidata za GitHub hazipatikani kwa sasa. Tembelea wasifu wangu wa GitHub moja kwa moja.',
            'Recent repositories from my GitHub profile': 'Hifadhidata za hivi karibuni kutoka wasifu wangu wa GitHub',

            // Footer
            'IT expert & full stack developer building practical digital solutions.':
                'Mtaalamu wa TEHAMA na msanidi wa mifumo kamili, ninayetengeneza suluhisho za kidijitali.',
            'Quick Links': 'Viungo vya Haraka',
            'All rights reserved.': 'Haki zote zimehifadhiwa.',

            // Misc
            'Portfolio': 'Kazi Zangu',
            'Search projects...': 'Tafuta miradi...',
            'projects shown': 'miradi inaonekana',
            'Read article': 'Soma makala', 'min read': 'dakika za kusoma',
            'All': 'Yote', 'Web Apps': 'Programu za Wavuti', 'APIs': 'APIs',
            'Learning Projects': 'Miradi ya Kujifunza',
            'All Certificates': 'Vyeti Vyote',
            'Details': 'Maelezo', 'Status': 'Hali', 'Technologies': 'Teknolojia',
            'The Problem': 'Tatizo', 'Key Features': 'Vipengele Muhimu', 'My Contribution': 'Mchango Wangu',
            'Live Demo': 'Onyesho la Moja kwa Moja', 'Source Code': 'Msimbo wa Chanzo',
            'View source': 'Tazama msimbo', 'Live site': 'Tovuti mubashara',
            'Project details': 'Maelezo ya mradi',
            'No projects match your search.': 'Hakuna mradi unaolingana na utafutaji wako.',
            'No certificates in this category.': 'Hakuna vyeti katika kategoria hii.',
            'Issued by': 'Imetolewa na', 'View certificate': 'Tazama cheti', 'Download PDF': 'Pakua PDF',
            'Share': 'Shiriki',
            'Location': 'Mahali', 'Phone': 'Simu', 'WhatsApp': 'WhatsApp',
            'LinkedIn': 'LinkedIn', 'GitHub': 'GitHub', 'Email': 'Barua pepe',
            'Iringa, Tanzania': 'Iringa, Tanzania',
            'Open to work': 'Ninatafuta kazi',
            'Web, AI & Systems': 'Wavuti, AI na Mifumo',
            'Problem-first mindset': 'Mtazamo wa kwanza kutatua tatizo',
            'Clean, maintainable code': 'Msimbo safi na endelevu',
            'User-focused solutions': 'Suluhisho zenye mtumiaji katikati',
            'Portrait of Luther Mwinuka': 'Picha ya Luther Mwinuka',
            'Luther Mwinuka portfolio logo': 'Nembo ya portfolio ya Luther Mwinuka',
            'Enable dark mode': 'Washa hali ya giza', 'Enable light mode': 'Washa hali ya mwanga',
            'Toggle color theme': 'Badili mwonekano wa rangi',
            'Switch to Swahili': 'Badili lugha iwe Kiswahili', 'Switch language to English': 'Badili lugha iwe Kiingereza',
            'Open navigation menu': 'Fungua menyu ya urambazaji', 'Close navigation menu': 'Funga menyu ya urambazaji',
            'Open AI Assistant': 'Fungua msaidizi wa kidijitali',
            'Primary navigation': 'Urambazaji mkuu',
            'Page not found': 'Ukurasa haukupatikana',
            'The page you are looking for does not exist or has been moved.': 'Ukurasa unaoutafuta haupo au umehamishwa.',
            'Back to Home': 'Rudi Nyumbani',
            'Currently available for': 'Inapatikana kwa',
            'freelance projects, remote roles & collaborations': 'miradi ya kujitegemea, nafasi za mbali na ushirikiano',
            'In progress': 'Inaendelea', 'Completed': 'Imekamilika'
        }
    };
})();
