import { ArrondisPage } from '@alveole/storybook';
import { metadonnees } from '../../components/metadonnees';
import { DocFooter } from '../../components/uiKitNavigation';

export const generateMetadata = () => metadonnees('Arrondis', "Choisir le rayon d'un élément et de son conteneur");

export default function ArrondisRoute() {
  return <ArrondisPage footerContent={<DocFooter />} />;
}
