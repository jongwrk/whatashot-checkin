import type { ReactNode } from "react";
import { Grid } from "../common/common.style";
import { COLOR } from "../common/theme";
import CButton from "./CButton";
import CModal from "./CModal";

function DeleteConfirmModal({
  children,
  onCancel,
  onConfirm,
}: {
  children: ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <CModal title="회원 삭제">
      {children}

      <Grid $column="1fr 1fr">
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
          삭제
        </CButton.Normal>
      </Grid>
    </CModal>
  );
}

export default DeleteConfirmModal;
