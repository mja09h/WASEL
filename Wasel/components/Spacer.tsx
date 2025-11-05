import React from 'react';
import { View } from 'react-native';

export type SpacerProps = {
	size?: number;
};

export default function Spacer({ size = 12 }: SpacerProps) {
	return <View style={{ height: size, width: size }} />;
}


