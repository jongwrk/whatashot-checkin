import { useNavigate } from "react-router-dom";
import {
  Container,
  Content,
} from "../../common/common.style";

function SalesIndex() {
  const nav = useNavigate();

  function clickBack() {
    nav("/home", { replace: true });
  }

  return (
    <Container>
      <Content></Content>
    </Container>
  );
}

export default SalesIndex;
