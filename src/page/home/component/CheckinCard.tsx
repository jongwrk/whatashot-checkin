import styled from "styled-components";
//
import { Panel, Text } from "../../../common/common.style";
import { COLOR, DEVICE } from "../../../common/theme";
import {
  convDateTime,
  formatPhone,
} from "../../../common/util";
import CBadge from "../../../component/CBadge";
import CButton from "../../../component/CButton";
import CCard from "../../../component/CCard";
import { GENDER_TEXT } from "../../../constant/common";
import type { ITodayCheckin } from "../../../model/home";

const CardPanel = styled(Panel)`
  ${DEVICE.MOBILE} {
    justify-self: center;
  }
`;

function CheckinCard({
  data,
  onRevert,
  onCheckin,
}: {
  data: ITodayCheckin;
  onRevert: () => void;
  onCheckin: () => void;
}) {
  return (
    <CCard.Normal column="1fr 2fr 1fr 1fr 1fr" mobile="1fr">
      <CardPanel>
        <Text $align="left" $isMobile>
          {data.name}
          <CBadge>{GENDER_TEXT[data.gender ?? ""]}</CBadge>
        </Text>
        <Text $align="left">
          {formatPhone(data.phone ?? "-")}
        </Text>
      </CardPanel>
      <Text>
        {`[${data.format === "REGULAR" ? "🟧 정규" : "⬛ 쿠폰"}/${data.lesson === "PRIVATE" ? "개인" : "그룹"}] ${data.format === "REGULAR" ? "주" : "월"} ${data.format === "REGULAR" ? data.weeklyCount : data.monthlyCount}회 | 총 ${data.totalCount}회`}
      </Text>
      <Text $align="left">
        {data.startDt
          ? `${convDateTime(data.startDt.toDate())}`
          : "-"}
        <br />
        {data.endDt
          ? `~${convDateTime(data.endDt.toDate())}`
          : ""}
      </Text>
      <Text>잔여 {data.remainCount}회</Text>

      {data.state === "CHECKIN" ? (
        <CButton.Border
          $borderColor={COLOR.GREY}
          $color={COLOR.DANGER}
          onClick={onRevert}
        >
          출석취소
        </CButton.Border>
      ) : (
        <CButton.Normal
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={onCheckin}
        >
          출석체크
        </CButton.Normal>
      )}
    </CCard.Normal>
  );
}

export default CheckinCard;
