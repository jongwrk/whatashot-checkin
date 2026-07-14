import { useState } from "react";
import styled from "styled-components";
//
import { CInput } from "../../../common/global.style";
import { COLOR, SPACING } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import { HiddenRadio } from "../../../component/component.style";
import CRadioGender from "../../../component/CRadioGender";
import PrivacyModal from "../../../component/PrivacyModal";
import TermsModal from "../../../component/TermsModal";
import {
  AuthForm,
  Container,
  Wrapper,
} from "../auth.style";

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

  const [isAgreePrivacy, setIsAgreePrivacy] =
    useState(false);
  const [isAgreeTerms, setIsAgreeTerms] = useState(false);

  function changeGender() {
    if (gender === "male") {
      setGender("female");
    } else {
      setGender("male");
    }
  }

  function clickSubmit() {
    console.log("click button ", gender);
    console.log("privacy ", isAgreePrivacy);
    console.log("terms ", isAgreeTerms);
  }

  function clickPrivacy() {
    setIsShowPrivacy(true);
  }

  function clickTerms() {
    setIsShowTerms(true);
  }

  function handleClose(type: string) {
    if (type === "privacy") {
      setIsAgreePrivacy(true);
      setIsShowPrivacy(false);
    } else {
      setIsAgreeTerms(true);
      setIsShowTerms(false);
    }

    console.log(isAgreePrivacy);
    console.log(isAgreeTerms);
  }

  return (
    <Container>
      <Wrapper>
        <p>
          왓어샷에 오신 회원님을 환영합니다!
          <br />
          <br />
          개인정보 처리방침과 회원 이용약관에 동의하신 후
          <br />
          "제출하기"를 누르면 회원 등록이 완료됩니다.
        </p>

        <AuthForm>
          <CInput
            name="username"
            autoComplete="name"
            placeholder="이름을 입력하세요."
            required
          />
          <CInput
            name="phone"
            autoComplete="phone"
            placeholder="핸드폰 번호를 입력하세요."
            required
          />
          <CRadioGender
            name="gender"
            value={gender}
            $bgColor="white"
            $borderColor="white"
            onChange={changeGender}
            option={[
              { label: "남", value: "male" },
              { label: "여", value: "female" },
            ]}
          ></CRadioGender>

          <AgreeWrapper>
            <AgreeCheck onClick={clickPrivacy}>
              개인정보 처리방침{" "}
              <span
                style={{
                  color: isAgreePrivacy
                    ? COLOR.PRIMARY
                    : COLOR.GREY,
                }}
              >
                [동의]
              </span>
              <HiddenRadio id="privacy" />
            </AgreeCheck>
            <AgreeCheck onClick={clickTerms}>
              회원 이용약관{" "}
              <span
                style={{
                  color: isAgreeTerms
                    ? COLOR.PRIMARY
                    : COLOR.GREY,
                }}
              >
                [동의]
              </span>
            </AgreeCheck>
          </AgreeWrapper>

          <CButton
            $bgColor={COLOR.PRIMARY}
            $color={COLOR.WHITE}
            onClick={clickSubmit}
          >
            제출하기
          </CButton>
        </AuthForm>
      </Wrapper>

      {isShowPrivacy && (
        <PrivacyModal
          onClick={() => handleClose("privacy")}
          color={COLOR.PRIMARY}
          label="동의"
        />
      )}
      {isShowTerms && (
        <TermsModal
          onClick={() => handleClose("terms")}
          color={COLOR.PRIMARY}
          label="동의"
        />
      )}
    </Container>
  );
}

export default AuthSignup;
