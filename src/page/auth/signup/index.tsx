import { useState, type ChangeEvent } from "react";
import styled from "styled-components";
//
import {
  Grid,
  HiddenRadio,
  Text,
} from "../../../common/common.style";
import { GENDER_LIST } from "../../../common/constant";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import { CInput } from "../../../component/CInput";
import CRadio from "../../../component/CRadio";
import PrivacyModal from "../../../component/PrivacyModal";
import TermsModal from "../../../component/TermsModal";
import { useLoadingStore } from "../../../store/loading";
import { Container } from "../auth.style";

const AgreeCheck = styled.label<{ $isAgree: boolean }>`
  text-align: center;
  align-content: center;

  cursor: pointer;

  span {
    color: ${({ $isAgree }) =>
      $isAgree ? COLOR.PRIMARY : COLOR.GREY};
    opacity: 0.8;
  }
`;

function AuthSignup() {
  const { testLoading } = useLoadingStore();

  const [gender, setGender] = useState("MALE");
  const [isShowPrivacy, setIsShowPrivacy] = useState(false);
  const [isShowTerms, setIsShowTerms] = useState(false);
  const [isAgreePrivacy, setIsAgreePrivacy] =
    useState(false);
  const [isAgreeTerms, setIsAgreeTerms] = useState(false);

  function changeGender(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setGender(newValue);
  }

  function clickSubmit() {
    console.log("click button ", gender);
    console.log("privacy ", isAgreePrivacy);
    console.log("terms ", isAgreeTerms);

    testLoading();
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
      <Text $align="left">
        왓어샷에 오신 회원님을 환영합니다!
      </Text>
      <Text $align="left">
        개인정보 처리방침과 회원 이용약관에 동의하신 후
        <br />
        "제출하기"를 누르면 회원 등록이 완료됩니다.
      </Text>
      <Grid>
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
        <CRadio
          name="gender"
          value={gender}
          onChange={changeGender}
          option={GENDER_LIST}
        />
      </Grid>

      <Grid>
        <AgreeCheck
          $isAgree={isAgreePrivacy}
          onClick={clickPrivacy}
        >
          개인정보 처리방침 <span>[동의]</span>
          <HiddenRadio id="privacy" />
        </AgreeCheck>
        <AgreeCheck
          $isAgree={isAgreeTerms}
          onClick={clickTerms}
        >
          회원 이용약관 <span>[동의]</span>
        </AgreeCheck>
      </Grid>

      <CButton.Normal
        $bgColor={COLOR.PRIMARY}
        $color={COLOR.WHITE}
        onClick={clickSubmit}
      >
        제출하기
      </CButton.Normal>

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
