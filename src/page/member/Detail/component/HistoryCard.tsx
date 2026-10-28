import { transparentize } from "polished";
//
import { Text } from "../../../../common/common.style";
import { COLOR } from "../../../../common/theme";
import { convDateTime } from "../../../../common/util";
import CCard from "../../../../component/CCard";
import { CHECKIN_ACTION_TEXT } from "../../../../constant/checkin";
import type { IMemberCheckinHistory } from "../../../../model/member";

function HistoryCard({
  data,
  onClick,
}: {
  data: IMemberCheckinHistory;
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
      <Text $align="left">
        {convDateTime(data.checkinDt!.toDate())}
      </Text>
      <Text $align="left">
        {data.checkinDt!.toDate().getTime()}
      </Text>
      <Text>{data.manager}</Text>
      <Text>{CHECKIN_ACTION_TEXT[data.action ?? ""]}</Text>
    </CCard.Click>
  );
}

export default HistoryCard;
