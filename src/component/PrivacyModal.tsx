//
import {
  GCModalOneButton,
  GCModalTitle,
  GText,
} from "../common/global.style";
import { COLOR } from "../common/theme";
import CModal from "./CModal";
import { Subtitle } from "./component.style";

function PrivacyModal({
  onClick,
  color,
  label,
}: {
  onClick: () => void;
  color: string;
  label: string;
}) {
  return (
    <CModal>
      <GCModalTitle>개인정보 처리방침</GCModalTitle>

      <div>
        <Subtitle>제1조 (총칙)</Subtitle>
        <GText>
          1. 왓어샷 테니스장 강남점(이하 '테니스장')은
          개인정보 보호법 등 관련 법령을 준수하며, 회원의
          개인정보를 보호하고 이와 관련한 고충을 신속하고
          원활하게 처리할 수 있도록 하기 위하여 다음과 같이
          개인정보 처리방침을 수립·공개합니다.
        </GText>
        <GText>
          2. 본 개인 정보 처리 방침은 ‘테니스장’의 회원 등록
          시스템을 이용하는 회원에게 적용됩니다.
        </GText>
      </div>

      <div>
        <Subtitle>
          제2조 (개인정보의 수집 및 이용 목적)
        </Subtitle>
        <GText>
          ‘테니스장’은 다음의 목적을 위해 개인정보를
          처리합니다. 처리하고 있는 개인정보는 다음의 목적
          이외의 용도로는 이용되지 않으며, 이용 목적이
          변경되는 경우에는 개인정보 보호법 제18조에 따라
          별도의 동의를 받는 등 필요한 조치를 이행할
          예정입니다.
        </GText>
        <GText>
          1. 회원 가입 의사 확인, 회원 등록 및 식별, 회원
          자격 유지·관리
        </GText>
        <GText>
          2. 출석 체크 및 회원권 잔여 횟수 관리·차감
        </GText>
        <GText>
          3. 이용 관련 중요 고지사항 전달, 민원 처리, 긴급
          연락 등
        </GText>
      </div>

      <div>
        <Subtitle>제3조 (수집하는 개인정보 항목)</Subtitle>

        <GText>
          ‘테니스장’은 회원 등록 및 서비스 제공을 위해
          아래와 같은 최소한의 개인정보를 수집하고 있습니다.
        </GText>
        <GText>
          *필수 항목: 이름, 성별, 연락처(휴대폰 번호)
        </GText>
      </div>

      <div>
        <Subtitle>
          제4조 (개인정보의 보유 및 이용 기간)
        </Subtitle>
        <GText>
          1. ‘테니스장’은 법령에 따른 개인정보 보유·이용기간
          또는 회원으로부터 개인정보를 수집 시에 동의받은
          개인정보 보유·이용기간 내에서 개인정보를
          처리·보유합니다.
        </GText>
        <GText>
          2. 회원의 개인정보는 서비스 이용 종료일(회원권
          만료일 또는 최종 레슨 이용일)로부터 1년간 보관 후
          지체 없이 파기합니다. 이는 휴면 회원의 재등록 편의
          및 레슨 이용 내역(출석·차감) 관련 분쟁 해결을 위한
          것입니다. 단, 회원의 별도 탈퇴 요청 및 즉시 파기
          요구가 있을 경우 지체 없이 파기합니다.
        </GText>
        <GText>
          3. 단, 상법, 전자상거래 등에서의 소비자보호에 관한
          법률 등 관계 법령의 규정에 의하여 보존할 필요가
          있는 경우, ‘테니스장’은 해당 법령에서 정한 기간
          동안 회원 정보를 보관합니다. (예: 계약 또는
          청약철회 등에 관한 기록: 5년, 소비자의 불만 또는
          처리에 관한 기록: 3년)
        </GText>
      </div>

      <div>
        <Subtitle>
          제5조 (개인정보의 파기 절차 및 방법)
        </Subtitle>
        <GText>
          1. ‘테니스장’은 개인정보 보유기간의 경과, 처리목적
          달성 등 개인정보가 필요 없게 되었을 때에는 지체
          없이 해당 개인정보를 파기합니다.
        </GText>
        <GText>
          2. 전자적 파일 형태로 저장된 개인정보는 기록을
          재생할 수 없는 기술적 방법을 사용하여 삭제하며,
          종이 문서에 출력된 개인정보는 분쇄기로 분쇄하거나
          소각을 통하여 파기합니다.
        </GText>
      </div>

      <div>
        <Subtitle>
          제6조 (이용자의 권리·의무 및 그 행사방법)
        </Subtitle>
        <GText>
          1. 회원은 ‘테니스장’에 대해 언제든지 개인정보
          열람·정정·삭제·처리정지 요구 등의 권리를 행사할 수
          있습니다.
        </GText>
        <GText>
          2. 권리 행사는 ‘테니스장’에 서면, 전화, 전자우편
          등을 통하여 하실 수 있으며 ‘테니스장’은 이에 대해
          지체 없이 조치하겠습니다.
        </GText>
      </div>

      <div>
        <Subtitle>
          제7조 (개인정보의 안전성 확보 조치)
        </Subtitle>
        <GText>
          ‘테니스장’은 회원의 개인정보를 취급함에 있어 분실,
          도난, 유출, 변조 또는 훼손되지 않도록 코치 등
          관리자 권한 제한, 비밀번호 설정 등 안전성 확보를
          위해 필요한 기술적·관리적 조치를 취하고 있습니다.
        </GText>
      </div>

      <div>
        <Subtitle>
          제8조 (개인정보 보호책임자 및 고충처리 부서)
        </Subtitle>
        <GText>
          ‘테니스장’은 개인정보 처리에 관한 업무를 총괄해서
          책임지고, 개인정보 처리와 관련한 이용자의 불만처리
          및 피해구제 등을 위하여 아래와 같이 개인정보
          보호책임자를 지정하고 있습니다.
        </GText>
        <GText>
          *개인정보 보호책임자: 왓어샷 테니스장 강남점
        </GText>
        <GText>*연락처: fanlisa0719@gmail.com</GText>
      </div>

      <div>
        <Subtitle>
          제9조 (동의 거부 권리 및 불이익 고지)
        </Subtitle>
        <GText>
          귀하는 개인정보 수집 및 이용에 대한 동의를 거부할
          권리가 있습니다. 단, 동의를 거부하실 경우 시스템을
          통한 회원 등록, 출석 체크 및 회원권 차감 기능
          이용이 불가능하므로 ‘테니스장’ 이용(레슨 수강
          등)이 제한될 수 있습니다.
        </GText>
      </div>

      <GCModalOneButton
        $bgColor={color}
        $color={COLOR.WHITE}
        onClick={onClick}
      >
        {label}
      </GCModalOneButton>
    </CModal>
  );
}

export default PrivacyModal;
