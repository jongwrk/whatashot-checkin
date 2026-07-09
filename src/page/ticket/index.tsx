import { useNavigate } from "react-router-dom";
import {
  Add,
  Back,
  Container,
  Head,
  Title,
} from "../../common/global.style";

function TicketIndex() {
  const nav = useNavigate();

  function clickBack() {
    nav("/home", { replace: true });
  }

  return (
    <Container>
      <Head>
        <Back onClick={clickBack}>⬅️뒤로가기</Back>
        <Title>회원권</Title>
        <Add>회원권 추가➕</Add>
      </Head>
    </Container>
  );
}

export default TicketIndex;
