import { HeaderWrapper, Logo } from "../style";
import SelectComponent from "@/components/elements/Select";
import Image from "next/image";
import ToggleButton from "@/components/elements/Toggle";
import { Text } from "@/components/elements/Text";
import { Flex } from "@/components/elements/Flex";

function Header() {
  return (
    <HeaderWrapper>
      <Logo>
        <Image src={"/cliprLogo2.png"} alt="logo" width={50} height={50} />
        <Flex direction={"column"}>
          <Text fontWeight={"bold"} heading={"h4"}>
            MultiMint
          </Text>
          <Text color={"dim"} heading={"h6"}>
            FULL-STACK DOWNLAODER
          </Text>
        </Flex>
      </Logo>

      <Flex gap={20}>
        <SelectComponent />
        <ToggleButton />
      </Flex>
    </HeaderWrapper>
  );
}

export default Header;
