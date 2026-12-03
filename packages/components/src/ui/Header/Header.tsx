import { Href } from 'expo-router';
import React from 'react';
import { A } from '../../core/A';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { useStyles } from './Header.styles';

export type HeaderProps = {
  /** Logo carré affiché à gauche. */
  logo: React.ReactNode;
  /** Titre de l'application affiché à côté du logo (masqué en version mobile). */
  title?: string;
  /** Contenu libre affiché à droite (navigation, boutons, etc.). */
  right?: React.ReactNode;
  /** Contenu centré sur toute la largeur de l'en-tête (recherche, action principale). */
  center?: React.ReactNode;
  /** Lien vers lequel le logo et le titre redirigent. `null` pour désactiver le lien. Défaut : "/". */
  homeHref?: (Href & string) | null;
};

export const Header = ({ logo, title, right, center, homeHref = '/' }: HeaderProps) => {
  const styles = useStyles();

  const identity = (
    <Box style={styles.identity}>
      {logo}
      <Typography style={styles.titleText}>{title}</Typography>
    </Box>
  );

  return (
    <Box tag="header" style={styles.container}>
      <Box style={styles.inner}>
        <Box style={styles.left}>
          {homeHref != null ? (
            <A
              href={homeHref}
              style={styles.identityLink}
              backgroundColor={{ hover: styles.identityLinkHover.backgroundColor }}
            >
              {identity}
            </A>
          ) : (
            identity
          )}
        </Box>
        {center != null && <Box style={styles.center}>{center}</Box>}
        <Box style={styles.right}>{right}</Box>
      </Box>
    </Box>
  );
};
