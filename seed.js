import { insertZakat } from './lib/db.js';

async function seed() {
  try {
    insertZakat({ gold: 10, silver: 20, cash: 100, bank: 200, business: 50, investments: 0, property: 0, other: 0, liabilities: 20, total_assets: 360, net_assets: 340, zakaat: 8.5, submitted_by: 'alice@example.com' });
    insertZakat({ gold: 5, silver: 10, cash: 500, bank: 1000, business: 100, investments: 50, property: 0, other: 0, liabilities: 100, total_assets: 1665, net_assets: 1565, zakaat: 39.1, submitted_by: 'bob@example.com' });
    insertZakat({ gold: 0, silver: 0, cash: 2000, bank: 500, business: 0, investments: 0, property: 100, other: 50, liabilities: 300, total_assets: 2650, net_assets: 2350, zakaat: 58.75, submitted_by: 'carol@example.com' });

    console.log('✅ Dummy data inserted successfully!');
  } catch (err) {
    console.error('❌ Error seeding data:', err);
  }
}

seed();
