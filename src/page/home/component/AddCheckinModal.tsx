import { COLOR } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import CModal from "../../../component/CModal";
import { CModalTitle } from "../../../component/component.style";

function AddCheckinModal({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <CModal>
      <CModalTitle>출석 추가</CModalTitle>
      <div>
        <CButton
          $bgColor={COLOR.GREY}
          $color={COLOR.WHITE}
          onClick={onCancel}
        >
          취소
        </CButton>
        <CButton
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={onConfirm}
        >
          추가
        </CButton>
      </div>
    </CModal>
  );
}

export default AddCheckinModal;
