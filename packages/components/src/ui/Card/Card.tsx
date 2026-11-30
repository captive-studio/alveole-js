import React from 'react';
import { A, AProps } from '../../core/A';
import { Box, BoxProps } from '../../core/Box';
import { GridColumnContext } from '../../core/Grid';
import { LucideIcon } from '../LucideIcon';
import { useStyles } from './Card.styles';
import { CardActions } from './CardActions';
import { CardHeader } from './CardHeader';
import { CardMedia } from './CardMedia';
import { CardSection } from './CardSection';

export type CardProps = BoxProps;

const CardBase = (props: CardProps & { linkChevron?: boolean }) => {
  const { style, children, linkChevron, ...boxProps } = props;

  const styles = useStyles();
  const inGridColumn = React.useContext(GridColumnContext);

  const allChildren = React.Children.toArray(children);
  const mediaChild = allChildren.find(child => React.isValidElement(child) && child.type === CardMedia);
  const contentChildren = allChildren.filter(child => !(React.isValidElement(child) && child.type === CardMedia));

  return (
    <Box tag="card" style={[styles.card, inGridColumn && styles.fill, style]} {...boxProps}>
      {mediaChild}
      <Box tag="card-content" style={[styles.content]}>
        {linkChevron ? (
          <Box style={styles.linkRow}>
            <Box style={styles.linkContent}>{contentChildren}</Box>
            <Box aria-hidden>
              <LucideIcon name="ChevronRight" size="sm" />
            </Box>
          </Box>
        ) : (
          contentChildren
        )}
      </Box>
    </Box>
  );
};

export type CardLinkProps = Omit<CardProps, 'onPress'> &
  Pick<AProps, 'href' | 'direction' | 'target' | 'canAccessHref'> & {
    chevron?: boolean;
  };

/** Une seule cible de navigation. Le contenu de la carte doit rester non interactif. */
const CardLink = ({ href, direction, target, canAccessHref, chevron, ...props }: CardLinkProps) => {
  const styles = useStyles();
  return (
    <A href={href} direction={direction} target={target} canAccessHref={canAccessHref}>
      <CardBase backgroundColor={{ hover: styles.linkHover.backgroundColor }} {...props} linkChevron={chevron} />
    </A>
  );
};

type CardCompoundComponent = ((props: CardProps) => React.JSX.Element) & {
  Link: typeof CardLink;
  Header: typeof CardHeader;
  Section: typeof CardSection;
  Actions: typeof CardActions;
  Media: typeof CardMedia;
};

export const Card: CardCompoundComponent = Object.assign(CardBase, {
  Link: CardLink,
  Header: CardHeader,
  Section: CardSection,
  Actions: CardActions,
  Media: CardMedia,
});
