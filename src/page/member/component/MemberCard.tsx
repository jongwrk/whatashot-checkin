import { useNavigate } from "react-router-dom";
//
import { Panel, Text } from "../../../common/common.style";
import {
  GENDER_TEXT,
  MEMBER_STATE,
  MEMBER_STATE_COLOR,
} from "../../../common/constant";
import { FONTSIZE, SPACING } from "../../../common/theme";
import type {
  MemberGenderType,
  MemberStateType,
} from "../../../common/type";
import CBadge from "../../../component/CBadge";
import CCard from "../../../component/CCard";

function MemberCard({
  data,
}: {
  data: {
    id: string;
    name: string;
    phone: string;
    gender: MemberGenderType;
    state: MemberStateType;
    manager: string;
    ticket: string;
    targetDate: string;
    startDt: string;
    endDt: string;
    remainDay: number;
    remainCount: number;
  };
}) {
  const nav = useNavigate();

  function clickDetail() {
    nav(`/member/detail/${data.id}`);
  }

  return (
    <CCard.Click
      column="2fr 1fr 3fr 2fr 1fr 1fr"
      mobile="1fr 1fr 2fr"
      onClick={clickDetail}
    >
      <Panel>
        <Text $align="left">
          {data.name}
          <CBadge>{GENDER_TEXT[data.gender]}</CBadge>
        </Text>
        <Text $size={FONTSIZE.S} $align="left">
          {data.phone}
        </Text>
      </Panel>

      <CBadge
        $color={MEMBER_STATE_COLOR[data.state]}
        $size={FONTSIZE.S}
        $padding={SPACING.S}
      >
        {MEMBER_STATE[data.state]}
      </CBadge>

      <Text $align="left">
        {data.ticket}
        <br />
        {data.targetDate}
      </Text>

      <Panel>
        <Text $align="left" $isDesktop>
          {data.startDt}
          <br />~{data.endDt}
        </Text>
        <Text $align="left" $isDesktop></Text>
      </Panel>
      <Text $isDesktop>{data.remainCount} 회</Text>
      <Text $isDesktop>{data.manager}</Text>
    </CCard.Click>
  );
}

export default MemberCard;
