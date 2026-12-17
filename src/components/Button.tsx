import { theme } from "@/constants/theme";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface Props {
    title: string;
    onPress: () => void
}

export function Button ({ title, onPress }: Props){
    return(
        <TouchableOpacity style={style.button} onPress={onPress}>
            <Text style={style.textbtn}>{title}</Text>
        </TouchableOpacity>
    )
}

const style = StyleSheet.create({
    button: {
        width: '100%',
        backgroundColor: theme.colors.inkBtn,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: theme.spacing.lg,
        borderRadius: theme.radii.lg
    },
    textbtn: {
        color: theme.colors.surface,
        fontFamily: theme.fonts.medium,
        fontSize: theme.fontSizes.button
    }
})