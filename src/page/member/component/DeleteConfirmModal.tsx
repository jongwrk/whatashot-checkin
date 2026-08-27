import {
  Grid,
  InnerText,
  RightPanel,
  Text,
} from "../../../common/common.style";
import { COLOR, FONTSIZE } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";

function DeleteConfirmModal({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <CModal title="회원 삭제">
      <Grid>
        <Text $size={FONTSIZE.S}>
          💡 삭제한 회원은 복구가 불가하며,
          <br />
          재가입 시 대표 승인이 있어야 합니다.
        </Text>
      </Grid>

      <Text>
        정말로{" "}
        <InnerText $color={COLOR.DANGER}>삭제</InnerText>
        하시겠습니까?
      </Text>

      <RightPanel>
        <CButton.Border
          $borderColor={COLOR.GREY}
          onClick={onCancel}
        >
          취소
        </CButton.Border>
        <CButton.Normal
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={onConfirm}
        >
          확인
        </CButton.Normal>
      </RightPanel>
    </CModal>
  );
}

export default DeleteConfirmModal;
