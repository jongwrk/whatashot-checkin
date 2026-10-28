import { Text } from "../../../../common/common.style";
import {
  FONTSIZE,
  SPACING,
} from "../../../../common/theme";
import { convDateTime } from "../../../../common/util";
import CBadge from "../../../../component/CBadge";
import CCard from "../../../../component/CCard";
import {
  TICKET_STATE_COLOR,
  TICKET_STATE_TEXT,
} from "../../../../constant/ticket";
import type { IMemberTicket } from "../../../../model/member";

function TicketCard({
  data,
  onClick,
}: {
  data: IMemberTicket;
  onClick: () => void;
}) {
  return (
    <CCard.Click column="2fr 2fr 1fr 1fr" onClick={onClick}>
      <Text $align="left">
        {`[${data.format === "REGULAR" ? "🟧 정규" : "⬛ 쿠폰"}/${data.lesson === "PRIVATE" ? "개인" : "그룹"}]`}
        <br />
        {`${data.format === "REGULAR" ? "주" : "월"}`}{" "}
        {data.format === "REGULAR"
          ? data.weeklyCount
          : data.monthlyCount}{" "}
        회 | 총 {data.totalCount} 회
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
      <Text>{data.remainCount} 회</Text>
      <Text>
        <CBadge
          $padding={SPACING.S}
          $size={FONTSIZE.M}
          $color={TICKET_STATE_COLOR[data.state ?? ""]}
        >
          {TICKET_STATE_TEXT[data.state ?? ""]}
        </CBadge>
      </Text>
    </CCard.Click>
  );
}

export default TicketCard;
