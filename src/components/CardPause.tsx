import { theme } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";
interface Props {
    min: string
}
export function CardPause({min}: Props){
    return(
        <View style={style.container}>
            <Text style={style.text}>{min} min livres</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        borderStyle: 'dashed',
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        width: '100%',
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.radii.ssm
    },
    text: {
        fontSize: theme.fontSizes.small,
        fontFamily: theme.fonts.regular,
        color: theme.colors.border
    }
})