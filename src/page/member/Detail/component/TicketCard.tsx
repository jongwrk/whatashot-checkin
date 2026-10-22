import { Text } from "../../../../common/common.style";
import {
  FONTSIZE,
  SPACING,
} from "../../../../common/theme";
import CBadge from "../../../../component/CBadge";
import CCard from "../../../../component/CCard";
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
        {`[${data.format === "REGULAR" ? "🟧 정규" : "⬛ 쿠폰"}/${data.lesson === "PRIVATE" ? "그룹" : "개인"}]`}
        <br />주 {data.weeklyCount} 회 | 총{" "}
        {data.totalCount} 회
      </Text>
      <Text $align="left">
        {/* {convDateTime(data.startDt)}
        <br />~{convDateTime(data.endDt)} */}
      </Text>
      <Text>{data.remainCount} 회</Text>
      <Text>
        <CBadge
          $padding={SPACING.S}
          $size={FONTSIZE.M}
          // $color={TICKET_STATE_COLOR[data.state]}
        >
          {/* {TICKET_STATE_TEXT[data.state]} */}
          ""
        </CBadge>
      </Text>
    </CCard.Click>
  );
}

export default TicketCard;
