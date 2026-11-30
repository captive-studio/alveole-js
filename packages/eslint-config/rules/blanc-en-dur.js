// Un fond ou une bordure blancs en dur ne suivent pas le mode de couleur : passer par un token.
module.exports = {
  selector:
    'Property[key.name=/^(backgroundColor|borderColor)$/] > Literal[value=/^(#fff|#ffffff|white)$/i], Property[key.value=/^(backgroundColor|borderColor)$/] > Literal[value=/^(#fff|#ffffff|white)$/i]',
  message:
    "Blanc en dur sur backgroundColor/borderColor : il ne suit pas le mode de couleur. Utiliser un token, par exemple color.light.background['default-grey'].",
};
