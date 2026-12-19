import { AnchorHeading, Box, MarkdownDescription, Typography } from '@alveole/components';
import { useTheme, type RadiusKey } from '@alveole/theme';
import React from 'react';
import { View } from 'react-native';
import { EcranDeCatalogue } from '../components/EcranDeCatalogue';
import { SECTIONS_D_ARRONDIS, type SectionDArrondis } from './arrondis';

const ENFANT: RadiusKey = 'lg';

/** Un conteneur et son enfant : concentrique si `concentrique`, sinon même rayon pour les deux. */
const Exemple = ({ concentrique, legende }: { concentrique: boolean; legende: string }) => {
  const { radius, spacingValue, color, text } = useTheme();
  const ecart = spacingValue('2W');

  return (
    <Box display="flex" gap="1W" flex={1}>
      <View
        style={{
          padding: ecart,
          borderRadius: concentrique ? radius(ENFANT, ecart) : radius(ENFANT),
          backgroundColor: color.light.background['action-low-primary'],
        }}
      >
        <View
          style={{
            height: spacingValue('8W'),
            borderRadius: radius(ENFANT),
            backgroundColor: color.light.background['action-high-primary'],
          }}
        />
      </View>
      <Typography style={text['Corps de texte'].SM.Regular}>{legende}</Typography>
    </Box>
  );
};

const SectionDArrondisView = ({ titre, markdown, demo }: SectionDArrondis) => {
  const { text } = useTheme();

  return (
    <Box display="flex" gap="1W" mb="8W">
      <AnchorHeading style={text.Titres['H4 - SM']}>{titre}</AnchorHeading>
      <MarkdownDescription>{markdown}</MarkdownDescription>
      {demo ? (
        <Box display="flex" flexDirection="row" gap="3W">
          <Exemple concentrique legende="Concentrique : radius('lg', 16)" />
          <Exemple concentrique={false} legende="Faux : radius('lg') pour les deux" />
        </Box>
      ) : null}
    </Box>
  );
};

export type ArrondisPageProps = {
  beforeContent?: React.ReactNode;
  sidebar?: React.ReactNode;
  footerContent?: React.ReactNode;
};

export const ArrondisPage = ({ beforeContent, sidebar, footerContent }: ArrondisPageProps) => (
  <EcranDeCatalogue
    title="Arrondis"
    description="Choisir le rayon d'un élément et de son conteneur"
    sidebar={sidebar}
    beforeContent={beforeContent}
    footerContent={footerContent}
    sommaire={SECTIONS_D_ARRONDIS.map(({ titre }) => titre)}
  >
    <Box display="flex" gap="0V">
      {SECTIONS_D_ARRONDIS.map(section => (
        <SectionDArrondisView key={section.titre} {...section} />
      ))}
    </Box>
  </EcranDeCatalogue>
);
