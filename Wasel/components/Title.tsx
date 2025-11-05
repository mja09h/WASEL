import React from 'react';
import { Text, StyleSheet, TextProps } from 'react-native';

export type TitleProps = TextProps & {
	children: React.ReactNode;
};

export default function Title({ children, style, ...rest }: TitleProps) {
	return (
		<Text style={[styles.title, style]} {...rest}>
			{children}
		</Text>
	);
}

const styles = StyleSheet.create({
	title: {
		fontSize: 24,
		fontWeight: '700',
		color: '#FF7A00',
	},
});


