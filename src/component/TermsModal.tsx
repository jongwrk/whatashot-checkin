import {
  GCModalOneButton,
  GCModalTitle,
  GText,
} from "../common/global.style";
import { COLOR } from "../common/theme";
import CModal from "./CModal";
import { Subtitle } from "./component.style";

function TermsModal({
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
      <GCModalTitle>회원 이용약관</GCModalTitle>

      <div>
        <Subtitle>제1조 (목적)</Subtitle>
        <GText>
          본 약관은 왓어샷 강남 테니스장(이하 ‘테니스장’)과
          ‘테니스장’의 레슨 및 시설을 이용하는 회원 간의
          권리와 의무, 이용 조건 및 절차에 관한 사항을
          규정함을 목적으로 합니다.
        </GText>
      </div>

      <div>
        <Subtitle>제2조 (회원권 유효기간)</Subtitle>
        <GText>
          1. 회원이 구매한 레슨 및 이용권(이하 '회원권')은
          지정된 유효기간 내에만 사용이 가능합니다.
        </GText>
        <GText>
          2. 유효기간은 결제일(또는 상호 합의하에 지정한
          레슨 시작일)로부터 적용되며, 구체적인 기준은
          다음과 같습니다.
        </GText>
        <GText>예시:</GText>
        <GText>
          [정규] 주 1회 총 4회 권: 결제일(또는 레슨
          시작일)로부터 1개월
        </GText>
        <GText>
          [쿠폰] 총 10회 권: 결제일(또는 레슨 시작일)로부터
          2개월
        </GText>
        <GText>
          3. 유효기간이 경과한 회원권의 잔여 횟수는 자동으로
          소멸되며, 소멸된 횟수에 대해서는 연장이나 보상,
          환불이 불가능합니다.
        </GText>
      </div>

      <div>
        <Subtitle>제3조 (양도 및 이관 금지)</Subtitle>
        <GText>
          1. 회원이 구매한 회원권은 명의자 본인만 이용이
          가능하며, 타인에게 양도, 대여, 매매 또는 이관할 수
          없습니다. (직계가족 및 형제·자매를 포함한 모든
          제3자에게 양도 불가)
        </GText>
        <GText>
          2. 회원이 사전에 대리 수강이나 양도를 요청하더라도
          ‘테니스장’은 이를 거부할 수 있으며, 무단으로
          타인에게 이용하게 한 경우 회원 자격이 상실되거나
          이용이 제한될 수 있습니다.
        </GText>
      </div>

      <div>
        <Subtitle>
          제4조 (환불 규정 및 환불 불가 조건)
        </Subtitle>
        <GText>
          1. 회원은 개인 사정 등으로 레슨을 지속할 수 없는
          경우 환불을 요청할 수 있습니다. 단, 환불 금액
          산정은 관련 법령(체육시설의 설치·이용에 관한 법률
          등)의 기준을 따릅니다.
        </GText>
        <GText>
          다음 각 호의 경우에는 환불이 절대 불가능합니다.
        </GText>
        <GText>
          *회원권의 유효기간이 완전히 경과한 경우
        </GText>
        <GText>
          *회원의 귀책 사유로 인해 사전 연락 없이 레슨에
          결석하여 횟수가 이미 차감된 경우
        </GText>
        <GText>
          *이벤트, 프로모션 등을 통해 '환불 불가'를 사전
          고지하고 특약으로 구매한 상품인 경우
        </GText>
        <GText>
          3. 정상적인 환불 진행 시, 회원이 납부한 총금액에서
          이미 이용한 횟수의 정가(정상가) 기준 금액 및
          위약금(총 결제 금액의 10%)을 차감한 후 잔액을
          환불합니다.
        </GText>
      </div>

      <div>
        <Subtitle>제5조 (출석 체크 및 예약 변경)</Subtitle>
        <GText>
          1. ‘테니스장’은 효율적인 횟수 관리를 위해 전산
          시스템을 통한 출석 체크를 진행하며, 코치가 직접
          잔여 횟수를 차감합니다.
        </GText>
        <GText>
          2. 레슨 예약의 변경 및 취소는 ‘테니스장’이 정한
          사전 고지 시간(예: 레슨 전날 18시까지) 이내에만
          가능하며, 당일 무단 결석 시에는 레슨을 정상 이행한
          것으로 간주하여 횟수가 차감됩니다.
        </GText>
      </div>

      <div>
        <Subtitle>제6조 (손해배상 및 면책 조항)</Subtitle>
        <GText>
          1. 회원이 고의 또는 과실로 ‘테니스장’의 시설물,
          장비(볼 머신, 라켓 등)를 파손하거나 손해를 입힌
          경우, 회원은 그에 따른 손해를 전액 배상해야
          합니다.
        </GText>
        <GText>
          2. 회원이 ‘테니스장’ 내에 보관한 소지품 및
          귀중품의 도난, 분실, 훼손에 대해서는 ‘테니스장’의
          고의 또는 중과실이 없는 한 책임을 지지 않습니다.
        </GText>
        <GText>
          3. 회원은 개인의 건강 상태(기왕증 등)를 고려하여
          운동해야 하며, 코치의 지시에 따르지 않거나 본인
          부주의로 발생한 부상 및 사고에 대하여 ‘테니스장’은
          손해배상 책임을 지지 않습니다.
        </GText>
      </div>

      <div>
        <Subtitle>제7조 (휴관 및 운영 변경)</Subtitle>
        <GText>
          1. ‘테니스장’은 법정공휴일, 정기 휴무일, 시설의
          보수·점검, 천재지변, 또는 기타 운영상 불가피한
          사유가 발생할 경우 휴관하거나 운영 시간을 변경할
          수 있습니다.
        </GText>
        <GText>
          2. 제1항의 사유로 사전에 고지된 휴관 기간은 회원권
          유효기간 산정에서 제외(그 기간만큼 유효기간 자동
          연장)됩니다.
        </GText>
      </div>

      <div>
        <Subtitle>제8조 (분쟁의 해결 및 관할법원)</Subtitle>
        <GText>
          1. 본 약관과 관련하여 ‘테니스장’과 회원 간에
          발생한 분쟁은 상호 합의하여 원만하게 해결하되,
          합의가 이루어지지 아니할 경우 관계 법령 및 일반
          상관례에 따릅니다.
        </GText>
        <GText>
          2. 본 약관 및 이용 계약과 관련하여 발생한 소송의
          관할법원은 ‘테니스장’ 소재지를 관할하는 법원(또는
          서울중앙지방법원)으로 합니다.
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

export default TermsModal;
