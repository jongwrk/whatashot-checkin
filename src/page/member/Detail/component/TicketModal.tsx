import { useState } from "react";
//
import { Timestamp } from "firebase/firestore";
import {
  Grid,
  RightPanel,
} from "../../../../common/common.style";
import { COLOR } from "../../../../common/theme";
import CButton from "../../../../component/CButton";
import CModal from "../../../../component/CModal";
import type { IMemberTicket } from "../../../../model/member";
import TicketInfo from "./TicketInfo";

function TicketModal({
  mode,
  data,
  uid,
  onSubmit,
  onDelete,
  onClose,
}: {
  mode: string;
  data: IMemberTicket | null;
  uid?: string;
  onSubmit: (mode: string, data: IMemberTicket) => void;
  onDelete?: (utid?: string) => void;
  onClose: () => void;
}) {
  const today = new Date();

  const [memberTicketInfo, setMemberTicketInfo] =
    useState<IMemberTicket>(
      data ?? {
        uid: uid,
        format: "REGULAR",
        weeklyCount: 0,
        monthlyCount: 0,
        totalCount: 0,
        remainCount: 0,
        startDt: Timestamp.fromDate(today),
        endDt: Timestamp.fromDate(
          new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate() + 30,
          ),
        ),
      },
    );

  function clickDelete() {
    if (mode === "EDIT" && onDelete) {
      onDelete(data?.id);
    }
  }

  function clickSave() {
    onSubmit("EDIT", memberTicketInfo);
  }

  function clickAdd() {
    onSubmit("ADD", memberTicketInfo);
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
            {(memberTicketInfo.state === "USE" ||
              memberTicketInfo.state === "") && (
              <CButton.Normal
                $bgColor={COLOR.PRIMARY}
                $color={COLOR.WHITE}
                onClick={clickSave}
              >
                저장
              </CButton.Normal>
            )}
          </RightPanel>
        </Grid>
      )}
    </CModal>
  );
}

export default TicketModal;
