import { useState } from "react";
import styled from "styled-components";
import { COLOR, SPACING } from "../../../common/theme";
import CButton from "../../../component/CButton";
import { HiddenRadio } from "../../../component/component.style";
import CRadioGender from "../../../component/CRadioGender";
import {
  AuthForm,
  AuthInput,
  Container,
  Label,
  Wrapper,
} from "../auth.style";
import Privacy from "./component/Privacy";
import Terms from "./component/Terms";

const AgreeWrapper = styled.div`
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: ${SPACING.M};
  margin-block: ${SPACING.M};
`;

const AgreeCheck = styled.label`
  opacity: 1;
  text-align: center;
  align-content: center;

  cursor: pointer;

  span {
    color: ${COLOR.GREY};
    opacity: 0.8;
  }
`;

function AuthSignup() {
  const [gender, setGender] = useState("male");
  const [isShowPrivacy, setIsShowPrivacy] = useState(false);
  const [isShowTerms, setIsShowTerms] = useState(false);

  function changeGender() {
    if (gender === "male") {
      setGender("female");
    } else {
      setGender("male");
    }
  }

  function clickSubmit() {
    console.log("click button ", gender);
  }

  function clickPrivacy() {
    setIsShowPrivacy(true);
  }

  function clickTerms() {
    setIsShowTerms(true);
  }

  return (
    <Container>
      <Wrapper>
        <Label>
          왓어샷에 오신 회원님을 환영합니다!
          <br />
          <br />
          개인정보 처리방침과 회원 이용약관에 동의하신 후
          <br />
          "제출하기"를 누르면 회원 등록이 완료됩니다.
        </Label>

        <AuthForm>
          <AuthInput
            name="username"
            autoComplete="name"
            placeholder="이름을 입력하세요."
            required
          />
          <AuthInput
            name="phone"
            autoComplete="phone"
            placeholder="핸드폰 번호를 입력하세요."
            required
          />
          <CRadioGender
            name="gender"
            value={gender}
            onChange={changeGender}
            option={[
              { label: "남", value: "male" },
              { label: "여", value: "female" },
            ]}
          ></CRadioGender>

          <AgreeWrapper>
            <AgreeCheck onClick={clickPrivacy}>
              개인정보 처리방침 <span>[동의]</span>
              <HiddenRadio id="privacy" />
            </AgreeCheck>
            <AgreeCheck onClick={clickTerms}>
              회원 이용약관 <span>[동의]</span>
            </AgreeCheck>
          </AgreeWrapper>

          <CButton
            $bgColor={COLOR.PRIMARY}
            $color={COLOR.WHITE}
            onClick={clickSubmit}
            type="button"
          >
            제출하기
          </CButton>
        </AuthForm>
      </Wrapper>

      {isShowPrivacy && <Privacy />}
      {isShowTerms && <Terms />}
    </Container>
  );
}

export default AuthSignup;
