/**
 * SAMPLE ACADEMIC CATALOG — NOT OFFICIAL PPC DATA.
 *
 * This file exists so the website can be designed, reviewed and tested before
 * the official academic structure is connected. Faculty, department, program
 * and course names, codes and credit hours here are illustrative only.
 *
 * Replace it by connecting the official data source (see src/lib/academics.ts
 * and docs/INTEGRATION.md). Program durations are intentionally omitted
 * because no official figures have been provided.
 *
 * Every page that renders this data shows a "Sample data" notice.
 */
import type { AcademicCatalog, Course, Department, Faculty, Program } from "./types";

const t = (en: string, so: string) => ({ en, so });

const faculties: Faculty[] = [
  {
    slug: "computing-information-technology",
    name: t("Faculty of Computing & Information Technology", "Kulliyadda Kombiyuutarka iyo Teknolojiyadda Macluumaadka"),
    description: t(
      "Programs in computer science and information technology that combine strong theoretical foundations with hands-on practice in software, networks and data.",
      "Barnaamijyo ku saabsan cilmiga kombiyuutarka iyo teknolojiyadda macluumaadka oo isku daraya aasaas aragtiyeed oo adag iyo tababar ficil ah oo ku saabsan barnaamijyada, shabakadaha iyo xogta.",
    ),
    image: "/images/computing.jpg",
  },
  {
    slug: "business-economics",
    name: t("Faculty of Business & Economics", "Kulliyadda Ganacsiga iyo Dhaqaalaha"),
    description: t(
      "Preparing future managers, accountants and entrepreneurs with practical knowledge of management, finance and the regional economy.",
      "Diyaarinta maamulayaasha, xisaabiyayaasha iyo ganacsatada mustaqbalka iyadoo la siinayo aqoon ficil ah oo ku saabsan maamulka, maaliyadda iyo dhaqaalaha gobolka.",
    ),
    image: "/images/collaboration.jpg",
  },
  {
    slug: "health-sciences",
    name: t("Faculty of Health Sciences", "Kulliyadda Cilmiga Caafimaadka"),
    description: t(
      "Educating caring, competent health professionals through classroom learning, laboratory work and supervised practice.",
      "Barbaarinta xirfadlayaal caafimaad oo naxariis leh oo karti leh iyadoo loo marayo waxbarasho fasal, shaqo shaybaar iyo tababar la kormeerayo.",
    ),
    image: "/images/health.jpg",
  },
  {
    slug: "education-social-sciences",
    name: t("Faculty of Education & Social Sciences", "Kulliyadda Waxbarashada iyo Cilmiga Bulshada"),
    description: t(
      "Developing skilled teachers and community leaders who understand people, society and the foundations of good education.",
      "Horumarinta macallimiin xirfad leh iyo hoggaamiyeyaal bulsho oo fahansan dadka, bulshada iyo aasaaska waxbarasho wanaagsan.",
    ),
    image: "/images/lecture.jpg",
  },
];

