export type MenuItem = {
	id: string;
	name: string;
	priceKD: number; // Kuwaiti Dinar
	description: string;
};

export const menuItems: MenuItem[] = [
	{ id: 'm1', name: 'Chicken Shawarma Wrap', priceKD: 1.750, description: 'Marinated chicken, garlic sauce, pickles, wrapped in pita.' },
	{ id: 'm2', name: 'Margherita Pizza', priceKD: 2.900, description: 'Tomato, fresh mozzarella, basil, extra virgin olive oil.' },
	{ id: 'm3', name: 'Classic Burger', priceKD: 2.500, description: 'Beef patty, cheddar, lettuce, tomato, special sauce.' },
	{ id: 'm4', name: 'Chicken Biryani', priceKD: 3.250, description: 'Fragrant basmati rice with spiced chicken and herbs.' },
	{ id: 'm5', name: 'California Roll', priceKD: 2.100, description: 'Crabstick, avocado, cucumber, toasted sesame.' },
];

export default menuItems;


