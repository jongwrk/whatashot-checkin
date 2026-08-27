import {
  Grid,
  InnerText,
  Text,
} from "../../../common/common.style";
import { COLOR, FONTSIZE } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CModal from "../../../component/CModal";

function AddResultAlert({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <CModal title="직원 등록 완료">
      <Grid $column="1fr 1fr">
        <Text>아이디 </Text>
        <Text $align="left">temp mail address</Text>
        <Text>비밀번호</Text>
        <Text $align="left">temp password</Text>
      </Grid>

      <Text $size={FONTSIZE.S}>
        💡 임시 비밀번호로 생성한 계정이므로
        <br />
        <InnerText $color={COLOR.PRIMARY}>
          "초기화"
        </InnerText>
        버튼을 눌러 링크를 전달하세요.
      </Text>

      <CButton.One
        $bgColor={COLOR.GREY}
        $color={COLOR.WHITE}
        onClick={onClick}
      >
        확인
      </CButton.One>
    </CModal>
  );
}

export default AddResultAlert;