const departments: Department[] = [
  {
    slug: "computer-science",
    facultySlug: "computing-information-technology",
    name: t("Department of Computer Science", "Waaxda Cilmiga Kombiyuutarka"),
    description: t(
      "Algorithms, programming, software engineering and the mathematics that underpin modern computing.",
      "Algorithms, barnaamij-qoris, injineernimada software-ka iyo xisaabta ay ku dhisan tahay xisaabinta casriga ah.",
    ),
    image: "/images/computing.jpg",
  },
  {
    slug: "information-technology",
    facultySlug: "computing-information-technology",
    name: t("Department of Information Technology", "Waaxda Teknolojiyadda Macluumaadka"),
    description: t(
      "Networks, systems administration, databases and the practical IT skills organizations rely on every day.",
      "Shabakadaha, maamulka nidaamyada, kaydka xogta iyo xirfadaha IT ee ficilka ah ee hay'aduhu maalin walba ku tiirsan yihiin.",
    ),
    image: "/images/technology.jpg",
  },
  {
    slug: "business-administration",
    facultySlug: "business-economics",
    name: t("Department of Business Administration", "Waaxda Maamulka Ganacsiga"),
    description: t(
      "Management, marketing, human resources and entrepreneurship for public, private and non-profit organizations.",
      "Maamulka, suuq-geynta, shaqaalaha iyo ganacsi-abuurka ee hay'adaha dowliga ah, kuwa gaarka ah iyo kuwa aan faa'iido doonka ahayn.",
    ),
    image: "/images/collaboration.jpg",
  },
  {
    slug: "accounting-finance",
    facultySlug: "business-economics",
    name: t("Department of Accounting & Finance", "Waaxda Xisaabaadka iyo Maaliyadda"),
    description: t(
      "Financial accounting, auditing, banking and financial management, including Islamic finance principles.",
      "Xisaabaadka maaliyadeed, hanti-dhowrka, bangiyada iyo maamulka maaliyadda, oo ay ku jiraan mabaadi'da maaliyadda Islaamiga ah.",
    ),
    image: "/images/writing.jpg",
  },
  {
    slug: "nursing",
    facultySlug: "health-sciences",
    name: t("Department of Nursing", "Waaxda Kalkaalinta"),
    description: t(
      "Patient care, clinical skills and professional nursing practice grounded in ethics and compassion.",
      "Daryeelka bukaanka, xirfadaha caafimaadka iyo shaqada kalkaalinta xirfadeed ee ku salaysan anshax iyo naxariis.",
    ),
    image: "/images/health.jpg",
  },
  {
    slug: "public-health",
    facultySlug: "health-sciences",
    name: t("Department of Public Health", "Waaxda Caafimaadka Bulshada"),
    description: t(
      "Disease prevention, community health, nutrition and health systems management.",
      "Ka hortagga cudurrada, caafimaadka bulshada, nafaqada iyo maamulka nidaamyada caafimaadka.",
    ),
    image: "/images/laboratory.jpg",
  },
  {
    slug: "education",
    facultySlug: "education-social-sciences",
    name: t("Department of Education", "Waaxda Waxbarashada"),
    description: t(
      "Teacher preparation, curriculum design, educational psychology and school leadership.",
      "Diyaarinta macallimiinta, naqshadaynta manhajka, cilmi-nafsiga waxbarashada iyo hoggaaminta dugsiyada.",
    ),
    image: "/images/classroom.jpg",
  },
  {
    slug: "social-sciences",
    facultySlug: "education-social-sciences",
    name: t("Department of Social Sciences", "Waaxda Cilmiga Bulshada"),
    description: t(
      "Development studies, sociology and research methods for understanding and improving communities.",
      "Daraasaadka horumarinta, cilmiga bulshada iyo hababka cilmi-baarista si loo fahmo loona horumariyo bulshooyinka.",
    ),
    image: "/images/seminar.jpg",
  },
];

