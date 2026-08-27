import { useState } from "react";
import type { ITicketInfo } from "..";
import {
  Grid,
  RightPanel,
} from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";
import TicketInfo from "./TicketInfo";

function DetailModal({
  onClose,
  onDelete,
  onSave,
  data,
}: {
  onClose: () => void;
  onDelete: () => void;
  onSave: (data: ITicketInfo) => void;
  data: ITicketInfo;
}) {
  const [ticketInfo, setTicketInfo] =
    useState<ITicketInfo>(data);

  return (
    <CModal title="회원권 상세 정보">
      <TicketInfo
        data={ticketInfo}
        setData={setTicketInfo}
      />

      <Grid $column="1fr 1fr">
        <CButton.Border
          $color={COLOR.DANGER}
          $borderColor={COLOR.GREY}
          $align="left"
          onClick={onDelete}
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
            onClick={() => onSave(ticketInfo)}
          >
            저장
          </CButton.Normal>
        </RightPanel>
      </Grid>
    </CModal>
  );
}

export default DetailModal;
