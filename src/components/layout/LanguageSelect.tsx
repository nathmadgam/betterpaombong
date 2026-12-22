import { useTranslation } from 'react-i18next';
import { LANGUAGES, TRANSLATED_LANGUAGES } from '../../i18n/languages';

/** The language menu. It stays away until there is a second language. */
export default function LanguageSelect({ className }: { className?: string }) {
  const { i18n } = useTranslation('common');

  if (TRANSLATED_LANGUAGES.length < 2) return null;

  return (
    <select
      value={i18n.language}
      onChange={e => i18n.changeLanguage(e.target.value)}
      aria-label="Language"
      className={className}
    >
      {TRANSLATED_LANGUAGES.map(code => (
        <option key={code} value={code} className="text-ed-ink">
          {LANGUAGES[code].nativeName}
        </option>
      ))}
    </select>
  );
}
