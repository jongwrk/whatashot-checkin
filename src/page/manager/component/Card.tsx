import {
  Grid,
  Panel,
  Text,
} from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import { formatPhone } from "../../../common/util";
import CBadge from "../../../component/CBadge";
import CButton from "../../../component/CButton";
import CCard from "../../../component/CCard";
import { GENDER_TEXT } from "../../../constant/common";
import type { IManager } from "../../../model/manager";

function Card({
  data,
  clickReset,
  clickActive,
}: {
  data: IManager;
  clickReset: () => void;
  clickActive: () => void;
}) {
  return (
    <CCard.Normal column="repeat(3, 1fr)">
      <Panel>
        <Text $align="left">
          {data.name}
          <CBadge>{GENDER_TEXT[data.gender ?? ""]}</CBadge>
        </Text>
        <Text $align="left">
          {formatPhone(data.phone ?? "-")}
        </Text>
      </Panel>
      <Text $align="left">{data.email}</Text>
      <Grid $column="1fr 1fr">
        <CButton.Border
          $borderColor={COLOR.GREY}
          onClick={clickReset}
        >
          초기화
        </CButton.Border>
        <CButton.Border
          $borderColor={COLOR.GREY}
          $color={data.isActive ? COLOR.DANGER : COLOR.SAFE}
          onClick={clickActive}
        >
          {data.isActive ? "정지" : "사용"}
        </CButton.Border>
      </Grid>
    </CCard.Normal>
  );
}

export default Card;