const programs: Program[] = [
  {
    slug: "bsc-computer-science",
    code: "CS-BSC",
    name: t("Bachelor of Science in Computer Science", "Shahaadada Koowaad ee Cilmiga Kombiyuutarka"),
    facultySlug: "computing-information-technology",
    departmentSlug: "computer-science",
    level: "bachelor",
    description: t(
      "A rigorous degree in programming, algorithms, databases and software engineering, preparing graduates to design and build reliable software systems.",
      "Shahaado adag oo ku saabsan barnaamij-qorista, algorithms, kaydka xogta iyo injineernimada software-ka, taas oo ardayda u diyaarisa naqshadaynta iyo dhisidda nidaamyo software oo la isku halleyn karo.",
    ),
    featured: true,
  },
  {
    slug: "diploma-software-development",
    code: "SD-DIP",
    name: t("Diploma in Software Development", "Dibloomada Horumarinta Software-ka"),
    facultySlug: "computing-information-technology",
    departmentSlug: "computer-science",
    level: "diploma",
    description: t(
      "A focused, practical program in web and application development for students who want to build job-ready programming skills.",
      "Barnaamij ficil ah oo diiradda saaraya horumarinta website-yada iyo app-yada, loogu talagalay ardayda doonaysa xirfado barnaamij-qoris oo shaqo-diyaar ah.",
    ),
  },
  {
    slug: "bsc-information-technology",
    code: "IT-BSC",
    name: t("Bachelor of Science in Information Technology", "Shahaadada Koowaad ee Teknolojiyadda Macluumaadka"),
    facultySlug: "computing-information-technology",
    departmentSlug: "information-technology",
    level: "bachelor",
    description: t(
      "Covers networking, systems administration, cybersecurity fundamentals and database management for careers in IT operations and support.",
      "Wuxuu daboolayaa shabakadaha, maamulka nidaamyada, aasaaska amniga internetka iyo maamulka kaydka xogta si loogu diyaargaroobo shaqooyinka IT-ga.",
    ),
    featured: true,
  },
  {
    slug: "certificate-computer-applications",
    code: "CA-CERT",
    name: t("Certificate in Computer Applications", "Shahaadada Codsiyada Kombiyuutarka"),
    facultySlug: "computing-information-technology",
    departmentSlug: "information-technology",
    level: "certificate",
    description: t(
      "An introductory program in essential computer and office productivity skills for study and the workplace.",
      "Barnaamij hordhac ah oo ku saabsan xirfadaha aasaasiga ah ee kombiyuutarka iyo qalabka xafiiska ee waxbarashada iyo goobta shaqada.",
    ),
  },
  {
    slug: "bba-business-administration",
    code: "BA-BBA",
    name: t("Bachelor of Business Administration", "Shahaadada Koowaad ee Maamulka Ganacsiga"),
    facultySlug: "business-economics",
    departmentSlug: "business-administration",
    level: "bachelor",
    description: t(
      "Builds a broad foundation in management, marketing, organizational behavior and strategy, with an emphasis on practical problem solving.",
      "Wuxuu dhisayaa aasaas ballaaran oo ku saabsan maamulka, suuq-geynta, dabeecadda ururrada iyo istaraatiijiyadda, iyadoo xoogga la saarayo xallinta dhibaatooyinka ficilka ah.",
    ),
    featured: true,
  },
  {
    slug: "diploma-business-management",
    code: "BM-DIP",
    name: t("Diploma in Business Management", "Dibloomada Maamulka Ganacsiga"),
    facultySlug: "business-economics",
    departmentSlug: "business-administration",
    level: "diploma",
    description: t(
      "A practical introduction to running and growing a business, covering operations, sales and small-business finance.",
      "Hordhac ficil ah oo ku saabsan maamulidda iyo koritaanka ganacsi, oo daboolaya hawlgallada, iibka iyo maaliyadda ganacsiyada yaryar.",
    ),
  },
  {
    slug: "bsc-accounting-finance",
    code: "AF-BSC",
    name: t("Bachelor of Science in Accounting & Finance", "Shahaadada Koowaad ee Xisaabaadka iyo Maaliyadda"),
    facultySlug: "business-economics",
    departmentSlug: "accounting-finance",
    level: "bachelor",
    description: t(
      "Develops expertise in financial reporting, auditing, taxation and corporate finance, including Islamic banking and finance.",
      "Wuxuu horumariyaa aqoonta warbixinnada maaliyadda, hanti-dhowrka, canshuuraha iyo maaliyadda shirkadaha, oo ay ku jiraan bangiyada iyo maaliyadda Islaamiga ah.",
    ),
    featured: true,
  },
  {
    slug: "bsc-nursing",
    code: "NUR-BSC",
    name: t("Bachelor of Science in Nursing", "Shahaadada Koowaad ee Kalkaalinta"),
    facultySlug: "health-sciences",
    departmentSlug: "nursing",
    level: "bachelor",
    description: t(
      "Combines health sciences with supervised clinical practice to prepare compassionate, skilled professional nurses.",
      "Wuxuu isku daraa cilmiga caafimaadka iyo tababar caafimaad oo la kormeerayo si loo diyaariyo kalkaaliyayaal xirfad leh oo naxariis badan.",
    ),
    featured: true,
  },
  {
    slug: "bsc-public-health",
    code: "PH-BSC",
    name: t("Bachelor of Science in Public Health", "Shahaadada Koowaad ee Caafimaadka Bulshada"),
    facultySlug: "health-sciences",
    departmentSlug: "public-health",
    level: "bachelor",
    description: t(
      "Focuses on epidemiology, health promotion, nutrition and health systems to improve the wellbeing of communities.",
      "Wuxuu diiradda saarayaa cilmiga faafidda cudurrada, horumarinta caafimaadka, nafaqada iyo nidaamyada caafimaadka si loo hagaajiyo caafimaadka bulshooyinka.",
    ),
  },
  {
    slug: "bed-education",
    code: "EDU-BED",
    name: t("Bachelor of Education", "Shahaadada Koowaad ee Waxbarashada"),
    facultySlug: "education-social-sciences",
    departmentSlug: "education",
    level: "bachelor",
    description: t(
      "Prepares effective teachers through study of pedagogy, curriculum and child development, with supervised teaching practice.",
      "Wuxuu diyaariyaa macallimiin waxtar leh iyadoo la barayo cilmiga barista, manhajka iyo koritaanka ilmaha, iyo tababar barid oo la kormeerayo.",
    ),
    featured: true,
  },
  {
    slug: "diploma-teacher-education",
    code: "TE-DIP",
    name: t("Diploma in Teacher Education", "Dibloomada Tababarka Macallimiinta"),
    facultySlug: "education-social-sciences",
    departmentSlug: "education",
    level: "diploma",
    description: t(
      "A practical pathway into teaching that focuses on classroom management, lesson planning and assessment.",
      "Waddo ficil ah oo loo maro macallinnimada, diiradda saaraysa maamulka fasalka, qorsheynta casharrada iyo qiimeynta.",
    ),
  },
  {
    slug: "ba-development-studies",
    code: "DS-BA",
    name: t("Bachelor of Arts in Development Studies", "Shahaadada Koowaad ee Daraasaadka Horumarinta"),
    facultySlug: "education-social-sciences",
    departmentSlug: "social-sciences",
    level: "bachelor",
    description: t(
      "Examines social and economic development, governance and project management, preparing graduates for work with communities and organizations.",
      "Wuxuu baaraa horumarinta bulshada iyo dhaqaalaha, maamulka iyo maareynta mashaariicda, isagoo ardayda u diyaarinaya inay la shaqeeyaan bulshooyinka iyo hay'adaha.",
    ),
  },
];

