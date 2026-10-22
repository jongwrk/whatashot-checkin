import {
  Content,
  RightPanel,
} from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";
import Info from "./Info";

function AddModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: () => void;
}) {
  return (
    <CModal title="신규 회원 등록">
      <Content $overflow="visible">
        <Info data={null} />
      </Content>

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
          onClick={onSubmit}
        >
          등록
        </CButton.Normal>
      </RightPanel>
    </CModal>
  );
}

export default AddModal;
