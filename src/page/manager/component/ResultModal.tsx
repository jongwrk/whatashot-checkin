import {
  CInput,
  CInputHead,
  CModalOneButton,
  CModalTitle,
  HorizonWrapper,
  Text,
  WrapperMediumWidth,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import CModal from "../../../component/CModal";

function ResultModal({ onClick }: { onClick: () => void }) {
  return (
    <CModal>
      <CModalTitle>직원 등록 완료</CModalTitle>

      <WrapperMediumWidth>
        <HorizonWrapper>
          <CInputHead>아이디</CInputHead>
          <CInput
            value="user@mail.com"
            disabled
            $borderColor={COLOR.GREY}
          ></CInput>
        </HorizonWrapper>
        <HorizonWrapper>
          <CInputHead>비밀번호</CInputHead>
          <CInput
            value="temp password"
            disabled
            $borderColor={COLOR.GREY}
          ></CInput>
        </HorizonWrapper>

        <div>
          <Text color={COLOR.DANGER}>
            임시 비밀번호로 생성한 계정이므로
          </Text>
          <Text color={COLOR.DANGER}>
            비밀번호 재설정 버튼을 눌러 링크를 전달하세요.
          </Text>
        </div>
      </WrapperMediumWidth>

      <CModalOneButton
        $bgColor={COLOR.GREY}
        $color={COLOR.WHITE}
        onClick={onClick}
      >
        확인
      </CModalOneButton>
    </CModal>
  );
}

export default ResultModal;
