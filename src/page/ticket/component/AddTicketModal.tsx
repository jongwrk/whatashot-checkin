import { useState } from "react";
//
import type { ITicketInfo } from "..";
import { RightPanel } from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";
import TicketInfo from "./TicketInfo";

function AddTicketModal({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (data: ITicketInfo | undefined) => void;
}) {
  const [ticketInfo, setTicketInfo] = useState<ITicketInfo>(
    {
      isRegular: true,
      isGroup: false,
      price: 240000,
      weeklyCount: 1,
      totalCount: 4,
      managerList: [],
    },
  );

  return (
    <CModal title="회원권 등록">
      <TicketInfo
        data={ticketInfo}
        setData={setTicketInfo}
      />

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
          onClick={() => onAdd(ticketInfo)}
        >
          저장
        </CButton.Normal>
      </RightPanel>
    </CModal>
  );
}

export default AddTicketModal;
