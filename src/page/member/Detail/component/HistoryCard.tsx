import { transparentize } from "polished";
import { Text } from "../../../../common/common.style";
import { CHECKIN_ACTION } from "../../../../common/constant";
import { COLOR } from "../../../../common/theme";
import type { CheckinActionType } from "../../../../common/type";
import CCard from "../../../../component/CCard";

function HistoryCard({
  data,
  onClick,
}: {
  data: {
    cdt: string;
    time: string;
    action: CheckinActionType;
    manager: string;
  };
  onClick: () => void;
}) {
  return (
    <CCard.Click
      column="repeat(4, 1fr)"
      onClick={onClick}
      bgColor={
        data.action === "CANCEL"
          ? transparentize(0.8, COLOR.DANGER)
          : COLOR.WHITE
      }
    >
      <Text $align="left">{data.cdt}</Text>
      <Text $align="left">{data.time}</Text>
      <Text>{data.manager}</Text>
      <Text>{CHECKIN_ACTION[data.action]}</Text>
    </CCard.Click>
  );
}

export default HistoryCard;
