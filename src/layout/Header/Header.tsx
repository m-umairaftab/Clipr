import { HeaderWrapper, Logo } from "../style";
import SelectComponent from "@/components/elements/Select";
import Image from "next/image";
import ToggleButton from "@/components/elements/Toggle";
import { Text } from "@/components/elements/Text";
import { Flex } from "@/components/elements/Flex";
import { SUPPORTED_LANGUAGES } from "@/utils/constant";
import { useTranslation } from "react-i18next";
import { useTheme } from "next-themes";
import { ToggleOption } from "@/components/elements/types";

const themeOptions: ToggleOption[] = [
  { value: "light", icon: "☀️" },
  { value: "dark", icon: "🌙" },
];
function Header() {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;
  const { theme, setTheme } = useTheme();
  console.log(theme);
  
  return (
    <HeaderWrapper>
      <Logo>
        <Image src={"/cliprLogo8.png"} alt="logo" width={50} height={50} />
        <Flex direction={"column"}>
          <Text fontWeight={"bold"} heading={"h4"}>
            MultiMint
          </Text>
          <Text color={"theme"} heading={"h6"}>
            FULL-STACK DOWNLOADER
          </Text>
        </Flex>
      </Logo>

      <Flex gap={20}>
        <SelectComponent
          options={SUPPORTED_LANGUAGES}
          selected={
            SUPPORTED_LANGUAGES.find((l) => l.identifier === currentLang) ||
            null
          }
          getLabel={(l) => l.name}
          getKey={(l) => l.identifier}
          showIcon={true}
          onChange={(l) => i18n.changeLanguage(l.identifier)}
        />
        <ToggleButton
          options={themeOptions}
          value={theme || "light"}
          onChange={(val) => setTheme(val)}
          size="sm"
          variant="theme"
        />
      </Flex>
    </HeaderWrapper>
  );
}

export default Header;
