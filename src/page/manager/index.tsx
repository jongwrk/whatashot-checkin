import { useNavigate } from "react-router-dom";
import {
  Add,
  Back,
  Container,
  Head,
  Title,
} from "../../common/global.style";

function ManagerIndex() {
  const nav = useNavigate();

  function clickBack() {
    nav("/home", { replace: true });
  }

  return (
    <Container>
      <Head>
        <Back onClick={clickBack}>⬅️뒤로가기</Back>
        <Title>직원</Title>
        <Add>신규 직원 등록➕</Add>
      </Head>
    </Container>
  );
}

export default ManagerIndex;
