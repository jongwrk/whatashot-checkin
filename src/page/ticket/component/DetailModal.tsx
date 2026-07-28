import type { ITicketInfo } from "..";
import {
  CModalBottom,
  CModalTitle,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import CModal from "../../../component/CModal";
import TicketInfo from "./TicketInfo";

function DetailModal({
  onClose,
  onSave,
  ticketInfo,
}: {
  onClose: () => void;
  onSave: () => void;
  ticketInfo?: ITicketInfo;
}) {
  return (
    <CModal>
      <CModalTitle>회원권 상세 정보</CModalTitle>

      <TicketInfo data={ticketInfo} />

      <CModalBottom>
        <div></div>
        <CButton
          $bgColor={COLOR.GREY}
          $color={COLOR.WHITE}
          onClick={onClose}
        >
          취소
        </CButton>
        <CButton
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={onSave}
        >
          저장
        </CButton>
      </CModalBottom>
    </CModal>
  );
}

export default DetailModal;
