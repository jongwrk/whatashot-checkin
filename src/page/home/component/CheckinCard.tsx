import styled from "styled-components";
import {
  COLOR,
  RADIUS,
  SPACING,
} from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import { Label } from "../home.style";

interface GenderProps {
  $gender?: string;
}

const Card = styled.div`
  display: grid;
  grid-template-columns: auto auto auto auto;
  text-align: center;
  height: 60px;
  background-color: ${COLOR.WHITE};
  color: ${COLOR.GREY};
  border-radius: ${RADIUS};
`;

const Name = styled.p<GenderProps>`
  align-content: center;

  span {
    background-color: ${(props) =>
      props.$gender === "남"
        ? COLOR.MALE_BG
        : COLOR.FEMALE_BG};
    color: ${(props) =>
      props.$gender === "남" ? COLOR.MALE : COLOR.FEMALE};
    border-radius: ${RADIUS};
    margin-inline: ${SPACING.XS};
    padding: ${SPACING.XS};
    font-size: clamp(10px, 1.5vw, 12px);
  }
`;

const Ticket = styled.p`
  text-align: left;
  align-content: center;
  justify-self: center;
  line-height: normal;
`;

const Checkin = styled(CButton)`
  margin: ${SPACING.M};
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
      <Card>
        <Name $gender={gender}>
          <span>{gender}</span>
          {name}
        </Name>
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
      </Card>
    </div>
  );
}

export default CheckinCard;
