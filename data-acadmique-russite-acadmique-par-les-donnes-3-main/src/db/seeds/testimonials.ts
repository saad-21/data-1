import { db } from '@/db';
import { testimonials } from '@/db/schema';

async function main() {
    const sampleTestimonials = [
        {
            name: 'Fatima El Amrani',
            title: 'Étudiante en Master 2 Sociologie',
            institution: 'Université Paris 1 Panthéon-Sorbonne',
            content: "Grâce à l'accompagnement de Data Académique, j'ai pu finaliser mon mémoire avec succès. Les conseils méthodologiques m'ont vraiment aidée à structurer ma recherche et à mieux organiser mes idées. L'équipe a su répondre à mes questions avec précision et patience.",
            rating: 5,
            published: true,
            createdAt: new Date('2024-08-15').toISOString(),
        },
        {
            name: 'Pierre Leroy',
            title: 'Doctorant en Économie',
            institution: 'Sciences Po Paris',
            content: "Excellent service d'accompagnement pour l'analyse statistique. J'ai appris à utiliser SPSS efficacement pour mes analyses de données quantitatives. Les explications étaient claires et adaptées à mon niveau. Je recommande sans hésitation pour tous les doctorants qui ont besoin d'un soutien méthodologique rigoureux.",
            rating: 5,
            published: true,
            createdAt: new Date('2024-09-22').toISOString(),
        },
        {
            name: 'Amina Khalil',
            title: 'Étudiante en Licence 3 Psychologie',
            institution: 'Université Lyon 2',
            content: "Les séances d'aide à la rédaction m'ont permis d'améliorer considérablement la qualité de mon mémoire. Je recommande vivement! L'accompagnement personnalisé m'a aidée à surmonter mes difficultés en méthodologie et à gagner en confiance dans mes capacités d'analyse.",
            rating: 4,
            published: true,
            createdAt: new Date('2024-10-05').toISOString(),
        },
        {
            name: 'Lucas Bernard',
            title: 'Master 1 Sciences de l\'Éducation',
            institution: 'Université de Bordeaux',
            content: "L'accompagnement sur NVivo m'a fait gagner énormément de temps dans l'analyse de mes entretiens. Service professionnel et efficace. Les formateurs connaissent parfaitement l'outil et savent transmettre leurs connaissances de manière pédagogique. Un investissement qui vaut vraiment le coup pour les recherches qualitatives.",
            rating: 5,
            published: true,
            createdAt: new Date('2024-09-10').toISOString(),
        },
        {
            name: 'Sarah Cohen',
            title: 'Doctorante en Gestion',
            institution: 'HEC Paris',
            content: "Data Académique m'a accompagnée dans ma revue de littérature systématique. Leur expertise méthodologique est précieuse pour les doctorants. J'ai particulièrement apprécié les conseils sur la sélection des sources et l'organisation de ma bibliographie. Un service indispensable pour réussir sa thèse.",
            rating: 5,
            published: true,
            createdAt: new Date('2024-07-28').toISOString(),
        },
        {
            name: 'Mohammed Idrissi',
            title: 'Master 2 Droit',
            institution: 'Université Aix-Marseille',
            content: "J'ai beaucoup apprécié l'aide reçue pour la méthodologie de recherche juridique. Les conseils étaient très pertinents et adaptés aux spécificités du droit. L'équipe a su me guider dans l'analyse jurisprudentielle et la construction de mon argumentation.",
            rating: 4,
            published: true,
            createdAt: new Date('2024-11-12').toISOString(),
        },
        {
            name: 'Léa Moreau',
            title: 'Étudiante en Doctorat Histoire',
            institution: 'EHESS',
            content: "Un accompagnement de qualité pour la préparation de ma soutenance. Les simulations m'ont permis de gagner en confiance et de mieux structurer ma présentation. Les retours constructifs m'ont aidée à anticiper les questions du jury. Je me suis sentie vraiment bien préparée le jour J.",
            rating: 5,
            published: true,
            createdAt: new Date('2024-10-30').toISOString(),
        },
        {
            name: 'Karim Bouazza',
            title: 'Master 1 Sciences Politiques',
            institution: 'Université Toulouse 1',
            content: "Très satisfait de l'aide reçue pour l'analyse de mes données d'enquête. L'équipe est compétente et pédagogue. Ils ont pris le temps de m'expliquer chaque étape de l'analyse et de répondre à toutes mes questions. Un excellent rapport qualité-prix.",
            rating: 4,
            published: true,
            createdAt: new Date('2024-08-03').toISOString(),
        },
    ];

    await db.insert(testimonials).values(sampleTestimonials);
    
    console.log('✅ Testimonials seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});