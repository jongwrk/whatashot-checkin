import styled from "styled-components";
import {
  GCCard,
  GCGenderName,
} from "../../../common/global.style";
import { COLOR, SPACING } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import { Label } from "../home.style";

const Ticket = styled.p`
  text-align: left;
  align-content: center;
  justify-self: center;
`;

const Checkin = styled(CButton)`
  margin-block: ${SPACING.M};
`;

function CheckinCard({
  data,
}: {
  data: {
    gender: string;
    name: string;
    ticket: string;
    remainCount: number;
    dt: string;
    isCheckined: boolean;
  };
}) {
  return (
    <GCCard>
      <GCGenderName $gender={data.gender}>
        <span>{data.gender === "male" ? "남" : "여"}</span>
        {data.name}
      </GCGenderName>
      <Ticket>
        {data.ticket}
        <br />
        {data.dt}
      </Ticket>
      <Label>
        잔여 <span>{data.remainCount}</span>회
      </Label>
      <Checkin
        $bgColor={
          data.isCheckined ? COLOR.GREY : COLOR.PRIMARY
        }
        $color={COLOR.WHITE}
      >
        {data.isCheckined ? "출석취소" : "출석체크"}
      </Checkin>
    </GCCard>
  );
}

export default CheckinCard;
