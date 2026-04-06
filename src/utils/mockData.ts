import { Transaction } from '../types';

const generateMockData = (): Transaction[] => {
  const sampleDescriptions = {
    Food: ['Grocery Shopping', 'Restaurant Dinner', 'Coffee Shop', 'Lunch Delivery', 'Supermarket'],
    Transport: ['Uber Ride', 'Gas Station', 'Subway Ticket', 'Flight Ticket', 'Train Fare'],
    Entertainment: ['Movie Tickets', 'Concert', 'Video Game', 'Streaming Service', 'Museum Entry'],
    Shopping: ['New Clothes', 'Electronics', 'Books', 'Home Decor', 'Shoes'],
    Bills: ['Electricity Bill', 'Internet', 'Water Bill', 'Phone Plan', 'Rent'],
    Healthcare: ['Pharmacy', 'Doctor Visit', 'Dentist', 'Health Insurance', 'Gym Membership'],
    Salary: ['Monthly Salary', 'Bonus', 'Overtime Pay'],
    Freelance: ['Web Design Project', 'Consulting Fee', 'Writing Gig'],
    Investment: ['Stock Dividend', 'Crypto Sale', 'Interest Income'],
    Other: ['Gift', 'Donation', 'Miscellaneous']
  };

  const transactions: Transaction[] = [];
  const today = new Date();

  // Helper to generate random date within last 6 months
  const getRandomDate = () => {
    const pastDate = new Date(today.getTime() - Math.random() * 180 * 24 * 60 * 60 * 1000);
    return pastDate.toISOString().split('T')[0];
  };

  // Generate 60 transactions
  for (let i = 0; i < 60; i++) {
    const isIncome = Math.random() > 0.75; // 25% chance of income
    
    let categoryPool;
    if (isIncome) {
      categoryPool = ['Salary', 'Freelance', 'Investment', 'Other'] as const;
    } else {
      categoryPool = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Healthcare', 'Other'] as const;
    }
    
    const category = categoryPool[Math.floor(Math.random() * categoryPool.length)];
    const descriptions = sampleDescriptions[category];
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    
    // Generate realistic amounts
    let amount = 0;
    if (category === 'Salary') amount = Math.floor(Math.random() * 2000) + 3000;
    else if (category === 'Investment') amount = Math.floor(Math.random() * 1000) + 500;
    else if (category === 'Bills') amount = Math.floor(Math.random() * 250) + 50;
    else amount = parseFloat((Math.random() * 150 + 10).toFixed(2));

    transactions.push({
      id: `trx-${Math.random().toString(36).substr(2, 9)}-${i}`,
      date: getRandomDate(),
      description,
      category,
      amount,
      type: isIncome ? 'income' : 'expense'
    });
  }

  // Sort by date descending
  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const mockTransactions = generateMockData();
