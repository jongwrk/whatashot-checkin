import styled from "styled-components";
//
import { useNavigate } from "react-router-dom";
import { Title } from "../common/style";
import {
  COLOR,
  DEVICE,
  PADDING,
  RADIUS,
} from "../common/theme";
import { Logo } from "./component.style";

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
  font-size: clamp(12px, 1.5vw, 16px);
  justify-self: center;
  white-space: nowrap;
`;

const Search = styled.input`
  margin: 0;
  font-family: "Pretendard", sans-serif;
  font-size: clamp(11px, 1.5vw, 13px);
  outline: none;
  border: none;
  border-radius: ${RADIUS};
  background-color: ${COLOR.PRIMARY};
  color: ${COLOR.WHITE};
  appearance: none;
  justify-self: end;
  width: 100%;
  max-width: 140px;
  padding: ${PADDING.RECT};
  max-height: 32px;

  &::placeholder {
    color: ${COLOR.WHITE};
    opacity: 0.8;
  }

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
}: {
  isHeader?: boolean;
  isSearch?: boolean;
}) {
  const nav = useNavigate();

  function clickLogo() {
    nav("/", { replace: true });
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
          <Search placeholder="회원 검색"></Search>
        )}
      </Container>
    )
  );
}

export default CHeader;
