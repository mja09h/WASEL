import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';

export type CardProps = ViewProps & {
	children: React.ReactNode;
};

export default function Card({ children, style, ...rest }: CardProps) {
	return (
		<View style={[styles.card, style]} {...rest}>
			{children}
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		padding: 16,
		shadowColor: '#000',
		shadowOpacity: 0.08,
		shadowRadius: 8,
		shadowOffset: { width: 0, height: 2 },
		elevation: 2,
	},
});


