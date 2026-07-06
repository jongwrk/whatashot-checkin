import { useState } from "react";
import styled from "styled-components";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import CIcon from "../../../component/CIcon";
import CRadioGender from "../../../component/CRadioGender";
import {
  AuthForm,
  AuthInput,
  Container,
  Label,
  Wrapper,
} from "../auth.style";

const AgreeLabel = styled.label`
  display: flex;
  margin-bottom: 10px;
  padding-left: 0px;
  align-items: center;
  gap: 8px;

  cursor: pointer;
`;

function AuthSignup() {
  const [gender, setGender] = useState("male");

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

        <AgreeLabel>
          <CIcon $bgColor={COLOR.WHITE}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
          </CIcon>
          개인정보 처리방침
        </AgreeLabel>

        <AgreeLabel>
          <CIcon $bgColor={COLOR.WHITE}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
          </CIcon>
          회원 이용약관{" "}
        </AgreeLabel>

        <AuthForm>
          <AuthInput placeholder="아이디를 입력하세요." />
          <AuthInput placeholder="핸드폰 번호를 입력하세요." />
          <CRadioGender
            name="gender"
            value={gender}
            onChange={changeGender}
            option={[
              { label: "남", value: "male" },
              { label: "여", value: "female" },
            ]}
          ></CRadioGender>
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
    </Container>
  );
}

export default AuthSignup;
