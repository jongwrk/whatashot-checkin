import styled from "styled-components";
import {
  CCard,
  CGenderName,
} from "../../../common/global.style";
import { COLOR, SPACING } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import { Label } from "../home.style";

const Ticket = styled.p`
  text-align: left;
  align-content: center;
  justify-self: center;
  line-height: normal;
`;

const Checkin = styled(CButton)`
  margin-block: ${SPACING.M};
`;

function CheckinCard({
  gender,
  name,
  ticket,
  remainCount,
  dt,
  isCheckined,
}: {
  gender: string;
  name: string;
  ticket: string;
  remainCount: number;
  dt: string;
  isCheckined: boolean;
}) {
  return (
    <div>
      <CCard>
        <CGenderName $gender={gender}>
          <span>{gender === "male" ? "남" : "여"}</span>
          {name}
        </CGenderName>
        <Ticket>
          {ticket}
          <br />
          {dt}
        </Ticket>
        <Label>
          잔여 <span>{remainCount}</span>회
        </Label>
        <Checkin
          $bgColor={
            isCheckined ? COLOR.GREY : COLOR.PRIMARY
          }
          $color={COLOR.WHITE}
        >
          {isCheckined ? "출석취소" : "출석체크"}
        </Checkin>
      </CCard>
    </div>
  );
}

export default CheckinCard;
