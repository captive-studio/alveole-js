import { Asset } from 'expo-asset';
import { useEffect, useState } from 'react';

// Document d’exemple des stories : lu une fois, puis passé à `document`.
export function useSampleDocument() {
  const [document, setDocument] = useState<ArrayBuffer>();

  useEffect(() => {
    const { uri } = Asset.fromModule(require('./assets/sample.docx'));
    void fetch(uri)
      .then(response => response.arrayBuffer())
      .then(setDocument);
  }, []);

  return document;
}