const courses: Course[] = [
  // Computer Science
  { code: "CS101", year: 1, creditHours: 3, departmentSlug: "computer-science", programSlugs: ["bsc-computer-science", "diploma-software-development"],
    title: t("Introduction to Programming", "Hordhaca Barnaamij-qorista"),
    description: t("Problem solving and programming fundamentals: variables, control flow, functions and basic data structures.", "Xallinta dhibaatooyinka iyo aasaaska barnaamij-qorista: doorsoomayaasha, socodka xakamaynta, functions iyo qaab-dhismeedka xogta aasaasiga ah.") },
  { code: "CS201", year: 2, creditHours: 3, departmentSlug: "computer-science", programSlugs: ["bsc-computer-science"],
    title: t("Data Structures & Algorithms", "Qaab-dhismeedka Xogta iyo Algorithms"),
    description: t("Lists, trees, graphs and hashing, with analysis of algorithm efficiency.", "Liisaska, geedaha, garaafyada iyo hashing, oo lagu daray falanqaynta waxtarka algorithms-ka.") },
  { code: "CS205", year: 2, creditHours: 3, departmentSlug: "computer-science", programSlugs: ["bsc-computer-science", "diploma-software-development"],
    title: t("Web Application Development", "Horumarinta Codsiyada Webka"),
    description: t("Building modern web applications with HTML, CSS, JavaScript and server-side frameworks.", "Dhisidda codsiyada webka casriga ah iyadoo la isticmaalayo HTML, CSS, JavaScript iyo qaab-dhismeedyada server-ka.") },
  { code: "CS310", year: 3, creditHours: 3, departmentSlug: "computer-science", programSlugs: ["bsc-computer-science"],
    title: t("Software Engineering", "Injineernimada Software-ka"),
    description: t("Requirements, design, testing and teamwork practices for building reliable software.", "Shuruudaha, naqshadaynta, tijaabinta iyo hababka wada-shaqaynta ee lagu dhiso software la isku halleyn karo.") },
  { code: "CS410", year: 4, creditHours: 3, departmentSlug: "computer-science", programSlugs: ["bsc-computer-science"],
    title: t("Introduction to Artificial Intelligence", "Hordhaca Sirdoonka Macmalka ah"),
    description: t("Search, reasoning and machine learning techniques and their responsible use.", "Farsamooyinka raadinta, sababaynta iyo barashada mashiinka iyo isticmaalkooda masuuliyadda leh.") },
  // Information Technology
  { code: "IT101", year: 1, creditHours: 3, departmentSlug: "information-technology", programSlugs: ["bsc-information-technology", "certificate-computer-applications"],
    title: t("Computer Fundamentals", "Aasaaska Kombiyuutarka"),
    description: t("Hardware, operating systems, files and essential productivity software.", "Qalabka, nidaamyada hawlgalka, faylasha iyo software-ka aasaasiga ah ee shaqada.") },
  { code: "IT210", year: 2, creditHours: 3, departmentSlug: "information-technology", programSlugs: ["bsc-information-technology"],
    title: t("Computer Networks", "Shabakadaha Kombiyuutarka"),
    description: t("Network models, protocols, addressing and the design of local and wide-area networks.", "Moodooyinka shabakadda, borotokoollada, cinwaannada iyo naqshadaynta shabakadaha maxalliga ah iyo kuwa ballaaran.") },
  { code: "IT220", year: 2, creditHours: 3, departmentSlug: "information-technology", programSlugs: ["bsc-information-technology", "bsc-computer-science"],
    title: t("Database Systems", "Nidaamyada Kaydka Xogta"),
    description: t("Relational modelling, SQL and the design of secure, efficient databases.", "Qaabaynta xiriirka, SQL iyo naqshadaynta kaydad xog oo ammaan ah oo waxtar leh.") },
  { code: "IT330", year: 3, creditHours: 3, departmentSlug: "information-technology", programSlugs: ["bsc-information-technology"],
    title: t("Cybersecurity Fundamentals", "Aasaaska Amniga Internetka"),
    description: t("Threats, defenses, cryptography basics and security policy for organizations.", "Khataraha, difaacyada, aasaaska sir-qoraalka iyo siyaasadda amniga ee hay'adaha.") },
  // Business Administration
  { code: "BA101", year: 1, creditHours: 3, departmentSlug: "business-administration", programSlugs: ["bba-business-administration", "diploma-business-management"],
    title: t("Principles of Management", "Mabaadi'da Maamulka"),
    description: t("Planning, organizing, leading and controlling in modern organizations.", "Qorsheynta, abaabulka, hoggaaminta iyo xakamaynta ururrada casriga ah.") },
  { code: "BA120", year: 1, creditHours: 3, departmentSlug: "business-administration", programSlugs: ["bba-business-administration", "diploma-business-management"],
    title: t("Principles of Marketing", "Mabaadi'da Suuq-geynta"),
    description: t("Understanding customers, markets and how organizations create and communicate value.", "Fahamka macaamiisha, suuqyada iyo sida ururradu u abuuraan una gudbiyaan qiimaha.") },
  { code: "BA240", year: 2, creditHours: 3, departmentSlug: "business-administration", programSlugs: ["bba-business-administration"],
    title: t("Human Resource Management", "Maamulka Shaqaalaha"),
    description: t("Recruitment, development, performance and employee relations.", "Shaqaalaysiinta, horumarinta, waxqabadka iyo xiriirka shaqaalaha.") },
  { code: "BA350", year: 3, creditHours: 3, departmentSlug: "business-administration", programSlugs: ["bba-business-administration"],
    title: t("Entrepreneurship & Innovation", "Ganacsi-abuurka iyo Hal-abuurka"),
    description: t("Identifying opportunities, building business models and launching new ventures.", "Aqoonsiga fursadaha, dhisidda moodooyinka ganacsiga iyo bilaabidda mashaariic cusub.") },
  // Accounting & Finance
  { code: "AF101", year: 1, creditHours: 3, departmentSlug: "accounting-finance", programSlugs: ["bsc-accounting-finance", "bba-business-administration"],
    title: t("Financial Accounting I", "Xisaabaadka Maaliyadda I"),
    description: t("The accounting cycle, financial statements and the principles of bookkeeping.", "Wareegga xisaabaadka, warbixinnada maaliyadda iyo mabaadi'da diiwaan-hayska.") },
  { code: "AF230", year: 2, creditHours: 3, departmentSlug: "accounting-finance", programSlugs: ["bsc-accounting-finance"],
    title: t("Principles of Islamic Finance", "Mabaadi'da Maaliyadda Islaamiga ah"),
    description: t("Sharia-compliant financial contracts, products and institutions.", "Heshiisyada, alaabada iyo hay'adaha maaliyadeed ee waafaqsan Shareecada.") },
  { code: "AF320", year: 3, creditHours: 3, departmentSlug: "accounting-finance", programSlugs: ["bsc-accounting-finance"],
    title: t("Auditing & Assurance", "Hanti-dhowrka iyo Xaqiijinta"),
    description: t("Audit planning, evidence, internal controls and professional ethics.", "Qorsheynta hanti-dhowrka, caddeymaha, xakamaynta gudaha iyo anshaxa xirfadeed.") },
  // Nursing
  { code: "NUR101", year: 1, creditHours: 4, departmentSlug: "nursing", programSlugs: ["bsc-nursing"],
    title: t("Anatomy & Physiology", "Anatomy iyo Physiology"),
    description: t("Structure and function of the human body as a foundation for clinical practice.", "Qaab-dhismeedka iyo shaqada jirka bini'aadamka oo ah aasaaska shaqada caafimaadka.") },
  { code: "NUR210", year: 2, creditHours: 4, departmentSlug: "nursing", programSlugs: ["bsc-nursing"],
    title: t("Fundamentals of Nursing Practice", "Aasaaska Shaqada Kalkaalinta"),
    description: t("Core nursing skills, patient safety, infection control and professional communication.", "Xirfadaha aasaasiga ah ee kalkaalinta, badbaadada bukaanka, xakamaynta caabuqa iyo xiriirka xirfadeed.") },
  { code: "NUR320", year: 3, creditHours: 4, departmentSlug: "nursing", programSlugs: ["bsc-nursing"],
    title: t("Maternal & Child Health Nursing", "Kalkaalinta Caafimaadka Hooyada iyo Ilmaha"),
    description: t("Care for mothers, newborns and children across pregnancy, birth and early childhood.", "Daryeelka hooyooyinka, dhallaanka iyo carruurta inta lagu jiro uurka, dhalashada iyo carruurnimada hore.") },
  // Public Health
  { code: "PH101", year: 1, creditHours: 3, departmentSlug: "public-health", programSlugs: ["bsc-public-health", "bsc-nursing"],
    title: t("Introduction to Public Health", "Hordhaca Caafimaadka Bulshada"),
    description: t("The history, functions and core disciplines of public health.", "Taariikhda, hawlaha iyo laamaha aasaasiga ah ee caafimaadka bulshada.") },
  { code: "PH220", year: 2, creditHours: 3, departmentSlug: "public-health", programSlugs: ["bsc-public-health"],
    title: t("Principles of Epidemiology", "Mabaadi'da Cilmiga Faafidda Cudurrada"),
    description: t("Measuring disease in populations, study design and outbreak investigation.", "Cabbiraadda cudurrada bulshada dhexdeeda, naqshadaynta daraasadaha iyo baaritaanka dillaaca cudurrada.") },
  { code: "PH310", year: 3, creditHours: 3, departmentSlug: "public-health", programSlugs: ["bsc-public-health"],
    title: t("Nutrition & Community Health", "Nafaqada iyo Caafimaadka Bulshada"),
    description: t("Nutrition science and community-based approaches to improving health.", "Cilmiga nafaqada iyo habab bulsho ku salaysan oo lagu horumarinayo caafimaadka.") },
  // Education
  { code: "EDU101", year: 1, creditHours: 3, departmentSlug: "education", programSlugs: ["bed-education", "diploma-teacher-education"],
    title: t("Foundations of Education", "Aasaaska Waxbarashada"),
    description: t("Philosophical, historical and social foundations of teaching and learning.", "Aasaaska falsafadeed, taariikheed iyo bulsheed ee barista iyo barashada.") },
  { code: "EDU210", year: 2, creditHours: 3, departmentSlug: "education", programSlugs: ["bed-education", "diploma-teacher-education"],
    title: t("Educational Psychology", "Cilmi-nafsiga Waxbarashada"),
    description: t("How students learn and develop, and what that means for teaching.", "Sida ardaydu wax u bartaan oo ay u koraan, iyo waxa ay taasi uga dhigan tahay barista.") },
  { code: "EDU320", year: 3, creditHours: 3, departmentSlug: "education", programSlugs: ["bed-education"],
    title: t("Curriculum Design & Assessment", "Naqshadaynta Manhajka iyo Qiimeynta"),
    description: t("Planning learning outcomes, designing lessons and assessing student progress.", "Qorsheynta natiijooyinka waxbarashada, naqshadaynta casharrada iyo qiimeynta horumarka ardayda.") },
  // Social Sciences
  { code: "SS101", year: 1, creditHours: 3, departmentSlug: "social-sciences", programSlugs: ["ba-development-studies"],
    title: t("Introduction to Sociology", "Hordhaca Cilmiga Bulshada"),
    description: t("Society, culture, institutions and social change.", "Bulshada, dhaqanka, hay'adaha iyo isbeddelka bulshada.") },
  { code: "SS230", year: 2, creditHours: 3, departmentSlug: "social-sciences", programSlugs: ["ba-development-studies"],
    title: t("Theories of Development", "Aragtiyaha Horumarinta"),
    description: t("Major theories of economic and social development and their application.", "Aragtiyaha waaweyn ee horumarinta dhaqaalaha iyo bulshada iyo dabaqiddooda.") },
  { code: "SS340", year: 3, creditHours: 3, departmentSlug: "social-sciences", programSlugs: ["ba-development-studies"],
    title: t("Research Methods", "Hababka Cilmi-baarista"),
    description: t("Designing studies and collecting and analyzing qualitative and quantitative data.", "Naqshadaynta daraasadaha iyo ururinta iyo falanqaynta xogta tayada iyo tirada.") },
];

export const sampleCatalog: AcademicCatalog = {
  faculties,
  departments,
  programs,
  courses,
  isSample: true,
  source: "sample",
};
