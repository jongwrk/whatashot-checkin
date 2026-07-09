import styled from "styled-components";
//
import { useState } from "react";
import { COLOR, DEVICE, SPACING } from "../common/theme";
import { Logo } from "./component.style";
import PrivacyModal from "./PrivacyModal";
import TermsModal from "./TermsModal";

const Container = styled.div`
  border: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  justify-content: space-between;
  margin: clamp(8px, 1.5vw, 16px);

  ${DEVICE.MOBILE} {
    grid-template-columns: 1fr;
    justify-items: center;
  }
`;

const Wrapper = styled.div`
  color: ${COLOR.GREY};
  display: flex;
  flex-direction: column;
  gap: ${SPACING.XS};
  text-align: end;
  margin: ${SPACING.XS};

  ${DEVICE.MOBILE} {
    gap: 2px;
    margin: 2px;
    text-align: center;
  }
`;

const HLogo = styled(Logo)`
  height: 140px;

  ${DEVICE.MOBILE} {
    height: 88px;
  }
`;

const Info = styled.p`
  font-size: 10px;

  a {
    color: ${COLOR.GREY};
  }

  span {
    text-decoration: underline;
    cursor: pointer;
  }
`;

function CFooter({
  isVisible = true,
}: {
  isVisible?: boolean;
}) {
  const [isShowPrivacy, setIsShowPrivacy] = useState(false);
  const [isShowTerms, setIsShowTerms] = useState(false);

  function clickPrivacy() {
    setIsShowPrivacy(true);
  }

  function clickTerms() {
    setIsShowTerms(true);
  }

  function handleClose(type: string) {
    if (type === "privacy") {
      setIsShowPrivacy(false);
    } else {
      setIsShowTerms(false);
    }
  }

  return (
    isVisible && (
      <Container>
        <HLogo src="/image/main-logo.png" />
        <Wrapper>
          <Info>왓어샷 테니스장 강남점</Info>
          <Info>
            주소: 서울특별시 강남구 언주로 805 준빌딩
            (신사동 629-20) 지하 1층
          </Info>
          <Info>
            대표: 이윤형 | 사업자등록번호: [000-00-00000]
          </Info>
          <Info>문의: fanlisa0719@gmail.com</Info>
          <Info>
            <span onClick={clickPrivacy}>
              개인정보처리방침
            </span>{" "}
            | <span onClick={clickTerms}>회원이용약관</span>
          </Info>
          <Info>
            Copyright © 2026 All rights reserved by Lee
            Yunhyoung
          </Info>
        </Wrapper>

        {isShowPrivacy && (
          <PrivacyModal
            onClose={() => handleClose("privacy")}
            color={COLOR.GREY}
            label="확인"
          />
        )}
        {isShowTerms && (
          <TermsModal
            onClose={() => handleClose("terms")}
            color={COLOR.GREY}
            label="확인"
          />
        )}
      </Container>
    )
  );
}

export default CFooter;
