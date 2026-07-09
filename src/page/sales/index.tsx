import { useNavigate } from "react-router-dom";
import {
  Back,
  Container,
  Head,
  Title,
} from "../../common/global.style";

function SalesIndex() {
  const nav = useNavigate();

  function clickBack() {
    nav("/home", { replace: true });
  }

  return (
    <Container>
      <Head>
        <Back onClick={clickBack}>⬅️뒤로가기</Back>
        <Title>매출</Title>
      </Head>
    </Container>
  );
}

export default SalesIndex;
