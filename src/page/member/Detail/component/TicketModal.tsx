import { useState } from "react";
//
import {
  Grid,
  RightPanel,
} from "../../../../common/common.style";
import { COLOR } from "../../../../common/theme";
import CButton from "../../../../component/CButton";
import CModal from "../../../../component/CModal";
import { useLoadingStore } from "../../../../store/loading";
import TicketInfo from "./TicketInfo";

function TicketModal({
  mode,
  data,
  onClose,
}: {
  mode: string;
  data?: {
    ttid: string;
    mid: string;
    manager: string;
    format: string;
    lesson: string;
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    remainCount: number;
    startDt: Date;
    endDt: Date;
    expire: number;
    state: string;
  };
  onClose: () => void;
}) {
  const { testLoading } = useLoadingStore();

  const [memberTicketInfo, setMemberTicketInfo] = useState(
    data ?? {
      ttid: "",
      mid: "",
      manager: "",
      format: "REGULAR",
      lesson: "PRIVATE",
      weeklyCount: 0,
      monthlyCount: 0,
      totalCount: 0,
      remainCount: 0,
      startDt: new Date(),
      endDt: new Date(
        new Date().setDate(new Date().getDate() + 30),
      ),
      expire: 0,
      state: "",
    },
  );

  function clickDelete() {
    testLoading();

    /// api call

    onClose();
  }

  function clickSave() {
    testLoading();

    /// api call
    console.log(memberTicketInfo);

    onClose();
  }

  function clickAdd() {
    testLoading();

    /// api call

    // function handleSave() {
    //   if (!ticket || !manager) {
    //     return;
    //   }

    //   // 두 날짜 간의 차이(밀리초)를 일(Day) 단위로 변환
    //   const diffTime =
    //     endDate.getTime() - startDate.getTime();
    //   const diffDate =
    //     Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

    //   const data: {
    //     tid: string;
    //     mid: string;
    //     weeklyCount: number;
    //     monthlyCount: number;
    //     totalCount: number;
    //     startDate: Date;
    //     endDate: Date;
    //     expire: number;
    //   } = {
    //     tid: ticket.id,
    //     mid: manager.id,
    //     weeklyCount: ticket.weeklyCount,
    //     monthlyCount: ticket.monthlyCount,
    //     totalCount: ticket.totalCount,
    //     startDate,
    //     endDate,
    //     expire: diffDate,
    //   };

    //   onSave(data);
    // }

    onClose();
  }

  return (
    <CModal
      title={`회원상세 | 회원권 ${mode === "ADD" ? "추가" : "상세"}`}
      overflow="visible"
    >
      <TicketInfo
        data={memberTicketInfo}
        setData={setMemberTicketInfo}
      />

      {mode === "ADD" ? (
        <RightPanel>
          <CButton.Border
            $borderColor={COLOR.GREY}
            onClick={onClose}
          >
            취소
          </CButton.Border>
          <CButton.Normal
            $bgColor={COLOR.PRIMARY}
            $color={COLOR.WHITE}
            onClick={clickAdd}
          >
            추가
          </CButton.Normal>
        </RightPanel>
      ) : (
        <Grid $column="1fr 1fr">
          <CButton.Border
            $color={COLOR.DANGER}
            $borderColor={COLOR.GREY}
            $align="left"
            onClick={clickDelete}
          >
            삭제
          </CButton.Border>
          <RightPanel>
            <CButton.Normal
              $bgColor={COLOR.GREY}
              $color={COLOR.WHITE}
              onClick={onClose}
            >
              닫기
            </CButton.Normal>
            <CButton.Normal
              $bgColor={COLOR.PRIMARY}
              $color={COLOR.WHITE}
              onClick={clickSave}
            >
              저장
            </CButton.Normal>
          </RightPanel>
        </Grid>
      )}
    </CModal>
  );
}

export default TicketModal;
