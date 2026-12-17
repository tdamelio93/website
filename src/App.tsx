import React from 'react';
console.log('App.tsx is loaded');
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Twitter, MapPin, ChevronRight, FileText, Newspaper } from 'lucide-react';
import portraitPhoto from './assets/portrait.jpeg';

// --- Components ---

const Sidebar = () => {
  return (
    <div className="flex flex-col space-y-6 w-full max-w-sm md:max-w-none md:w-80 lg:w-88 shrink-0">
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">Tommaso D'Amelio</h2>
      <div className="w-full aspect-square overflow-hidden rounded-md bg-gray-100 shadow-sm border border-gray-200/80">
        <img
          src={portraitPhoto}
          alt="Tommaso D'Amelio"
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div className="space-y-3 text-sm text-gray-600">
        <div className="flex items-center gap-2.5">
          <MapPin size={17} className="shrink-0 text-gray-500" />
          <span>Brussels, Belgium</span>
        </div>
        <a href="mailto:tommaso.damelio@ulb.be" className="flex items-center gap-2.5 hover:text-black transition-colors">
          <Mail size={17} className="shrink-0 text-gray-500" />
          <span className="break-all">tommaso.damelio@ulb.be</span>
        </a>
        <a href="https://x.com/AmelioTommaso" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-black transition-colors">
          <Twitter size={17} className="shrink-0 text-gray-500" />
          <span>Twitter</span>
        </a>
      </div>
    </div>
  );
};

