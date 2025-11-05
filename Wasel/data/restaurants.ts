export type Restaurant = {
	id: string;
	name: string;
	cuisine: string;
	rating: number; // 0 - 5
	deliveryTime: string; // e.g. "30-40 min"
};

export const restaurants: Restaurant[] = [
	{ id: 'r1', name: 'Kuwait Bites', cuisine: 'Kuwaiti', rating: 4.6, deliveryTime: '25-35 min' },
	{ id: 'r2', name: 'Shawarma Station', cuisine: 'Middle Eastern', rating: 4.4, deliveryTime: '20-30 min' },
	{ id: 'r3', name: 'Pasta Fresca', cuisine: 'Italian', rating: 4.7, deliveryTime: '30-40 min' },
	{ id: 'r4', name: 'Sushi Express', cuisine: 'Japanese', rating: 4.5, deliveryTime: '35-45 min' },
];

export default restaurants;


