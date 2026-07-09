import styled from "styled-components";
//
import { COLOR, SPACING } from "../../../common/theme";
import CModal from "../../../component/CModal";
import {
  CModalOneButton,
  CModalTitle,
} from "../../../component/component.style";
import { Label } from "../home.style";

const Summary = styled(Label)`
  text-align: center;
`;

const CardWrapper = styled.div`
  width: 80%;
  display: grid;
  justify-self: center;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: ${SPACING.S};
  margin-block: ${SPACING.M};
`;

const Card = styled.p`
  text-align: center;
`;

function LastMemberModal({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <CModal>
      <CModalTitle>마지막 회차 알림</CModalTitle>
      <Summary>
        총 n명이 금일 <span>마지막 회차 레슨</span> 입니다.
      </Summary>

      <CardWrapper>
        <Card>홍길동</Card>
        <Card>홍길동</Card>
        <Card>홍길동</Card>
        <Card>홍길동</Card>
        <Card>홍길동</Card>
        <Card>홍길동</Card>
        <Card>홍길동</Card>
        <Card>홍길동</Card>
        <Card>홍길동</Card>
      </CardWrapper>

      <CModalOneButton
        $bgColor={COLOR.GREY}
        $color={COLOR.WHITE}
        onClick={onClick}
      >
        확인
      </CModalOneButton>
    </CModal>
  );
}

export default LastMemberModal;
