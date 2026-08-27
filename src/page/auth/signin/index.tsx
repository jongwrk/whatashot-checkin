import { useNavigate } from "react-router-dom";
//
import { Grid, Text } from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import { CInput } from "../../../component/CInput";
import { Container } from "../auth.style";

function AuthSignin() {
  const nav = useNavigate();

  function clickLogin() {
    console.log("click button");
    nav("/");
  }

  return (
    <Container>
      <Text $align="left">
        부여 받은 ID / PW 입력 후 로그인 해주세요. <br />
        로그인이 되지 않을 경우, 대표님께 문의 바랍니다.
      </Text>
      <form>
        <Grid>
          <CInput
            name="id"
            type="email"
            placeholder="아이디를 입력하세요."
            required
          />
          <CInput
            name="pw"
            typeof="password"
            placeholder="패스워드를 입력하세요."
            type="password"
            required
          />
          <CButton.Normal
            $bgColor={COLOR.PRIMARY}
            $color={COLOR.WHITE}
            onClick={clickLogin}
          >
            로그인
          </CButton.Normal>
        </Grid>
      </form>
    </Container>
  );
}

export default AuthSignin;
