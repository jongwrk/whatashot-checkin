import {
  Grid,
  InnerText,
  Text,
} from "../../../common/common.style";
import { COLOR, FONTSIZE } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";

function ResetManagerAlert({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <CModal title="직원 비밀번호 초기화">
      <Grid>
        <Text>비밀번호 초기화 링크를 발송했습니다.</Text>
        <Text>
          <InnerText $color={COLOR.PRIMARY}>
            메일함을 확인
          </InnerText>
          하세요.
        </Text>
        <br />
        <Text $size={FONTSIZE.S}>
          💡 비밀번호를 변경하기 전까지
          <br />
          해당 계정은 로그인할 수 없습니다.
        </Text>
      </Grid>

      <CButton.One
        $bgColor={COLOR.GREY}
        $color={COLOR.WHITE}
        onClick={onClose}
      >
        확인
      </CButton.One>
    </CModal>
  );
}

export default ResetManagerAlert;
