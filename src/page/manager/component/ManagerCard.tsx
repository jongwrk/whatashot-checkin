import {
  Grid,
  Panel,
  Text,
} from "../../../common/common.style";
import { GENDER_TEXT } from "../../../common/constant";
import { COLOR } from "../../../common/theme";
import type { MemberGenderType } from "../../../common/type";
import CBadge from "../../../component/CBadge";
import CButton from "../../../component/CButton";
import CCard from "../../../component/CCard";

function ManagerCard({
  data,
  clickReset,
  clickActive,
}: {
  data: {
    id: string;
    gender: MemberGenderType;
    name: string;
    phone: string;
    email: string;
    isAccountBlock: boolean;
  };
  clickReset: (id: string) => void;
  clickActive: (id: string) => void;
}) {
  return (
    <CCard.Normal column="repeat(3, 1fr)">
      <Panel>
        <Text $align="left">
          {data.name}
          <CBadge>{GENDER_TEXT[data.gender]}</CBadge>
        </Text>
        <Text $align="left">{data.phone}</Text>
      </Panel>
      <Text $align="left">{data.email}</Text>
      <Grid $column="1fr 1fr">
        <CButton.Border
          $borderColor={COLOR.GREY}
          onClick={() => clickReset(data.id)}
        >
          초기화
        </CButton.Border>
        <CButton.Border
          $borderColor={COLOR.GREY}
          $color={
            data.isAccountBlock ? COLOR.SAFE : COLOR.DANGER
          }
          onClick={() => clickActive(data.id)}
        >
          {data.isAccountBlock ? "사용" : "정지"}
        </CButton.Border>
      </Grid>
    </CCard.Normal>
  );
}

export default ManagerCard;
