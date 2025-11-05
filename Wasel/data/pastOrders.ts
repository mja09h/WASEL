export type PastOrder = {
	id: string;
	restaurant: string;
	totalKD: number;
	status: 'delivered' | 'cancelled' | 'refunded' | 'preparing';
	date: string; // ISO date
};

export const pastOrders: PastOrder[] = [
	{ id: 'o1', restaurant: 'Kuwait Bites', totalKD: 6.450, status: 'delivered', date: '2025-10-10T19:45:00Z' },
	{ id: 'o2', restaurant: 'Pasta Fresca', totalKD: 8.200, status: 'delivered', date: '2025-10-22T12:15:00Z' },
	{ id: 'o3', restaurant: 'Sushi Express', totalKD: 5.300, status: 'cancelled', date: '2025-10-25T21:05:00Z' },
];

export default pastOrders;


