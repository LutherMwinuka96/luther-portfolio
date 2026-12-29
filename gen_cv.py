"""Regenerate certificates/CV.pdf with embedded core fonts so it renders everywhere."""
from fpdf import FPDF

OUT = "certificates/CV.pdf"


class CV(FPDF):
    def header(self):
        pass

    def footer(self):
        self.set_y(-12)
        self.set_font("helvetica", "I", 8)
        self.set_text_color(120, 120, 120)
        self.cell(0, 8, f"Page {self.page_no()}/{{nb}}", align="C")

    def section(self, title):
        self.ln(3)
        self.set_font("helvetica", "B", 12)
        self.set_text_color(30, 60, 120)
        self.cell(0, 7, title.upper(), new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(30, 60, 120)
        self.set_line_width(0.4)
        y = self.get_y()
        self.line(self.l_margin, y, self.w - self.r_margin, y)
        self.ln(1.5)
        self.set_text_color(30, 30, 30)

    def body(self, text, bold_prefix=None):
        self.set_font("helvetica", "", 10)
        self.set_text_color(45, 45, 45)
        if bold_prefix:
            self.set_font("helvetica", "B", 10)
            self.set_text_color(20, 20, 20)
            self.write(5, bold_prefix)
            self.set_font("helvetica", "", 10)
            self.set_text_color(45, 45, 45)
        self.multi_cell(0, 5, text)
        self.ln(0.5)


pdf = CV()
pdf.set_auto_page_break(True, margin=18)
pdf.add_page()
pdf.alias_nb_pages()

# Header
pdf.set_font("helvetica", "B", 22)
pdf.set_text_color(20, 30, 60)
pdf.cell(0, 10, "Luther Elia Mwinuka", new_x="LMARGIN", new_y="NEXT", align="C")
pdf.set_font("helvetica", "", 10)
pdf.set_text_color(60, 60, 60)
pdf.cell(0, 6, "+255 767 630 105  |  mwinukajunior96@gmail.com  |  Dar es Salaam  |  linkedin.com/in/luther-mwinuka-565765304",
         new_x="LMARGIN", new_y="NEXT", align="C")
pdf.ln(2)

# Professional Summary
pdf.section("Professional Summary")
pdf.body(
    "Systems Developer and IT Support Specialist with hands-on experience across 3 organizations "
    "(government, hospital, and non-profit) building web-based systems, managing databases, and "
    "maintaining networks. Skilled in 6 programming languages (PHP, JavaScript, Python, Java, C++, SQL) "
    "and 5 database technologies, with 13 completed professional certifications and 2 industry internships. "
    "Completed a Bachelor of Information Technology (2026) and seeking to grow into a senior Systems "
    "Developer and IT Infrastructure role."
)

# Education
pdf.section("Education")
edu = [
    ("Kampala International University, Dar es Salaam, Tanzania", "2023 - 2026", "Bachelor of Information Technology"),
    ("Iwalanje Secondary School, Mbeya, Tanzania (Advanced Level, ACSEE)", "2021 - 2023", ""),
    ("Kiyowela Secondary School, Iringa, Tanzania (Ordinary Level, CSEE)", "2017 - 2020", ""),
    ("Magunguli Primary School, Iringa, Tanzania", "2010 - 2016", "Certificate of Primary Education"),
]
for inst, dates, qual in edu:
    pdf.set_font("helvetica", "B", 10)
    pdf.set_text_color(20, 20, 20)
    pdf.cell(0, 5.5, f"{inst}  -  {dates}", new_x="LMARGIN", new_y="NEXT")
    if qual:
        pdf.set_font("helvetica", "", 10)
        pdf.set_text_color(45, 45, 45)
        pdf.cell(0, 5, qual, new_x="LMARGIN", new_y="NEXT")

# Projects
pdf.section("Projects")
projects = [
    ("Rural Development Organization Monitoring and Management System (RDOMMS)",
     "https://github.com/LutherMwinuka96/RDOMMS",
     "Developed and maintained the system, providing technical support and managing organizational data. "
     "Improved data collection and reporting processes, troubleshot system issues, and trained users."),
    ("Fake Review Detection System",
     "https://github.com/LutherMwinuka96/Detection-System",
     "Developed and maintained a system that identifies and flags suspicious or fraudulent reviews. "
     "Improved review credibility, data accuracy, and user trust while supporting efficient analysis of review data."),
    ("AI-Powered FAQ Chatbot",
     "https://github.com/LutherMwinuka96/CodeAlpha_ChatbotForFAQs",
     "Developed an AI-powered chatbot to automate responses to frequently asked questions. "
     "Implemented conversational features and interactive user interfaces to improve information accessibility, "
     "automate communication, and enhance user experience."),
    ("Language Translation Tool",
     "https://github.com/LutherMwinuka96/CodeAlpha_LanguageTranslationTool",
     "Developed a web-based language translation application integrating translation APIs to support multilingual communication. "
     "Worked on API integration, data processing, user input handling, and interface development."),
    ("Personal Portfolio Website",
     "https://github.com/LutherMwinuka96/luther-portfolio",
     "Designed and developed a responsive personal portfolio website showcasing technical skills, software "
     "development projects, and professional experience. Focused on responsive design, structured content "
     "presentation, and frontend development."),
]
for name, url, desc in projects:
    pdf.set_font("helvetica", "B", 10)
    pdf.set_text_color(20, 20, 20)
    pdf.multi_cell(0, 5.5, name)
    pdf.set_font("helvetica", "", 9)
    pdf.set_text_color(30, 90, 160)
    pdf.cell(0, 5, url, new_x="LMARGIN", new_y="NEXT", link=url)
    pdf.set_font("helvetica", "", 10)
    pdf.set_text_color(45, 45, 45)
    pdf.multi_cell(0, 5, desc)
    pdf.ln(1)

# Key Accomplishments
pdf.section("Key Accomplishments")
accomps = [
    "System Development & Implementation: Built and implemented web-based and desktop applications using PHP, JavaScript, HTML, CSS, and SQL, improving automation and operational efficiency.",
    "Database Management & Optimization: Designed, managed, and optimized relational databases across 5 technologies (MySQL, PostgreSQL, SQL Server, SQLite, NoSQL), ensuring data integrity, security, and reliable backups.",
    "IT Infrastructure & Network Management: Configured, maintained, and troubleshot networks, servers, and internet connectivity across 3 organizations to minimize downtime.",
    "Technical Support & Troubleshooting: Delivered end-to-end support across 6 areas (hardware, software, operating systems, networks, printers, information systems) in 3 organizations over 3 years.",
    "System Integration & Data Management: Delivered 2 production systems (RDOMMS and a Fake Review Detection System) integrating databases with data storage, retrieval, and reporting.",
    "IT Training & User Support: Trained users in 4 areas: software applications, databases, information systems, and cybersecurity awareness.",
]
for a in accomps:
    pdf.body(a)

# Experience
pdf.section("Experience and Field Training")
exp = [
    ("ICT Technical Support Desk - Nov 2023 - Present", "Rural Development Organization, Iringa, Tanzania",
     "Resolve system, hardware, and software issues for staff as the ICT support desk. Built and maintain RDOMMS, "
     "the organization's monitoring and management system, for 3 years, covering data collection, reporting, and user training."),
    ("IT Support Officer - Jun - Nov 2025", "Mbeya City Council, Mbeya, Tanzania",
     "Maintained computer systems and networks and resolved hardware and software issues over a 6-month assignment. "
     "Provided technical support to staff while managing data and digital systems to keep operations running without interruption. "
     "Improved the efficiency, reliability, and accessibility of ICT services through systematic improvements."),
    ("IT Consultant - Jun - Nov 2024", "Mbeya Zonal Referral Hospital, Mbeya, Tanzania",
     "Supported computer systems and networks, troubleshooting hardware and software issues to ensure operational continuity "
     "over a 6-month engagement. Supported hospital information systems, managed data backups, and trained staff on IT tools. "
     "Improved IT infrastructure, system reliability, and security."),
]
for title, org, desc in exp:
    pdf.set_font("helvetica", "B", 10)
    pdf.set_text_color(20, 20, 20)
    pdf.cell(0, 5.5, title, new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("helvetica", "I", 10)
    pdf.set_text_color(60, 60, 60)
    pdf.cell(0, 5, org, new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("helvetica", "", 10)
    pdf.set_text_color(45, 45, 45)
    pdf.multi_cell(0, 5, desc)
    pdf.ln(1)

# Skills
pdf.section("Skills")
skills = [
    ("Programming:", "PHP, JavaScript, Python, Java, C++, HTML and CSS, SQL"),
    ("Frameworks & Libraries:", "React.js, Laravel, Bootstrap"),
    ("Databases:", "MySQL, PostgreSQL, SQL Server, NoSQL; Database Design; Backup and Recovery"),
    ("Web Development:", "Backend Development, Responsive Web Design, RESTful APIs"),
    ("Tools & Version Control:", "Git, Visual Studio Code"),
    ("Networking & IT Support:", "Network Hardware and Software Troubleshooting, System Maintenance, Software Installation, Debugging"),
    ("Operating Systems:", "Microsoft Windows Administration"),
    ("System & Security:", "System Design and Development, Cybersecurity, Application Development, System Integration, Data Backup"),
    ("User Support:", "IT Training, Technical Support, Microsoft Excel, Project Management, Microsoft Office, Customer Service, Computer Literacy"),
]
for label, items in skills:
    pdf.set_font("helvetica", "B", 10)
    pdf.set_text_color(20, 20, 20)
    pdf.write(5, label + " ")
    pdf.set_font("helvetica", "", 10)
    pdf.set_text_color(45, 45, 45)
    pdf.multi_cell(0, 5, items)

# Certifications
pdf.section("Certifications")
certs = [
    ("Networking & Programming", [
        "Python Essentials 1 - Cisco Networking Academy",
        "C++ Programming - Sayor.org University",
        "A2 English for Developers (Beta) - freeCodeCamp",
    ]),
    ("Data, Databases & Security", [
        "Data Science Essentials with Python - Cisco Networking Academy",
        "Data Analyst - Simplilearn SkillUp",
        "Introduction to Modern Database Systems - OPSWAT Academy",
        "Introduction to Critical Infrastructure Protection - OPSWAT Academy",
        "Introduction to Cybercrime - Simplilearn SkillUp",
    ]),
    ("AI, Management & Marketing", [
        "Generative AI for Beginners - Simplilearn SkillUp",
        "Project Management 101 - Simplilearn SkillUp",
        "Digital Marketing 101 - Simplilearn SkillUp",
        "Social Media Marketing - HubSpot Academy",
        "Digital Marketing - HubSpot Academy",
    ]),
    ("Internships", [
        "Saiket Systems Internship Certificate - Saiket Systems",
        "CodeAlpha Internship Certificate - CodeAlpha",
    ]),
]
for group, items in certs:
    pdf.set_font("helvetica", "B", 10)
    pdf.set_text_color(20, 20, 20)
    pdf.cell(0, 5.5, group, new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("helvetica", "", 10)
    pdf.set_text_color(45, 45, 45)
    for it in items:
        pdf.cell(5, 5, "- " + it, new_x="LMARGIN", new_y="NEXT")

# Languages
pdf.section("Languages")
pdf.body("English - Native    |    Swahili - Native")

# References
pdf.section("References")
refs = [
    ("Eng. Emmanuel Mwakatunduzi - ICT Officer, Mbeya City Council", "+255 689 861 946  |  tunduz2012@gmail.com"),
    ("Prisca Sanga - ICTO, Mbeya Zonal Referral Hospital", "+255 620 858 416  |  sangaprisca95@gmail.com"),
    ("Godfrey Ochwoto Orwaru - Head of Department, Computing & IT Management, Kampala International University",
     "+255 743 266 891  |  hodcit@kiut.ac.tz"),
]
for name, contact in refs:
    pdf.set_font("helvetica", "B", 10)
    pdf.set_text_color(20, 20, 20)
    pdf.cell(0, 5.5, name, new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("helvetica", "", 10)
    pdf.set_text_color(45, 45, 45)
    pdf.cell(0, 5, contact, new_x="LMARGIN", new_y="NEXT")
    pdf.ln(1)

pdf.output(OUT)
print("Wrote", OUT)

