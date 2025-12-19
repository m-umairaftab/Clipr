import { useTranslation } from 'react-i18next';
import { useTheme } from 'next-themes';
import {
  AppImage,
  Flex,
  SelectComponent,
  Text,
  ToggleButton,
  TToggleOption,
} from '@/components/elements';
import { HeaderWrapper, LogoSection } from '../style';
import { SUPPORTED_LANGUAGES } from '@/constants/language';

const themeOptions: TToggleOption[] = [
  { value: 'light', icon: '☀️' },
  { value: 'dark', icon: '🌙' },
];
export function Header() {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;
  const { theme, setTheme } = useTheme();

  return (
    <HeaderWrapper>
      <LogoSection>
        <AppImage
          priority
          src={'/cliprLogo8.png'}
          alt="logo"
          width={40}
          height={40}
        />
        <Flex direction={'column'}>
          <Text fontWeight={'bold'} heading={'h4'}>
            MultiMint
          </Text>
          <Text color={'theme'} heading={'h6'}>
            FULL-STACK DOWNLOADER
          </Text>
        </Flex>
      </LogoSection>

      <Flex gap={20}>
        <SelectComponent
          options={SUPPORTED_LANGUAGES}
          selected={
            SUPPORTED_LANGUAGES.find(
              (language) => language.identifier === currentLang,
            ) || null
          }
          getLabel={(language) => language.name}
          getKey={(language) => language.identifier}
          showIcon={true}
          onChange={(language) => i18n.changeLanguage(language.identifier)}
        />
        <ToggleButton
          options={themeOptions}
          value={theme || 'light'}
          onChange={(val) => setTheme(val)}
          size="sm"
          variant="theme"
        />
      </Flex>
    </HeaderWrapper>
  );
}
