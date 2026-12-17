import { useEffect } from 'react';

const SUFFIX = 'Книжная лавка';
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${SUFFIX}` : SUFFIX;
  }, [title]);
}
