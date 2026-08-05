import { useNavigate } from "react-router-dom";
import {
  GContainer,
  GHead,
  GLButton,
  GTitle,
} from "../../common/global.style";

function SalesIndex() {
  const nav = useNavigate();

  function clickBack() {
    nav("/home", { replace: true });
  }

  return (
    <GContainer>
      <GHead>
        <GLButton onClick={clickBack}>⬅️뒤로가기</GLButton>
        <GTitle>매출</GTitle>
      </GHead>
    </GContainer>
  );
}

export default SalesIndex;
