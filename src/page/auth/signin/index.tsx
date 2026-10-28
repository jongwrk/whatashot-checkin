import {
  useEffect,
  useState,
  type ChangeEvent,
  type SubmitEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/shallow";
//
import { Grid, Text } from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import { CInput } from "../../../component/CInput";
import { useAuthStore } from "../../../store/auth";
import { Container } from "../auth.style";

function AuthSignin() {
  const nav = useNavigate();

  const { user, signin } = useAuthStore(
    useShallow((state) => ({
      user: state.user,
      signin: state.signin,
    })),
  );

  const [id, setId] = useState<string>("");
  const [pw, setPw] = useState<string>("");

  function changeInputId(e: ChangeEvent<HTMLInputElement>) {
    const newInput = e.target.value;
    setId(newInput);
  }

  function changeInputPw(e: ChangeEvent<HTMLInputElement>) {
    const newInput = e.target.value;
    setPw(newInput);
  }

  async function submitLogin(
    e: SubmitEvent<HTMLFormElement>,
  ) {
    e.preventDefault();

    await signin(id, pw);
  }

  useEffect(() => {
    if (user) {
      nav("/");
    }
  }, [user]);

  return (
    <Container>
      <Text $align="left">
        부여 받은 ID / PW 입력 후 로그인 해주세요. <br />
        로그인이 되지 않을 경우, 대표님께 문의 바랍니다.
      </Text>
      <form onSubmit={submitLogin}>
        <Grid>
          <CInput
            name="id"
            type="email"
            placeholder="아이디를 입력하세요."
            required
            value={id}
            onChange={changeInputId}
          />
          <CInput
            name="pw"
            typeof="password"
            placeholder="패스워드를 입력하세요."
            type="password"
            required
            value={pw}
            onChange={changeInputPw}
          />
          <CButton.Normal
            $bgColor={COLOR.PRIMARY}
            $color={COLOR.WHITE}
            type="submit"
          >
            로그인
          </CButton.Normal>
        </Grid>
      </form>
    </Container>
  );
}

export default AuthSignin;
