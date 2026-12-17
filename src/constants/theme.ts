export const theme = {
  colors: {
    background: '#EEF1F6', // fundo das telas
    surface: '#FFFFFF', // cartões e campos
    ink: '#14213D', // texto principal e botão escuro
    inkBtn: '#002168',
    inkMuted: '#4A5578', // horas, legendas, texto secundário
    border: '#9AA5C0', // contornos de campos e blocos livres
    primary: '#1D4ED8', // tarefa em curso, botão principal, alerta de início
    success: '#0F5E57', // alerta de fim
    onPrimary: '#FFFFFF', // texto sobre primary, success e ink
  },

  fonts: {
    regular: 'BricolageGrotesque_400Regular',
    semibold: 'BricolageGrotesque_600SemiBold',
    extrabold: 'BricolageGrotesque_800ExtraBold',
    medium: 'BricolageGrotesque_500Medium'
    
  },

  fontSizes: {
    caption: 13, // horas na coluna da agenda
    small: 14, // detalhes de tarefa, "30 min livres"
    label: 15, // etiquetas de campos e dias da semana
    body: 16, // texto de apoio nos alertas
    button: 17, // texto dos botões
    bodyLarge: 18, // nome da tarefa, texto dos campos
    subtitle: 20, // nome da tarefa no alerta
    heading: 28, // título do alerta
    title: 30, // título "Nova tarefa"
    display: 34, // título "Hoje"
    clock: 112, // hora grande do alerta
  },

  spacing: {
    xs: 6,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    screenTop: 48,
    screenBottom: 32,
  },

  radii: {
    ssm: 10,
    sm: 12,
    md: 14,
    lg: 16,
    round: 22, // botões redondos dos dias da semana (44 / 2)
  },

  sizes: {
    touchTarget: 44, // mínimo para qualquer toque
    button: 56,
    input: 56,
    hourColumn: 44,
    screenWidth: 390,
    screenHeight: 844,
  }

}
