import { theme } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

interface Props {
    title: string;
    status: string;
    horaInital: string;
    horaEnd: string;
}

export function CardAtividade({ horaEnd, title, horaInital, status } : Props){
    return(
        <View style={style.container}>
            <Text style={style.titulo}>{title}</Text>
            <Text style={style.horaDuration}>{horaInital} - {horaEnd}</Text>
            <Text style={style.estado}>{status}</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.xl,
        width: '100%',
        height: 230,
        borderRadius: theme.radii.lg
    },
    titulo: {
        fontFamily: theme.fonts.extrabold,
        fontSize: theme.fontSizes.subtitle,
        color: theme.colors.surface
    },
    horaDuration: {
        color: theme.colors.border,
        fontFamily: theme.fonts.medium,
        fontSize: theme.fontSizes.label
    },
    estado: {
        color: theme.colors.surface,
        fontFamily: theme.fonts.medium,
        fontSize: theme.fontSizes.label,
        marginTop: theme.spacing.xl
    }
})