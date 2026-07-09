import { useNavigate } from "react-router-dom";
import {
  Add,
  Back,
  Container,
  Head,
  Title,
} from "../../common/global.style";

function MemberIndex() {
  const nav = useNavigate();

  function clickBack() {
    nav("/home", { replace: true });
  }

  return (
    <Container>
      <Head>
        <Back onClick={clickBack}>⬅️뒤로가기</Back>
        <Title>회원</Title>
        <Add>신규 회원 등록➕</Add>
      </Head>
    </Container>
  );
}

export default MemberIndex;
