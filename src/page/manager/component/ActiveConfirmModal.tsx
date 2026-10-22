import {
  Grid,
  InnerText,
  RightPanel,
  Text,
} from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";
import type { IManager } from "../../../model/manager";

function ActiveConfirmModal({
  data,
  onCancel,
  onConfirm,
}: {
  data: IManager;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <CModal title="직원 상태 변경">
      <Grid>
        <Text>
          현재 "{data.name}" 님의 계정은{" "}
          {data.isActive ? "사용 중" : "정지 상태"} 입니다.
        </Text>
        <Text>
          이 계정을
          <InnerText
            $color={
              data.isActive ? COLOR.DANGER : COLOR.SAFE
            }
          >
            {data.isActive ? "정지" : "사용"}
          </InnerText>
          하시겠습니까?
        </Text>
      </Grid>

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

export default ActiveConfirmModal;
