import "pretendard/dist/web/static/pretendard.css";
import styled, {
  createGlobalStyle,
} from "styled-components";
import reset from "styled-reset";
//
import { RouterProvider } from "react-router-dom";
import { COLOR } from "./common/theme";
import router from "./router";

const GlobalStyle = createGlobalStyle`
${reset};

body{
  background-color: ${COLOR.LIGHT};
  font-size: medium;
  font-family: 'Pretendard', sans-serif;
}

::-webkit-scrollbar{
  display: none;
}
`;

const Container = styled.div`
  height: 100dvh;
  display: flex;
  justify-content: center;
`;

const Content = styled.div`
  background-color: ${COLOR.WHITE};
  width: 60%;
  padding: 20px;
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
