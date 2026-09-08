import { Text } from "../../../../common/common.style";
import {
  TICKET_STATE,
  TICKET_STATE_COLOR,
} from "../../../../common/constant";
import {
  FONTSIZE,
  SPACING,
} from "../../../../common/theme";
import type { TicketStateType } from "../../../../common/type";
import { convDateTime } from "../../../../common/util";
import CBadge from "../../../../component/CBadge";
import CCard from "../../../../component/CCard";

function TicketCard({
  data,
  onClick,
}: {
  data: {
    ttid: string;
    mid: string;
    manager: string;
    format: string;
    lesson: string;
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    remainCount: number;
    startDt: Date;
    endDt: Date;
    expire: number;
    state: TicketStateType;
  };
  onClick: () => void;
}) {
  return (
    <CCard.Click column="2fr 2fr 1fr 1fr" onClick={onClick}>
      <Text $align="left">
        {`[${data.format === "REGULAR" ? "🟧 정규" : "⬛ 쿠폰"}/${data.lesson === "PRIVATE" ? "그룹" : "개인"}]`}
        <br />주 {data.weeklyCount} 회 | 총{" "}
        {data.totalCount} 회
      </Text>
      <Text $align="left">
        {convDateTime(data.startDt)}
        <br />~{convDateTime(data.endDt)}
      </Text>
      <Text>{data.remainCount} 회</Text>
      <Text>
        <CBadge
          $padding={SPACING.S}
          $size={FONTSIZE.M}
          $color={TICKET_STATE_COLOR[data.state]}
        >
          {TICKET_STATE[data.state]}
        </CBadge>
      </Text>
    </CCard.Click>
  );
}

export default TicketCard;
