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
            'View my projects': 'Angalia miradi yangu'
        }
    };
})();
