import styled from "styled-components";
import { Panel, Text } from "../../../common/common.style";
import { GENDER_TEXT } from "../../../common/constant";
import { COLOR, DEVICE } from "../../../common/theme";
import type { MemberGenderType } from "../../../common/type";
import CBadge from "../../../component/CBadge";
import CButton from "../../../component/CButton";
import CCard from "../../../component/CCard";

const CardPanel = styled(Panel)`
  ${DEVICE.MOBILE} {
    justify-self: center;
  }
`;

function CheckinCard({
  data,
}: {
  data: {
    gender: MemberGenderType;
    name: string;
    phone: string;
    ticket: string;
    remainCount: number;
    startDt: string;
    endDt: string;
    isCheckined: boolean;
  };
}) {
  return (
    <CCard.Normal column="1fr 2fr 1fr 1fr 1fr" mobile="1fr">
      <CardPanel>
        <Text $align="left" $isMobile>
          {data.name}
          <CBadge>{GENDER_TEXT[data.gender]}</CBadge>
        </Text>
        <Text $align="left">{data.phone}</Text>
      </CardPanel>
      <Text>{data.ticket}</Text>
      <CardPanel>
        <Text>{data.startDt}</Text>
        <Text>~{data.endDt}</Text>
      </CardPanel>
      <Text>잔여 {data.remainCount}회</Text>

      {data.isCheckined ? (
        <CButton.Border
          $borderColor={COLOR.GREY}
          $color={COLOR.DANGER}
        >
          출석취소
        </CButton.Border>
      ) : (
        <CButton.Normal
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
        >
          출석체크
        </CButton.Normal>
      )}
    </CCard.Normal>
  );
}

export default CheckinCard;
