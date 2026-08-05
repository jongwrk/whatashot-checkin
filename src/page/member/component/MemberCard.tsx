import { useNavigate } from "react-router-dom";
import styled from "styled-components";
//
import { transparentize } from "polished";
import {
  MEMBER_STATE,
  STATE_COLOR,
  type FilterType,
} from "..";
import {
  GCCard,
  GCGenderName,
  GText,
} from "../../../common/global.style";
import {
  DEVICE,
  FONTSIZE,
  RADIUS,
  SPACING,
} from "../../../common/theme";

const ClickableCard = styled(GCCard)`
  grid-template-columns: 1fr 1fr 1fr 1.5fr 1fr 1fr 1fr;
  text-align: center;
  align-content: center;
  font-size: ${FONTSIZE.SMALL};

  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }

  ${DEVICE.MOBILE} {
    grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
  }
`;

const NameGenderPhone = styled(GCGenderName)`
  text-align: left;
  padding-left: 4px;
`;

const Info = styled(GText)<{
  align?: string;
  display?: string;
}>`
  align-content: center;

  text-align: ${({ align }) => align ?? "center"};

  ${DEVICE.MOBILE} {
    display: ${({ display }) => display ?? "auto"};
  }
`;

const StateText = styled.p<{ state: FilterType }>`
  align-self: center;
  justify-self: center;
  padding: ${SPACING.S};
  border-radius: ${RADIUS};

  color: ${({ state }) => STATE_COLOR[state]};
  background-color: ${({ state }) =>
    transparentize(0.9, STATE_COLOR[state])};
`;

function MemberCard({
  data,
}: {
  data: {
    id: string;
    name: string;
    phone: string;
    gender: string;
    state: FilterType;
    manager: string;
    ticket: string;
    targetDate: string;
    expireDt: string;
    remainDay: number;
    remainCount: number;
  };
}) {
  const nav = useNavigate();

  function clickDetail() {
    nav(`/member/detail/${data.id}`);
  }

  return (
    <ClickableCard onClick={clickDetail}>
      <NameGenderPhone $gender={data.gender}>
        {data.name}
        <span>{data.gender === "male" ? "남" : "여"}</span>
        <br />
        {data.phone}
      </NameGenderPhone>
      <StateText state={data.state}>
        {MEMBER_STATE[data.state]}
      </StateText>
      <Info>{data.manager}</Info>
      <Info align="left">
        {data.ticket}
        <br />({data.targetDate})
      </Info>
      <Info align="left" display="none">
        {data.expireDt}
      </Info>
      <Info display="none">{data.remainDay}</Info>
      <Info display="none">{data.remainCount}</Info>
    </ClickableCard>
  );
}

export default MemberCard;
