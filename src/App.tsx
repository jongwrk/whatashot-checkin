import "pretendard/dist/web/static/pretendard.css";
import { RouterProvider } from "react-router-dom";
import styled, {
  createGlobalStyle,
} from "styled-components";
import reset from "styled-reset";
//
import { useEffect } from "react";
import { useShallow } from "zustand/shallow";
import { COLOR, DEVICE, FONTSIZE } from "./common/theme";
import CLoading from "./component/CLoading";
import router from "./router";
import { useAuthStore } from "./store/auth";
import { useHomeStore } from "./store/home";
import { useLoadingStore } from "./store/loading";
import { useManagerStore } from "./store/manager";
import { useTicketStore } from "./store/ticket";

const GlobalStyle = createGlobalStyle`
  ${reset}

  html {
    font-size: ${FONTSIZE.M};
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    background-color: ${COLOR.LIGHT};
    font-family: "Pretendard";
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
  width: 60%;
  max-width: 1200px;
  min-height: 100dvh;
  margin: 0 auto;

  background-color: ${COLOR.WHITE};

  ${DEVICE.MOBILE} {
    width: 100%;
  }
`;

function App() {
  const { isLoading } = useLoadingStore();

  const { user, initAuth } = useAuthStore(
    useShallow((state) => ({
      user: state.user,
      initAuth: state.initAuth,
    })),
  );
  const initHome = useHomeStore((state) => state.initHome);
  const initManger = useManagerStore(
    (state) => state.initManager,
  );
  const initTicket = useTicketStore(
    (state) => state.initTicket,
  );

  useEffect(() => {
    // 앱이 처음 마운트될 때 리스너 실행
    const unsubscribe = initAuth();

    // 언마운트 시 리스너 해제 (메모리 누수 방지)
    return () => unsubscribe();
  }, [initAuth]);

  useEffect(() => {
    if (user) {
      initHome();
      initManger();
      initTicket();
    }
  }, [user, initHome, initManger, initTicket]);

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
