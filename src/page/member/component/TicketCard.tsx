import { Text } from "../../../common/common.style";
import {
  TICKET_STATE,
  TICKET_STATE_COLOR,
} from "../../../common/constant";
import { FONTSIZE, SPACING } from "../../../common/theme";
import type { TicketStateType } from "../../../common/type";
import CBadge from "../../../component/CBadge";
import CCard from "../../../component/CCard";

function TicketCard({
  data,
  onClick,
}: {
  data: {
    tid: string;
    isRegular: boolean;
    isGroup: boolean;
    weeklyCount: number;
    totalCount: number;
    remainCount: number;
    state: TicketStateType;
    startDt: string;
    expireDt: string;
  };
  onClick: () => void;
}) {
  return (
    <CCard.Click column="2fr 2fr 1fr 1fr" onClick={onClick}>
      <Text $align="left">
        {`[${data.isRegular ? "🟧 정규" : "⬛ 쿠폰"}/${data.isGroup ? "그룹" : "개인"}]`}
        <br />주 {data.weeklyCount} 회 | 총{" "}
        {data.totalCount} 회
      </Text>
      <Text $align="left">
        {data.startDt}
        <br />~{data.expireDt}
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
