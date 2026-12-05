import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { FloatingButton } from './FloatingButton';

type SpeedDialAction = {
    iconName: string;
    onPress: () => void;
};

type FabSpeedDialProps = {
    actions: SpeedDialAction[];
};

export default function FabSpeedDial({ actions }: FabSpeedDialProps) {
    const [isOpen, setIsOpen] = useState(false);
    const values = useRef(actions.map(() => new Animated.Value(0))).current;

    useEffect(() => {
        const orderedValues = isOpen ? values : [...values].reverse();

        Animated.stagger(
            45,
            orderedValues.map(value =>
                Animated.spring(value, {
                    toValue: isOpen ? 1 : 0,
                    stiffness: 180,
                    damping: 18,
                    mass: 0.8,
                    useNativeDriver: true,
                }),
            ),
        ).start();
    }, [isOpen, values]);

    return (
        <View pointerEvents="box-none" style={styles.speedDialView}>
            {isOpen && <Pressable accessibilityLabel="Close quick actions" style={StyleSheet.absoluteFill} onPress={() => setIsOpen(false)} />}
            <View style={styles.speedDial}>
                {actions.map((action, index) => {
                    const progress = values[index];
                    const distance = (index + 1) * 76;

                    return (
                        <Animated.View key={`${action.iconName}-${index}`} pointerEvents={isOpen ? 'auto' : 'none'}
                            style={[
                                styles.action,
                                {
                                    opacity: progress,
                                    transform: [
                                        {
                                            translateY: progress.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: [12, -distance],
                                            }),
                                        },
                                        {
                                            scale: progress.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: [0.8, 1],
                                            }),
                                        },
                                    ],
                                },
                            ]}>
                            <FloatingButton iconName={action.iconName as any} iconSize={32} iconColor="white"
                                onPress={() => {
                                    setIsOpen(false);
                                    action.onPress();
                                }} containerStyle={styles.button} onPressOut={() => setIsOpen(false)} />
                        </Animated.View>
                    );
                })}

                <FloatingButton iconName={isOpen ? 'close' : 'add'} iconSize={32} iconColor="white" onPress={() => setIsOpen(open => !open)} containerStyle={styles.button} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    speedDialView: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 10,
    },
    speedDial: {
        position: 'absolute',
        right: 16,
        bottom: 16,
        width: 60,
        height: 60,
        zIndex: 10,
    },
    action: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: 60,
        height: 60,
    },
    button: {
        position: 'relative',
        right: undefined,
        bottom: undefined,
        width: 60,
        height: 60,
        backgroundColor: '#fb7945',
        borderRadius: 30,
        flex: 1,
        justifyContent: "center",
        alignItems: "center"

    },
});