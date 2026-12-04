/**
 * SAMPLE NEWS — every article here is marked `isSample: true` and is shown
 * with a visible "Sample content" label. Replace with official PPC news.
 * The articles are written as general guidance and make no factual claims
 * about PPC events, dates, fees or achievements.
 */
import type { NewsArticle } from "./types";

const t = (en: string, so: string) => ({ en, so });

export const newsArticles: NewsArticle[] = [
  {
    slug: "welcome-to-the-new-ppc-website",
    date: "2026-11-24",
    category: "announcement",
    isSample: true,
    image: "/images/hero-students.jpg",
    imageAlt: t("Students working together at computers", "Arday ku wada shaqaynaya kombiyuutarro"),
    title: t("Welcome to the new Puntland Premier College website", "Ku soo dhawoow website-ka cusub ee Puntland Premier College"),
    excerpt: t(
      "A single place to explore faculties, programs and courses, follow college news and reach student services in English and Somali.",
      "Hal meel oo lagu baadho kulliyadaha, barnaamijyada iyo koorsooyinka, lagula socdo wararka kulliyadda laguna gaaro adeegyada ardayda, af-Ingiriisi iyo af-Soomaali.",
    ),
    body: [
      t(
        "This website brings together information about Puntland Premier College for prospective students, current students, families and partners. It is available in English and Somali, and you can switch languages at any time from the navigation bar.",
        "Website-kan wuxuu isku keenayaa macluumaadka ku saabsan Puntland Premier College ee ardayda mustaqbalka, ardayda hadda wax baranaysa, qoysaska iyo la-hawlgalayaasha. Wuxuu ku jiraa af-Ingiriisi iyo af-Soomaali, waxaadna luqadda ka beddeli kartaa mar kasta oo aad doonto adigoo isticmaalaya liiska sare.",
      ),
      t(
        "You can browse faculties and departments, search the programs catalog, explore course descriptions and find step-by-step guidance on how to apply. Links to the student portal and online learning platform are available from every page.",
        "Waxaad baadhi kartaa kulliyadaha iyo waaxyaha, raadin kartaa liiska barnaamijyada, eegi kartaa sharraxaadda koorsooyinka, waxaadna heli kartaa hage tallaabo-tallaabo ah oo ku saabsan sida loo codsado. Xiriirada bogga ardayda iyo waxbarashada onlaynka waxaa laga heli karaa bog kasta.",
      ),
      t(
        "This article is sample content prepared during the website build. It will be replaced by an official announcement from the college.",
        "Maqaalkani waa tusaale la diyaariyay intii lagu jiray dhisidda website-ka. Waxaa beddeli doona ogeysiis rasmi ah oo ka yimaada kulliyadda.",
      ),
    ],
  },
  {
    slug: "how-to-prepare-your-application",
    date: "2026-11-17",
    category: "admissions",
    isSample: true,
    image: "/images/writing.jpg",
    imageAlt: t("A student writing notes at a desk", "Arday miis ku qoraya qoraallo"),
    title: t("How to prepare a strong application", "Sida loo diyaariyo codsi xooggan"),
    excerpt: t(
      "Practical steps for choosing a program, gathering your documents and submitting a complete application.",
      "Tallaabooyin ficil ah oo ku saabsan doorashada barnaamij, ururinta dukumiintiyadaada iyo gudbinta codsi dhammaystiran.",
    ),
    body: [
      t(
        "Start by exploring the programs catalog and reading the description of each program that interests you. Consider your strengths, your interests and the kind of career you would like to build.",
        "Ku bilow adigoo baadhaya liiska barnaamijyada oo akhriyaya sharraxaadda barnaamij kasta oo xiisaha kugu abuura. Ka fiirso awoodahaaga, xiisahaaga iyo nooca xirfadda aad doonayso inaad dhisato.",
      ),
      t(
        "Next, gather the documents you are likely to need, such as academic certificates and transcripts and a form of identification. The official list of requirements for each program is published on the Admissions page and confirmed by the Admissions Office.",
        "Marka xigta, soo ururi dukumiintiyada aad u baahan karto, sida shahaadooyinka waxbarashada, natiijooyinka iyo aqoonsi. Liiska rasmiga ah ee shuruudaha barnaamij kasta waxaa lagu daabacaa bogga Diiwaangelinta waxaana xaqiijiya Xafiiska Diiwaangelinta.",
      ),
      t(
        "Finally, check that your details are complete and accurate before you submit. If you have questions at any stage, contact the Admissions Office. This article is sample content and will be replaced with official guidance.",
        "Ugu dambayn, hubi in faahfaahintaadu dhammaystiran tahay oo sax tahay ka hor intaadan gudbin. Haddii aad su'aalo qabto marxalad kasta, la xiriir Xafiiska Diiwaangelinta. Maqaalkani waa tusaale waxaana beddeli doona hage rasmi ah.",
      ),
    ],
  },
  {
    slug: "getting-started-with-online-learning",
    date: "2026-11-10",
    category: "academics",
    isSample: true,
    image: "/images/focused-study.jpg",
    imageAlt: t("A student studying on a laptop", "Arday wax ku baranaya laptop"),
    title: t("Getting started with the student portal and online learning", "Bilowga bogga ardayda iyo waxbarashada onlaynka"),
    excerpt: t(
      "An overview of how students use the PPC student portal and online learning platform alongside classroom study.",
      "Guudmar ku saabsan sida ardaydu u isticmaalaan bogga ardayda PPC iyo madasha waxbarashada onlaynka iyagoo la jaanqaadaya waxbarashada fasalka.",
    ),
    body: [
      t(
        "PPC students use a dedicated academic platform for learning online. From the Student Services page you can reach the student portal, sign in, and open the online learning environment.",
        "Ardayda PPC waxay isticmaalaan madal waxbarasho oo gaar ah si ay wax ugu bartaan onlayn. Bogga Adeegyada Ardayda waxaad ka gaari kartaa bogga ardayda, gali kartaa, oo furi kartaa deegaanka waxbarashada onlaynka.",
      ),
      t(
        "Keep your login details private, check the platform regularly for course materials and announcements, and contact student support if you have trouble accessing your account.",
        "Faahfaahinta galitaankaaga si qarsoodi ah u hay, si joogto ah madasha uga eeg agabka koorsada iyo ogeysiisyada, lana xiriir taageerada ardayda haddii aad dhib ku qabto galitaanka akoonkaaga.",
      ),
      t(
        "This article is sample content and will be replaced with official platform guidance.",
        "Maqaalkani waa tusaale waxaana beddeli doona hage rasmi ah oo ku saabsan madasha.",
      ),
    ],
  },
  {
    slug: "study-habits-for-your-first-semester",
    date: "2026-11-03",
    category: "student-life",
    isSample: true,
    image: "/images/study-group.jpg",
    imageAlt: t("A group of students studying together", "Koox arday ah oo wada wax baranaysa"),
    title: t("Five study habits for a successful first semester", "Shan caadooyin waxbarasho oo loogu talagalay semester koowaad oo guulaysta"),
    excerpt: t(
      "Simple routines that help new students stay organized, learn effectively and enjoy college life.",
      "Hab-socodyo fudud oo ka caawiya ardayda cusub inay noqdaan kuwo habaysan, wax si wax ku ool ah u barta, kuna raaxaysta nolosha kulliyadda.",
    ),
    body: [
      t(
        "Plan your week. Block out time for classes, independent study and rest, and review your plan every weekend.",
        "Qorshee toddobaadkaaga. U qoondee waqti fasallada, waxbarashada gaarka ah iyo nasashada, dib u eeg qorshahaaga dhammaadka toddobaad kasta.",
      ),
      t(
        "Study actively. Summarize lectures in your own words, test yourself, and form study groups with classmates to discuss difficult topics.",
        "Si firfircoon wax u baro. Ku soo koob casharrada ereyadaada, isku tijaabi, oo la samee kooxo waxbarasho asxaabtaada si aad uga doodaan mawduucyada adag.",
      ),
      t(
        "Ask for help early. Lecturers, academic advisors and classmates are there to support you. This article is sample content.",
        "Caawimaad goor hore weydiiso. Macallimiinta, la-taliyayaasha waxbarashada iyo asxaabtaada ayaa joogta si ay kuu taageeraan. Maqaalkani waa tusaale.",
      ),
    ],
  },
];

/**
 * Only real (non-sample) articles are published. While there are none, the News
 * section is hidden from the menu, home page, footer and sitemap, and /news is a 404.
 */
export const publishedNews = newsArticles.filter((a) => !a.isSample);
export const hasNews = publishedNews.length > 0;

export function getNews() {
  return [...publishedNews].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(slug: string) {
  return publishedNews.find((a) => a.slug === slug);
}
