import { Button } from "@/components/Button";
import { CardAtividade } from "@/components/CardAtividade";
import { CardPause } from "@/components/CardPause";
import { theme } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

export default function Home(){
  return(
    <View style={style.container}>
      <Text style={style.titulo}>Hoje</Text>
      <Text style={style.subTitulo}>Quinta, 17 de Dezembro</Text>
      <View style={style.areaTask}>
        <View style={style.areaTextHora}>
          <Text style={style.textHora}>12:30</Text>
        </View>
        
        <View style={style.areaCard}>
          <CardAtividade 
            title="Mexer no sistema salu"
            horaInital="12:30"
            horaEnd="15:30"
            status="Em curso - falta 1h: 30 min"
          />
        </View>
      </View>
      <View style={style.areaTask}>
        <View style={style.areaTextHora}>
          <Text style={style.textHora}>15:30</Text>
        </View>
        
        <View style={style.areaCard}>
          <CardPause 
            min="30"
          />
        </View>
      </View>
      <View style={style.areaButton}>
        <Button 
          title="Adicionar Tarefa"
          onPress={()=>{}}
        />
      </View>
    </View>
  )
}

const style = StyleSheet.create({
  container:{
    flex: 1,
    paddingTop: theme.spacing.screenTop,
    paddingHorizontal: 20,
    backgroundColor: theme.colors.background
  },
  titulo:{
    fontSize: theme.fontSizes.display,
    fontFamily: theme.fonts.extrabold,
    color: theme.colors.ink
  },
  subTitulo: {
    fontSize: theme.fontSizes.bodyLarge,
    fontFamily: theme.fonts.medium,
    color: theme.colors.inkMuted,
    marginTop: -10
  },
  areaTask: {
    flexDirection: 'row',
    gap: '3%',
    marginTop: theme.spacing.lg
  },
  areaCard: {
    width: '85%',
  },
  areaTextHora: {
    width: '12%'
  },
  textHora: {
    fontSize: theme.fontSizes.body,
    fontFamily: theme.fonts.medium,
    color: theme.colors.inkMuted
  },
  areaButton: {
    bottom: '-40%'
  }
})