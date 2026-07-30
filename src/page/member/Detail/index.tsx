import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import {
  Back,
  Container,
  Head,
  Title,
} from "../../../common/global.style";
import { COLOR, SPACING } from "../../../common/theme";
import { CButton } from "../../../component/CButton";

const EditWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-left: auto;
  gap: ${SPACING.XS};
`;

function MemberDetail() {
  const nav = useNavigate();

  function clickBack() {
    nav("/member", { replace: true });
  }

  function clickDelete() {}

  function clickSave() {}

  return (
    <Container>
      <Head>
        <Back onClick={clickBack}>⬅️뒤로가기</Back>
        <Title>회원 정보 | 홍길동</Title>
        <EditWrapper>
          <CButton
            $bgColor={COLOR.GREY}
            $color={COLOR.WHITE}
            onClick={clickDelete}
          >
            삭제
          </CButton>
          <CButton
            $bgColor={COLOR.PRIMARY}
            $color={COLOR.WHITE}
            onClick={clickSave}
          >
            저장
          </CButton>
        </EditWrapper>
      </Head>
    </Container>
  );
}

export default MemberDetail;
