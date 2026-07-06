import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import {
  AuthForm,
  AuthInput,
  Container,
  Label,
  Wrapper,
} from "../auth.style";

function AuthSignin() {
  function clickLogin() {
    console.log("click button");
  }

  return (
    <Container>
      <Wrapper>
        <Label>
          부여 받은 ID / PW 입력 후 로그인 해주세요. <br />
          로그인이 되지 않을 경우, 대표님께 문의 바랍니다.
        </Label>
        <AuthForm>
          <AuthInput
            name="id"
            type="email"
            placeholder="아이디를 입력하세요."
            required
          />
          <AuthInput
            name="pw"
            typeof="password"
            placeholder="패스워드를 입력하세요."
            type="password"
            required
          />
          <CButton
            $bgColor={COLOR.PRIMARY}
            $color={COLOR.WHITE}
            onClick={clickLogin}
            type="button"
          >
            로그인
          </CButton>
        </AuthForm>
      </Wrapper>
    </Container>
  );
}

export default AuthSignin;
