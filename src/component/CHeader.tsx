import styled from "styled-components";
//
import { useNavigate } from "react-router-dom";
import { Title } from "../common/global.style";
import { COLOR, DEVICE, FONTSIZE } from "../common/theme";
import { useLoadingStore } from "../store/loading";
import { Logo } from "./component.style";
import { CSearch } from "./CSearch";

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: center;
  position: relative;
  margin: clamp(8px, 1.5vw, 16px);
`;

const HLogo = styled(Logo)`
  justify-self: start;
  height: 72px;

  ${DEVICE.MOBILE} {
    height: 60px;
  }

  cursor: pointer;
`;

const HTitle = styled(Title)`
  font-weight: bold;
  font-size: ${FONTSIZE.LARGE};
  justify-self: center;
  white-space: nowrap;
`;

const HSearch = styled(CSearch)`
  justify-self: end;
  max-width: 120px;
  text-align: center;

  ${DEVICE.TABLET} {
    max-width: 120px;
  }

  ${DEVICE.MOBILE} {
    max-width: 80px;
  }
`;

function CHeader({
  isHeader = true,
  isSearch = true,
  onSearch,
}: {
  isHeader?: boolean;
  isSearch?: boolean;
  onSearch: (keyword: string) => void;
}) {
  const nav = useNavigate();

  const { testLoading } = useLoadingStore();

  function clickLogo() {
    nav("/", { replace: true });
  }

  function keydownEnter(
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Enter") {
      testLoading();

      const keyword = e.currentTarget.value;
      onSearch(keyword);

      e.currentTarget.value = "";
      e.currentTarget.blur();
    }
  }

  return (
    isHeader && (
      <Container>
        <HLogo
          onClick={clickLogo}
          src="/image/main-logo.png"
        />
        <HTitle>왓어샷 테니스장</HTitle>
        {isSearch && (
          <HSearch
            $bgColor={COLOR.WHITE}
            $color={COLOR.GREY}
            placeholder="회원 검색"
            onKeyDown={keydownEnter}
          ></HSearch>
        )}
      </Container>
    )
  );
}

export default CHeader;
