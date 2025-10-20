import { db } from '@/db';
import { blogPosts } from '@/db/schema';

async function main() {
    const sampleBlogPosts = [
        {
            title: 'Méthodologie de recherche quantitative : Guide complet',
            slug: 'methodologie-recherche-quantitative-guide-complet',
            category: 'Méthodologie',
            description: 'Découvrez les principes fondamentaux de la recherche quantitative et comment structurer votre étude',
            content: `La recherche quantitative constitue l'un des piliers fondamentaux de la méthodologie scientifique moderne. Cette approche systématique permet aux chercheurs de collecter, analyser et interpréter des données numériques afin de tester des hypothèses et établir des relations statistiques significatives.

Les étapes essentielles d'une recherche quantitative commencent par la formulation d'une problématique claire et précise. Cette phase initiale est cruciale car elle détermine l'orientation de toute l'étude. Ensuite, le chercheur doit élaborer un cadre théorique solide, s'appuyant sur une revue de littérature exhaustive qui permet de situer la recherche dans le contexte scientifique existant.

La conception de l'instrument de mesure représente une étape délicate nécessitant rigueur et validation. Que ce soit un questionnaire, une grille d'observation ou un test standardisé, l'instrument doit garantir la fiabilité et la validité des données collectées. Les chercheurs doivent également définir leur échantillon avec soin, en utilisant des techniques d'échantillonnage probabiliste ou non probabiliste selon les objectifs de l'étude.

L'analyse statistique des données nécessite une maîtrise des outils appropriés et une compréhension approfondie des tests statistiques. Les logiciels comme SPSS, R ou Python facilitent ces analyses complexes.`,
            readTime: '8 min',
            published: true,
            publishedDate: new Date('2024-01-15').toISOString(),
            createdAt: new Date('2024-01-15').toISOString(),
            updatedAt: new Date('2024-01-15').toISOString(),
        },
        {
            title: 'Analyse statistique avec SPSS pour débutants',
            slug: 'analyse-statistique-spss-debutants',
            category: 'Analyse de données',
            description: 'Apprenez à utiliser SPSS pour analyser vos données de recherche efficacement',
            content: `SPSS (Statistical Package for the Social Sciences) demeure l'un des logiciels d'analyse statistique les plus utilisés dans le milieu académique et professionnel. Ce guide complet vous accompagne dans vos premiers pas avec cet outil puissant.

L'interface de SPSS se compose de deux fenêtres principales : l'éditeur de données et la fenêtre de résultats. L'éditeur de données ressemble à un tableur classique où chaque ligne représente un cas (participant, observation) et chaque colonne une variable. Il est essentiel de bien structurer vos données dès le départ en définissant correctement les propriétés des variables : type (numérique, texte), niveau de mesure (nominal, ordinal, échelle), et étiquettes de valeurs.

Les analyses descriptives constituent le point de départ de toute exploration statistique. SPSS permet de générer rapidement des tableaux de fréquences, des mesures de tendance centrale (moyenne, médiane, mode) et de dispersion (écart-type, variance). Les graphiques intégrés offrent une visualisation immédiate des distributions et facilitent la détection d'éventuelles valeurs aberrantes.

Pour les analyses inférentielles, SPSS propose une large gamme de tests : tests t pour comparer des moyennes, ANOVA pour les comparaisons multiples, corrélations de Pearson ou Spearman, régressions linéaires et logistiques. Chaque test s'accompagne d'options permettant d'adapter l'analyse aux spécificités de vos données.`,
            readTime: '10 min',
            published: true,
            publishedDate: new Date('2024-01-20').toISOString(),
            createdAt: new Date('2024-01-20').toISOString(),
            updatedAt: new Date('2024-01-20').toISOString(),
        },
        {
            title: 'Rédaction d\'un mémoire de Master : Conseils pratiques',
            slug: 'redaction-memoire-master-conseils-pratiques',
            category: 'Rédaction académique',
            description: 'Guide complet pour structurer et rédiger votre mémoire de Master',
            content: `La rédaction d'un mémoire de Master représente un jalon académique majeur qui exige méthode, rigueur et persévérance. Ce guide vous accompagne à travers les différentes étapes de ce processus complexe.

La structure classique d'un mémoire comprend plusieurs sections essentielles. L'introduction doit captiver le lecteur tout en présentant clairement la problématique, les objectifs et l'intérêt de la recherche. Elle contextualise le sujet et annonce le plan du mémoire. Le cadre théorique et la revue de littérature constituent le socle de votre recherche. Cette section doit démontrer votre maîtrise des théories pertinentes et votre connaissance approfondie des travaux antérieurs dans votre domaine.

La méthodologie détaille avec précision votre approche de recherche, vos choix méthodologiques, les techniques de collecte et d'analyse des données. Cette section doit être suffisamment détaillée pour permettre la réplication de votre étude. Les résultats sont présentés de manière objective, souvent à l'aide de tableaux, graphiques et statistiques descriptives. Il est crucial de distinguer les résultats bruts de leur interprétation.

La discussion analyse et interprète les résultats en les confrontant à la littérature existante. C'est là que vous démontrez votre capacité d'analyse critique et votre contribution originale à la connaissance. La conclusion synthétise les apports de votre recherche, reconnaît ses limites et propose des pistes pour des recherches futures.`,
            readTime: '12 min',
            published: true,
            publishedDate: new Date('2024-02-01').toISOString(),
            createdAt: new Date('2024-02-01').toISOString(),
            updatedAt: new Date('2024-02-01').toISOString(),
        },
        {
            title: 'Revue de littérature : Méthodologie et bonnes pratiques',
            slug: 'revue-litterature-methodologie-bonnes-pratiques',
            category: 'Méthodologie',
            description: 'Comment réaliser une revue de littérature systématique pour votre thèse',
            content: `La revue de littérature constitue une étape fondamentale de toute recherche académique. Elle permet de cartographier l'état des connaissances sur un sujet, d'identifier les lacunes et de positionner sa propre recherche dans le paysage scientifique existant.

Une revue systématique commence par la définition précise de la question de recherche et des critères d'inclusion et d'exclusion des études. La recherche documentaire doit être exhaustive et méthodique, utilisant plusieurs bases de données académiques telles que Google Scholar, PubMed, Web of Science, ou Scopus. Il est recommandé de documenter soigneusement sa stratégie de recherche, incluant les mots-clés, les opérateurs booléens utilisés et les filtres appliqués.

La sélection des articles suit généralement un processus en plusieurs étapes : lecture des titres, analyse des résumés, puis lecture intégrale des textes retenus. L'utilisation d'outils de gestion bibliographique comme Zotero, Mendeley ou EndNote facilite considérablement l'organisation et le suivi des références. Ces logiciels permettent également d'annoter les documents et de générer automatiquement des bibliographies conformes aux normes de citation.

L'analyse critique de la littérature nécessite d'évaluer la qualité méthodologique des études, leur pertinence et leur contribution. Il ne s'agit pas simplement de résumer les travaux existants, mais de les synthétiser de manière critique en identifiant les convergences, divergences et débats théoriques.`,
            readTime: '9 min',
            published: true,
            publishedDate: new Date('2024-02-10').toISOString(),
            createdAt: new Date('2024-02-10').toISOString(),
            updatedAt: new Date('2024-02-10').toISOString(),
        },
        {
            title: 'NVivo pour l\'analyse qualitative : Tutorial complet',
            slug: 'nvivo-analyse-qualitative-tutorial-complet',
            category: 'Analyse de données',
            description: 'Maîtrisez NVivo pour analyser vos données qualitatives de recherche',
            content: `NVivo est un logiciel d'analyse qualitative assistée par ordinateur (CAQDAS) qui révolutionne le traitement des données qualitatives. Ce guide pratique vous initie aux fonctionnalités essentielles de cet outil puissant.

La première étape consiste à créer un projet et importer vos données. NVivo accepte une grande variété de formats : entretiens transcrits (Word, PDF), vidéos, audio, images, articles de presse, posts sur les réseaux sociaux et même des données issues de questionnaires. L'organisation des données dans des dossiers thématiques facilite la navigation et la gestion du corpus.

Le codage représente le cœur de l'analyse qualitative avec NVivo. Les nœuds (codes) peuvent être créés de manière inductive (émergeant des données) ou déductive (basés sur un cadre théorique préexistant). NVivo permet plusieurs niveaux de codage : codage ouvert initial, puis codage axial regroupant les codes en catégories plus larges. La fonction de codage automatique peut accélérer le processus pour certains types de données, bien qu'une vérification manuelle reste indispensable.

Les requêtes et visualisations offertes par NVivo enrichissent considérablement l'analyse. Les requêtes de codage permettent d'explorer les intersections entre codes, d'identifier les patterns récurrents et de tester des hypothèses émergentes. Les matrices de codage visualisent la distribution des thèmes selon différentes variables sociodémographiques. Les cartes conceptuelles aident à modéliser les relations entre concepts et à développer une théorie substantive.`,
            readTime: '11 min',
            published: true,
            publishedDate: new Date('2024-02-18').toISOString(),
            createdAt: new Date('2024-02-18').toISOString(),
            updatedAt: new Date('2024-02-18').toISOString(),
        },
        {
            title: 'Normes APA 7ème édition : Guide de citation',
            slug: 'normes-apa-7eme-edition-guide-citation',
            category: 'Rédaction académique',
            description: 'Tout ce que vous devez savoir sur les citations selon les normes APA',
            content: `Les normes APA (American Psychological Association) constituent l'un des styles de citation les plus répandus dans les sciences humaines et sociales. La 7ème édition, publiée en 2020, apporte plusieurs modifications importantes qu'il convient de maîtriser.

Les citations dans le texte suivent le système auteur-date. Pour une citation textuelle courte (moins de 40 mots), on utilise des guillemets avec la référence entre parenthèses : (Dupont, 2023, p. 15). Les citations longues (40 mots ou plus) sont présentées en retrait, sans guillemets, avec la référence à la fin. Lorsqu'une source compte deux auteurs, on les cite tous les deux à chaque occurrence. Pour trois auteurs ou plus, seul le premier est mentionné suivi de "et al." dès la première citation.

La liste de références bibliographiques en fin de document présente toutes les sources citées, classées alphabétiquement par nom d'auteur. Chaque type de document suit un format spécifique. Pour un article de revue : Auteur, A. A., & Auteur, B. B. (année). Titre de l'article. Titre de la Revue, volume(numéro), pages. DOI ou URL. Les titres de livres et de revues sont en italique, contrairement aux titres d'articles.

La 7ème édition simplifie plusieurs aspects : utilisation d'un seul espace après la ponctuation, possibilité d'utiliser jusqu'à 20 auteurs dans la référence bibliographique avant d'utiliser des points de suspension, et inclusion systématique du DOI ou de l'URL pour les sources en ligne.`,
            readTime: '7 min',
            published: true,
            publishedDate: new Date('2024-02-25').toISOString(),
            createdAt: new Date('2024-02-25').toISOString(),
            updatedAt: new Date('2024-02-25').toISOString(),
        },
        {
            title: 'Méthodes mixtes en recherche : Quand et comment les utiliser',
            slug: 'methodes-mixtes-recherche-quand-comment-utiliser',
            category: 'Méthodologie',
            description: 'Combinez approches qualitatives et quantitatives pour enrichir votre recherche',
            content: `Les méthodes mixtes représentent une approche méthodologique qui combine stratégiquement les méthodes quantitatives et qualitatives au sein d'une même étude. Cette intégration permet d'obtenir une compréhension plus complète et nuancée des phénomènes complexes.

Il existe trois principaux designs de méthodes mixtes. Le design séquentiel exploratoire commence par une phase qualitative (entretiens, observations) dont les résultats informent la construction d'un instrument quantitatif (questionnaire). Ce design est particulièrement utile lorsqu'on explore un domaine peu étudié ou qu'on souhaite développer un nouvel outil de mesure. Le design séquentiel explicatif procède inversement : une phase quantitative initiale identifie des patterns statistiques qui sont ensuite approfondis par une investigation qualitative pour comprendre les mécanismes sous-jacents.

Le design convergent parallèle collecte simultanément des données quantitatives et qualitatives, les analyse séparément, puis intègre les résultats lors de l'interprétation. Cette approche permet de trianguler les résultats et d'identifier les convergences ou divergences entre les deux types de données. L'intégration constitue l'élément crucial qui distingue les méthodes mixtes d'une simple juxtaposition de méthodes.

Les défis méthodologiques incluent la nécessité de compétences dans les deux paradigmes, la gestion de données volumineuses et hétérogènes, et la résolution des éventuelles contradictions entre résultats quantitatifs et qualitatifs. Cependant, bien menées, les méthodes mixtes offrent une richesse d'analyse inégalée.`,
            readTime: '10 min',
            published: true,
            publishedDate: new Date('2024-03-05').toISOString(),
            createdAt: new Date('2024-03-05').toISOString(),
            updatedAt: new Date('2024-03-05').toISOString(),
        },
        {
            title: 'Collecte de données par questionnaire : Meilleures pratiques',
            slug: 'collecte-donnees-questionnaire-meilleures-pratiques',
            category: 'Méthodologie',
            description: 'Concevez des questionnaires efficaces pour votre recherche quantitative',
            content: `La conception d'un questionnaire de recherche requiert une attention méticuleuse aux détails et une compréhension approfondie des principes psychométriques. Un questionnaire bien conçu garantit des données fiables et valides.

La structure du questionnaire commence par une introduction claire expliquant l'objectif de l'étude, la durée estimée, les considérations éthiques et la garantie de confidentialité. Les questions doivent suivre un ordre logique, débutant par des questions générales et simples pour mettre le répondant à l'aise, avant d'aborder des sujets plus spécifiques ou sensibles. Les questions sociodémographiques sont généralement placées en fin de questionnaire.

La formulation des questions nécessite une précision linguistique rigoureuse. Les questions doivent être courtes, claires et univoques, évitant le jargon technique, les doubles négations et les questions doubles. Chaque question ne doit cibler qu'une seule dimension. Les échelles de mesure doivent être appropriées : échelles de Likert pour mesurer les attitudes (généralement à 5 ou 7 points), échelles d'évaluation pour la fréquence ou l'intensité, questions à choix multiples pour les variables catégorielles.

Le prétest du questionnaire auprès d'un petit échantillon représentatif est une étape cruciale souvent négligée. Il permet d'identifier les questions ambiguës, d'estimer la durée réelle de complétion et de vérifier la compréhension des instructions. L'analyse de la cohérence interne des échelles (alpha de Cronbach) valide la fiabilité de l'instrument.`,
            readTime: '8 min',
            published: true,
            publishedDate: new Date('2024-03-12').toISOString(),
            createdAt: new Date('2024-03-12').toISOString(),
            updatedAt: new Date('2024-03-12').toISOString(),
        },
        {
            title: 'Excel pour chercheurs : Fonctions statistiques essentielles',
            slug: 'excel-chercheurs-fonctions-statistiques-essentielles',
            category: 'Analyse de données',
            description: 'Utilisez Excel pour vos analyses statistiques de base',
            content: `Microsoft Excel, bien que souvent sous-estimé, demeure un outil puissant pour les analyses statistiques de base. Sa disponibilité universelle et son interface intuitive en font un allié précieux pour les chercheurs.

Les fonctions statistiques descriptives constituent le fondement de toute analyse. La fonction MOYENNE() calcule la moyenne arithmétique, tandis que MEDIANE() et MODE() identifient respectivement la valeur centrale et la valeur la plus fréquente d'une distribution. Les mesures de dispersion s'obtiennent via ECARTYPE.STANDARD() pour l'écart-type de l'échantillon, et VAR.S() pour la variance. La fonction QUARTILE() permet d'identifier les quartiles et de construire des diagrammes en boîte.

Les tableaux croisés dynamiques représentent l'une des fonctionnalités les plus puissantes d'Excel pour l'analyse de données. Ils permettent de croiser rapidement des variables, de calculer des statistiques par groupe et de détecter des patterns dans les données. L'ajout de graphiques dynamiques facilite la visualisation et la communication des résultats.

Pour les analyses inférentielles simples, l'utilitaire d'analyse offre des tests t (TEST.STUDENT()), des ANOVA à un facteur, des corrélations (COEFFICIENT.CORRELATION()) et des régressions linéaires. La fonction COEFFICIENT.DETERMINATION() calcule le R², mesurant la qualité de l'ajustement d'un modèle de régression. Les fonctions de probabilité permettent de calculer des valeurs p et d'évaluer la significativité statistique des résultats.`,
            readTime: '9 min',
            published: true,
            publishedDate: new Date('2024-03-20').toISOString(),
            createdAt: new Date('2024-03-20').toISOString(),
            updatedAt: new Date('2024-03-20').toISOString(),
        },
        {
            title: 'Soutenance de thèse : Préparation et présentation',
            slug: 'soutenance-these-preparation-presentation',
            category: 'Rédaction académique',
            description: 'Préparez-vous efficacement pour votre soutenance de thèse de doctorat',
            content: `La soutenance de thèse représente l'aboutissement de plusieurs années de recherche doctorale. Cette étape décisive nécessite une préparation minutieuse tant sur le plan du contenu que de la forme.

La préparation commence plusieurs semaines avant la date de soutenance. Il est essentiel de relire intégralement sa thèse pour en maîtriser parfaitement tous les aspects. Anticipez les questions potentielles du jury en identifiant les points sensibles, les limites méthodologiques et les contributions originales de votre recherche. Préparez des réponses structurées et des exemples concrets pour illustrer vos propos.

La présentation orale dure généralement 30 à 45 minutes et doit suivre une structure claire. L'introduction situe rapidement le contexte et annonce la problématique. Évitez de détailler l'ensemble de la revue de littérature ; concentrez-vous sur les éléments théoriques essentiels à la compréhension de votre approche. La méthodologie doit être présentée de manière synthétique, en justifiant vos choix. Les résultats constituent le cœur de la présentation : utilisez des graphiques clairs et des tableaux lisibles.

Le support visuel (PowerPoint ou autre) doit être sobre et professionnel. Privilégiez les schémas, graphiques et mots-clés plutôt que des paragraphes entiers. La règle des 10-20-30 est un bon guide : 10 slides maximum par 10 minutes, police de 30 points minimum. Répétez votre présentation plusieurs fois pour respecter le timing et gagner en fluidité. La gestion du stress passe par une préparation rigoureuse et des techniques de respiration.`,
            readTime: '11 min',
            published: true,
            publishedDate: new Date('2024-03-28').toISOString(),
            createdAt: new Date('2024-03-28').toISOString(),
            updatedAt: new Date('2024-03-28').toISOString(),
        },
    ];

    await db.insert(blogPosts).values(sampleBlogPosts);
    
    console.log('✅ Blog posts seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});