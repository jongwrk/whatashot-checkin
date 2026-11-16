import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/shallow";
//
import { Panel, Text } from "../../../common/common.style";
import { FONTSIZE, SPACING } from "../../../common/theme";
import {
  convDateTime,
  formatPhone,
} from "../../../common/util";
import CBadge from "../../../component/CBadge";
import CCard from "../../../component/CCard";
import {
  DAY_TEXT,
  GENDER_TEXT,
} from "../../../constant/common";
import {
  MEMBER_STATE_COLOR,
  MEMBER_STATE_TEXT,
} from "../../../constant/member";
import type { IMemberSearch } from "../../../model/member";
import { useManagerStore } from "../../../store/manager";
import { useMemberStore } from "../../../store/member";

function Card({ data }: { data: IMemberSearch }) {
  const { managerList, getManagerList } = useManagerStore(
    useShallow((state) => ({
      managerList: state.managerList,
      getManagerList: state.getManagerList,
    })),
  );

  const { getMemberInfo, clearMemberInfo } = useMemberStore(
    useShallow((state) => ({
      getMemberInfo: state.getMemberInfo,
      clearMemberInfo: state.clearMemberInfo,
    })),
  );

  const nav = useNavigate();

  async function clickDetail() {
    if (!data.id) {
      return;
    }

    await clearMemberInfo();
    await getMemberInfo(data.id!);
    nav(`/member/detail/${data.id}`);
  }

  function getManagerName(mid: string) {
    return (
      managerList?.find((manager) => manager.id === mid)
        ?.name ?? "-"
    );
  }

  useEffect(() => {
    if (!managerList) {
      getManagerList();
    }
  }, [managerList]);

  return (
    <CCard.Click
      column="2fr 1fr 3fr 2fr 1fr 1fr"
      mobile="1fr 1fr 2fr"
      onClick={clickDetail}
    >
      <Panel>
        <Text $align="left">
          {data.name}
          <CBadge>{GENDER_TEXT[data.gender ?? ""]}</CBadge>
        </Text>
        <Text $size={FONTSIZE.S} $align="left">
          {formatPhone(data.phone ?? "-")}
        </Text>
      </Panel>

      <CBadge
        $color={MEMBER_STATE_COLOR[data.state ?? "UNKNOWN"]}
        $size={FONTSIZE.S}
        $padding={SPACING.S}
      >
        {MEMBER_STATE_TEXT[data.state ?? "UNKNOWN"]}
      </CBadge>

      <Text $align="left">
        {data.ticket
          ? `[${data.ticket.format === "REGULAR" ? "🟧 정규" : "⬛ 쿠폰"}/${data.ticket.lesson === "PRIVATE" ? "개인" : "그룹"}] ${data.ticket.format === "REGULAR" ? "주" : "월"} ${data.ticket.format === "REGULAR" ? data.ticket.weeklyCount : data.ticket.monthlyCount}회 | 총 ${data.ticket.totalCount}회`
          : "-"}
        <br />
        {data.targetDayList
          ?.map((day) => DAY_TEXT[day])
          .join(", ")}
      </Text>

      <Panel>
        <Text $align="left" $isDesktop>
          {data.ticket && data.ticket.startDt
            ? `${convDateTime(data.ticket.startDt.toDate())}`
            : "-"}
        </Text>
        <Text $align="left" $isDesktop>
          {data.ticket && data.ticket.endDt
            ? `~${convDateTime(data.ticket.endDt.toDate())}`
            : ""}
        </Text>
      </Panel>
      <Text $isDesktop>
        {data.ticket
          ? `${data.ticket.remainCount} 회`
          : "-"}
      </Text>
      <Text $isDesktop>
        {getManagerName(data.mid ?? "")}
      </Text>
    </CCard.Click>
  );
}

export default Card;
