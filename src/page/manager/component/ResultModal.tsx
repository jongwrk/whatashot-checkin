import {
  GCInput,
  GCInputHead,
  GCModalOneButton,
  GCModalTitle,
  GHWrapper,
  GText,
  GWrapperMediumWidth,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import CModal from "../../../component/CModal";

function ResultModal({ onClick }: { onClick: () => void }) {
  return (
    <CModal>
      <GCModalTitle>직원 등록 완료</GCModalTitle>

      <GWrapperMediumWidth>
        <GHWrapper>
          <GCInputHead>아이디</GCInputHead>
          <GCInput
            value="user@mail.com"
            disabled
            $borderColor={COLOR.LIGHT}
          ></GCInput>
        </GHWrapper>
        <GHWrapper>
          <GCInputHead>비밀번호</GCInputHead>
          <GCInput
            value="temp password"
            disabled
            $borderColor={COLOR.LIGHT}
          ></GCInput>
        </GHWrapper>

        <div>
          <GText color={COLOR.DANGER}>
            임시 비밀번호로 생성한 계정이므로
          </GText>
          <GText color={COLOR.DANGER}>
            비밀번호 재설정 버튼을 눌러 링크를 전달하세요.
          </GText>
        </div>
      </GWrapperMediumWidth>

      <GCModalOneButton
        $bgColor={COLOR.GREY}
        $color={COLOR.WHITE}
        onClick={onClick}
      >
        확인
      </GCModalOneButton>
    </CModal>
  );
}

export default ResultModal;
