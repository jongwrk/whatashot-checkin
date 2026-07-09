import "pretendard/dist/web/static/pretendard.css";
import styled, {
  createGlobalStyle,
} from "styled-components";
import reset from "styled-reset";
//
import { RouterProvider } from "react-router-dom";
import { COLOR, DEVICE } from "./common/theme";
import router from "./router";

const GlobalStyle = createGlobalStyle`
${reset};

body{
  background-color: ${COLOR.LIGHT};
  font-size: clamp(11px, 1.5vw, 13px);
  font-family: 'Pretendard', sans-serif;
  color: ${COLOR.GREY};
}

::-webkit-scrollbar{
  display: none;
}
`;

const Container = styled.div`
  min-height: 100dvh;
  width: 100%;
  display: flex;
  justify-content: center;
`;

const Content = styled.div`
  background-color: ${COLOR.WHITE};
  width: 50%;
  max-width: 1200px;
  min-height: 100dvh;
  margin: 0 auto;

  ${DEVICE.TABLET} {
    width: 40%;
  }

  ${DEVICE.MOBILE} {
    width: 100%;
  }
`;

function App() {
  return (
    <Container>
      <GlobalStyle />
      <Content>
        <RouterProvider router={router} />
      </Content>
    </Container>
  );
}

export default App;
