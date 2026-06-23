import styled from "styled-components";
//
import { COLOR, RADIUS } from "../common/theme";
import { Logo } from "./component.style";

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  position: relative;
  width: 100%;
`;

const HLogo = styled(Logo)`
  justify-self: start;
  height: 80px;
`;

const Title = styled.h1`
  font-weight: bold;
  font-size: large;
  justify-self: center;
`;

const Search = styled.input`
  margin: 0;
  padding: 0;
  font-family: "Pretendard", sans-serif;
  font-size: small;
  outline: none;
  border: none;
  border-radius: ${RADIUS.DEFAULT};
  background-color: ${COLOR.PRIMARY};
  color: ${COLOR.WHITE};
  padding: 12px;
  appearance: none;
  justify-self: end;
  width: 140px;

  &::placeholder {
    color: ${COLOR.WHITE};
    opacity: 1;
  }
`;

function CHeader() {
  return (
    <Container>
      <HLogo src="/image/main-logo.png" />
      <Title>왓어샷 테니스장</Title>
      <Search placeholder="회원 검색"></Search>
    </Container>
  );
}

export default CHeader;
