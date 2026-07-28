import {
  CModalBottom,
  CModalTitle,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import CModal from "../../../component/CModal";
import TicketInfo from "./TicketInfo";

function AddTicketModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: () => void;
}) {
  return (
    <CModal>
      <CModalTitle>회원권 추가</CModalTitle>

      <TicketInfo />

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

export default AddTicketModal;
