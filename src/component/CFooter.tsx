import styled from "styled-components";
//
import { Link } from "react-router-dom";
import { COLOR } from "../common/theme";
import { Logo } from "./component.style";

const Container = styled.div`
  border: solid 1px ${COLOR.BLACK};
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100px;
  padding: 12px;
`;

const Wrapper = styled.div`
  color: ${COLOR.GREY};
  font-size: small;
  text-align: end;
`;

const Info = styled.p`
  margin: 4px;

  a {
    color: ${COLOR.GREY};
  }
`;

function CFooter() {
  return (
    <Container>
      <Logo src="/image/main-logo.png" />
      <Wrapper>
        <Info>왓어샷 테니스장 강남점</Info>
        <Info>
          주소: 서울특별시 강남구 언주로 805 준빌딩 (신사동
          629-20) 지하 1층
        </Info>
        <Info>
          대표: 이윤형 | 사업자등록번호: [000-00-00000]
        </Info>
        <Info>문의: fanlisa0719@gmail.com</Info>
        <Info>
          <Link to={"/"}>이용약관</Link> |{" "}
          <Link to={"/"}>개인정보처리방침</Link>
        </Info>
        <Info>
          Copyright © 2026 All rights reserved by Lee
          Yunhyoung
        </Info>
      </Wrapper>
    </Container>
  );
}

export default CFooter;
