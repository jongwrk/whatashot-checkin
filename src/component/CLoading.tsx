import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import styled, { keyframes } from "styled-components";
//
import loadingAnime from "../asset/loading-tennis-ball.lottie";
import { GText } from "../common/global.style";
import { COLOR } from "../common/theme";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const dot = keyframes`
  0%,100% {
    content: "";
  }

  15% {
    content: "테니스는?";
  }

  50% {
    content: "기세다🔥";
  }

  85% {
    content: "WHAT A SHOT🎾";
  }
`;

const Container = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  position: absolute;
  align-items: center;
  justify-content: center;
  background-color: rgba(250, 250, 250, 0.8);
  z-index: 999;

  animation: ${fadeIn} 500ms ease-in-out;
`;

const Wrapper = styled.div`
  text-align: center;
`;

const LoadingText = styled(GText)`
  color: ${COLOR.GREY};

  &::after {
    content: "";
    display: inline-block;
    text-align: center;
    animation: ${dot} 5s infinite;
  }
`;

function CLoading() {
  return (
    <Container>
      <Wrapper>
        <DotLottieReact
          src={loadingAnime}
          autoplay
          loop
          speed={0.7}
        />
        <LoadingText />
      </Wrapper>
    </Container>
  );
}

export default CLoading;
