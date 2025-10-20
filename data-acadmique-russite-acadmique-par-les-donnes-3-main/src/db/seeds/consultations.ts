import { db } from '@/db';
import { consultations } from '@/db/schema';

async function main() {
    const sampleConsultations = [
        {
            name: 'Sophie Martin',
            email: 'sophie.martin@univ-paris.fr',
            level: 'Master',
            subject: 'Aide méthodologie recherche',
            needs: 'J\'ai besoin d\'aide pour définir ma problématique de recherche et choisir une méthodologie adaptée pour mon mémoire de M2 en sociologie',
            status: 'pending',
            createdAt: new Date('2024-12-28').toISOString(),
            updatedAt: new Date('2024-12-28').toISOString(),
        },
        {
            name: 'Thomas Dubois',
            email: 'thomas.dubois@gmail.com',
            level: 'Doctorat',
            subject: 'Analyse statistique SPSS',
            needs: 'Je cherche de l\'aide pour réaliser des analyses de régression multiple sur SPSS pour ma thèse en économie',
            status: 'pending',
            createdAt: new Date('2024-12-30').toISOString(),
            updatedAt: new Date('2024-12-30').toISOString(),
        },
        {
            name: 'Marie Lefebvre',
            email: 'm.lefebvre@outlook.fr',
            level: 'Licence',
            subject: 'Rédaction mémoire',
            needs: 'J\'ai besoin d\'aide pour structurer mon mémoire de Licence 3 en psychologie et améliorer ma rédaction académique',
            status: 'pending',
            createdAt: new Date('2025-01-02').toISOString(),
            updatedAt: new Date('2025-01-02').toISOString(),
        },
        {
            name: 'Ahmed Ben Ali',
            email: 'ahmed.benali@etu.univ.fr',
            level: 'Master',
            subject: 'Analyse qualitative NVivo',
            needs: 'Besoin d\'accompagnement pour coder et analyser mes entretiens sur NVivo pour mon mémoire en sciences de l\'éducation',
            status: 'pending',
            createdAt: new Date('2025-01-05').toISOString(),
            updatedAt: new Date('2025-01-05').toISOString(),
        },
        {
            name: 'Claire Rousseau',
            email: 'claire.rousseau@hotmail.com',
            level: 'Doctorat',
            subject: 'Revue de littérature',
            needs: 'Je cherche de l\'aide méthodologique pour organiser ma revue de littérature systématique en gestion',
            status: 'pending',
            createdAt: new Date('2025-01-08').toISOString(),
            updatedAt: new Date('2025-01-08').toISOString(),
        }
    ];

    await db.insert(consultations).values(sampleConsultations);
    
    console.log('✅ Consultations seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});