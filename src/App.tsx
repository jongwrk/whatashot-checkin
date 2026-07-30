import "pretendard/dist/web/static/pretendard.css";
import { RouterProvider } from "react-router-dom";
import styled, {
  createGlobalStyle,
} from "styled-components";
import reset from "styled-reset";
//
import { useEffect } from "react";
import { COLOR, DEVICE, FONTSIZE } from "./common/theme";
import CLoading from "./component/CLoading";
import router from "./router";
import { useLoadingStore } from "./store/loading";

const GlobalStyle = createGlobalStyle`
  ${reset}

  html {
    font-size: ${FONTSIZE.NORMAL};
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    background-color: ${COLOR.LIGHT};
    font-family: "Pretendard", sans-serif;
    color: ${COLOR.GREY};
    line-height: 1.5;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }

  ::-webkit-scrollbar {
    display: none;
  }
`;

const Container = styled.div`
  min-height: 100dvh;
  display: flex;
  justify-content: center;
`;

const Content = styled.main`
  width: 70%;
  max-width: 1200px;
  min-height: 100dvh;
  margin: 0 auto;

  background-color: ${COLOR.WHITE};

  ${DEVICE.MOBILE} {
    width: 100%;
  }
`;

function App() {
  const { isLoading, testLoading } = useLoadingStore();

  useEffect(() => {
    testLoading();
  }, []);

  return (
    <>
      <GlobalStyle />

      <Container>
        {isLoading && <CLoading />}
        <Content>
          <RouterProvider router={router} />
        </Content>
      </Container>
    </>
  );
}

export default App;