const Navbar = () => {
  const location = useLocation();
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Research', path: '/working-papers' },
    { name: 'Presentations', path: '/presentations' },
    { name: 'Teaching', path: '/teaching' },
    { name: 'CV', path: '/cv' },
  ];

  const isActive = (path: string) => {
    if (location.pathname === path) return true;
    if (path === '/presentations' && location.pathname === '/talks') return true;
    return false;
  };

  return (
    <nav className="sticky top-0 z-50 bg-black text-white py-4 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center gap-x-8 gap-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`text-sm font-medium transition-opacity hover:opacity-100 ${
              isActive(item.path) ? 'opacity-100' : 'opacity-60'
            } ${item.name === 'Home' ? 'text-lg mr-4' : ''}`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};

// --- Pages ---

const Home = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-8"
  >
    <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
      <p>
        I am a PhD Candidate in Economics at <a href="https://ecares.ulb.be/" target="_blank" rel="noopener noreferrer" className="underline decoration-gray-300 hover:decoration-black transition-colors">ECARES - Université Libre de Bruxelles</a>, under the supervision of <a href="https://sites.google.com/site/gobbipaula/" target="_blank" rel="noopener noreferrer" className="underline decoration-gray-300 hover:decoration-black transition-colors">Paula Gobbi</a>. In spring 2026 I visited <a href="https://www.bu.edu/econ/" target="_blank" rel="noopener noreferrer" className="underline decoration-gray-300 hover:decoration-black transition-colors">Boston University</a>, where I worked under the supervision of <a href="https://sites.google.com/site/martinfiszbein/" target="_blank" rel="noopener noreferrer" className="underline decoration-gray-300 hover:decoration-black transition-colors">Martin Fiszbein</a>.
      </p>
      <p>
        My research focuses on <strong>Applied Economics</strong>, with a specific interest in <strong>Economic History</strong>. My work explores the interconnections of inheritance practices and demography, in particular migration and fertility, with a focus on the 18<sup>th</sup> and 19<sup>th</sup> century. In my <a href="https://www.dropbox.com/scl/fi/wcby0msi8z77ihtyucvyl/jmp_damelio_nov_2.pdf?rlkey=z8wpwwnhsesy4nlv8oeyals3e&st=pvu0gzrl&dl=0" target="_blank" rel="noopener noreferrer" className="underline decoration-gray-300 hover:decoration-black transition-colors font-medium">Job Market Paper</a>, I show how migrants slowed down the American fertility decline.
      </p>
      <p>
        I have served as a referee for <em>Review of Economics of the Household</em> and <em>Demographic Research</em>.
      </p>
      <p>
        I am on the 2026/27 Job Market!
      </p>
    </div>
  </motion.div>
);

interface PaperItemData {
  title: string;
  isJmp?: boolean;
  coauthors?: React.ReactNode;
  year?: string;
  abstract?: string;
  link?: string;
  newsCoverage?: { label: string; url: string }[];
}

const PaperItem = ({ paper }: { paper: PaperItemData; key?: React.Key }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <li className="group">
      <div className="flex items-start gap-2">
        <ChevronRight size={18} className="mt-1 shrink-0 text-gray-300 group-hover:text-black transition-colors" />
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900">
            {paper.isJmp && (
              <span className="text-blue-600 font-bold mr-2 tracking-wide">[JMP]</span>
            )}
            {paper.title}{paper.coauthors ? <>, {paper.coauthors}</> : ''}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {paper.abstract && (
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="cursor-pointer font-medium text-blue-700 hover:underline"
              >
                Abstract
              </button>
            )}
            {paper.link && (
              <a
                href={paper.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline"
                title="Working Paper"
              >
                <FileText size={14} className="shrink-0" />
                <span>Working paper</span>
              </a>
            )}
            {paper.newsCoverage?.map((item, index) => (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline"
                title={`Media coverage: ${item.label}`}
              >
                <Newspaper size={14} className="shrink-0" />
                <span>Media coverage ({item.label})</span>
              </a>
            ))}
          </div>
          {isOpen && paper.abstract && (
            <p className="mt-2 pl-4 border-l-2 border-gray-100 italic text-sm text-gray-600 leading-relaxed">
              {paper.abstract}
            </p>
          )}
        </div>
      </div>
    </li>
  );
};

const WorkingPapers = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-8"
  >
    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Current projects</h1>
    
    <div className="space-y-12">
      <section>
        <ul className="space-y-8">
          {(
            [
              {
                title: "Migration and the Demographic Transition: Evidence from the Nineteenth-Century United States",
                isJmp: true,
                link: "https://www.dropbox.com/scl/fi/wcby0msi8z77ihtyucvyl/jmp_damelio_nov_2.pdf?rlkey=z8wpwwnhsesy4nlv8oeyals3e&st=pvu0gzrl&dl=0",
                abstract: "This paper investigates the role of European migration in shaping the American fertility transition during the nineteenth century. Exploiting institutional changes in Europe, I estimate the causal effect of the arrival of migrants from high-fertility regions on the fertility of native-born Americans. Using genealogical data from Geni.com combined with historical inheritance practices across European regions, I find that counties exposed to migrants from primogeniture areas experienced a marked increase in natives’ fertility, effectively slowing the demographic transition. Exposure to migrants from regions that were already under equal division before the reform, who were not selected on high fertility, has no effect, which speaks against explanations based on local economic conditions. Additional evidence shows that the effect is concentrated in areas with thinner labour markets and low contact between migrants and natives. Taken together, the evidence points to a nativist reaction rather than to the adoption of migrants’ norms or improvements in the marriage market."
              },
              {
                title: "Inheritance and Migration: Evidence from 19th century Italy",
                coauthors: (
                  <>
                    joint with <a href="http://www.thomasbaudin.fr/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 underline decoration-gray-300 underline-offset-2">Thomas Baudin</a>, <a href="https://sites.google.com/site/gobbipaula/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 underline decoration-gray-300 underline-offset-2">Paula Gobbi</a> and <a href="https://www.simone-moriconi.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 underline decoration-gray-300 underline-offset-2">Simone Moriconi</a>
                  </>
                ),
                abstract: "What generates the first migration flows that eventually give rise to mass migration? We argue that inheritance institutions can provide this initial impulse. We study the introduction of the Napoleonic Civil Code in Italy, which imposed equal inheritance and abolished the fedecommesso–a legal institution that preserved family estates intact across generations–across much of Italy after 1805. We combine new data on pre-existing inheritance laws across Italian states, archival records on the family-level use of fedecommesso, and individual-level demographic information from crowdsourced genealogies. Exploiting the introduction of the Civil Code in a difference-in-differences framework, we find that the reform increased outmigration by 19–22 percentage points among nobles, the group primarily affected by entail restrictions. Additional evidence shows that the response was concentrated among former fedecommesso families and non-heirs, consistent with the reform converting entailed wealth into liquid inheritance shares. We show that these early migration flows became an important seed of the large Italian emigration waves of the late nineteenth century."
              },
              {
                title: "Inheritance, Fertility, and Son Preference: Evidence from Pre-Industrial France",
                coauthors: (
                  <>
                    joint with <a href="https://sites.google.com/view/joannehaddad/home" target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 underline decoration-gray-300 underline-offset-2">Joanne Haddad</a> and <a href="https://sites.google.com/georgetown.edu/lamiskattan/home" target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 underline decoration-gray-300 underline-offset-2">Lamis Kattan</a>
                  </>
                ),
                link: "https://www.dropbox.com/scl/fi/mfn9jzwuctrnduxr1q6cr/missing_girls.pdf?rlkey=15kfxnyxc4jj0wvdi320m3gzl&st=hpl81dg2&dl=0",
                abstract: "We examine whether the 1793 reform mandating equal inheritance for sons and daughters altered son preference in pre-industrial France. We link a new GIS of inheritance customs to the Enquête Louis Henry micro data and estimate cohort-by-place difference-in-differences with fixed effects. The reform does not shift the sex ratio at birth, but raises excess female mortality, consistent with post-birth selective neglect. The increase is concentrated at ages 1–18 and is largest where the shock was most binding—partible systems that previously excluded women. Effects are stronger in rural areas and in constraint regions: low caloric suitability (scarcity) and high pastoral suitability (maternal time constraints). Fertility responses also become more son-biased: families have more children when no sons are born, are more likely to continue after a girl, and stop earlier once a son arrives. Finally, girls' literacy declines after the reform, with no comparable decline for boys."
              },
              {
                title: "Illegitimacy in France at the time of the Revolution",
                link: "https://ideas.repec.org/p/eca/wpaper/2013-413186.html#download",
                newsCoverage: [
                  {
                    label: "The Primary",
                    url: "https://theprimary.com/science/2026-12-16/french-revolution-equal-inheritance-illegitimate-births?utm_source=contributor&utm_medium=shared_link&utm_campaign=article_distribution&utm_content=article_link"
                  }
                ],
                abstract: "The French Revolution disrupted local inheritance practices by mandating equal division of assets among all offspring, including illegitimate children—a historically marginalized group. I compare children born before and after the inclusion in 1793 of illegitimate children in the inheritance, across bailliages where the reform had a transformative impact and those where local practices remained unaltered. The analysis employs three novel datasets: one on inheritance rights for out-of-wedlock children in pre-revolutionary France, one built from genealogical sources, and one digitizing a demographic survey on illegitimacy prevalence in 18th–19th century France. My findings reveal that the reform led to a significant decline in illegitimate births by two-thirds."
              }
            ] as PaperItemData[]
          ).map((paper, i) => (
            <PaperItem key={i} paper={paper} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-6">Replications</h2>
        <ul className="space-y-8">
          {(
            [
              {
                title: "Reproducibility, Robustness, and Randomization: Evidence from 274 Social Science Articles",
                coauthors: "joint with Nikolai Cook, Derek Mikola, Juan P. Aparicio, Lenka Fiala, Ghina Abdul Baki, Abel Brodeur, et al. (I4R Discussion Paper Series No. 364)",
                link: "https://www.econstor.eu/bitstream/10419/345384/1/I4R-DP364.pdf"
              }
            ] as PaperItemData[]
          ).map((paper, i) => (
            <PaperItem key={i} paper={paper} />
          ))}
        </ul>
      </section>
    </div>
  </motion.div>
);

const Talks = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-8"
  >
    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Presentations</h1>

    <div className="space-y-12">
      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">2026</h2>
        <ul className="space-y-4">
          {[
            "Growth lab breakfast in Brown University",
            "Graduate student Economic history workshop in Harvard University",
            "Development Reading group in Boston University"
          ].map((item, i) => (
            <li key={i} className="flex gap-3 items-start">
              <ChevronRight size={16} className="mt-1 text-gray-300" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">2025</h2>
        <ul className="space-y-4">
          {[
            "Gender, Inheritance and Fertility in Paris Cergy",
            "2025 Winter workshop at University of Namur",
            "15th Annual Conference on \"Immigration in OECD Countries\" in OECD",
            "Christmas workshop in ECARES",
            "4th IESEG Migration and Family Workshop in Paris IESEG (poster)",
            "2nd Conference of Young Demographers in Karlov University of Prague",
            "Household Economics PhD workshop in KU Leuven"
          ].map((item, i) => (
            <li key={i} className="flex gap-3 items-start">
              <ChevronRight size={16} className="mt-1 text-gray-300" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">2024</h2>
        <ul className="space-y-4">
          {[
            "London School of Economics (Use of Genealogical Sources in Economic History)",
            "University of Manchester (Legal and institutional origins of economic development)",
            "UCL Louvain la Neuve (Institutions, human capital, and long-term development)"
          ].map((item, i) => (
            <li key={i} className="flex gap-3 items-start">
              <ChevronRight size={16} className="mt-1 text-gray-300" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">2023</h2>
        <ul className="space-y-4">
          {[
            "48th Spanish Economic Association Simposium, Salamanca",
            "13th Ifo Workshop on Regional Economics, Ifo Dresden",
            "2nd NSE PhD and Postdoc Workshop, Naples School of Economics",
            "2nd IESEG Migration and Family Workshop, Paris IESEG",
            "Household Economics PhD workshop, KU Leuven"
          ].map((item, i) => (
            <li key={i} className="flex gap-3 items-start">
              <ChevronRight size={16} className="mt-1 text-gray-300" />
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  </motion.div>
);

const Teaching = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-8"
  >
    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Teaching </h1>
    <div className="space-y-12">
      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Teaching Assistant</h2>
        <ul className="space-y-6">
          {[
            {
              period: "2023 - 2025",
              course: "Graduate Econometrics 2",
              institution: <a href="https://ecares.ulb.be/" target="_blank" rel="noopener noreferrer" className="hover:underline">Université Libre de Bruxelles</a>,
              professor: <a href="https://sites.google.com/site/gobbipaula/" target="_blank" rel="noopener noreferrer" className="hover:underline">Paula Gobbi</a>
            },
            {
              period: "2020 - 2021",
              course: "Principle of Economics, International Trade, Political Economy",
              institution: "Universidad Carlos III de Madrid",
              professor: "Antonio Romero-Medina, Antoine Loeper and Luisa Fuester"
            },
          ].map((item, i) => (
            <li key={i} className="flex gap-4">
              <span className="font-mono text-gray-400 w-24 shrink-0">{item.period}</span>
              <div>
                <p className="font-medium text-gray-900">{item.course}</p>
                <p className="text-sm text-gray-500">
                  {item.institution}
                  {item.professor && (
                    <> (Prof. {item.professor})</>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  </motion.div>
);

const CV = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-8"
  >
    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Curriculum Vitae</h1>
    <div className="p-8 border-2 border-dashed border-gray-200 rounded-lg text-center space-y-4">
      <p className="text-gray-600">
        You can view or download my full Curriculum Vitae by clicking the button below.
      </p>
      <a
        href="https://www.dropbox.com/scl/fi/0xk25h0x56ixr4iu1nkxp/cv_damelio.pdf?rlkey=fmpipxrbnvyvfb5keq13c20qc&st=8gxpul67&dl=0"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors"
      >
        <span>Download CV (PDF)</span>
        <ChevronRight size={18} />
      </a>
    </div>
  </motion.div>
);

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-white font-sans selection:bg-gray-100">
    <Navbar />
    <main className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20">
      <div className="flex flex-col md:flex-row gap-10 md:gap-14 lg:gap-16">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {children}
          </AnimatePresence>
        </div>
      </div>
    </main>
  </div>
);

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/working-papers" element={<WorkingPapers />} />
          <Route path="/presentations" element={<Talks />} />
          <Route path="/talks" element={<Navigate to="/presentations" replace />} />
          <Route path="/teaching" element={<Teaching />} />
          <Route path="/cv" element={<CV />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}
