import {
  GCModalBottom,
  GCModalTitle,
  GWrapperMediumWidth,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import CModal from "../../../component/CModal";

function AddMemberModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: () => void;
}) {
  return (
    <CModal>
      <GCModalTitle>신규 회원 등록</GCModalTitle>

      <GWrapperMediumWidth></GWrapperMediumWidth>

      <GCModalBottom>
        <div></div>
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
          onClick={onSubmit}
        >
          등록
        </CButton>
      </GCModalBottom>
    </CModal>
  );
}

export default AddMemberModal;
