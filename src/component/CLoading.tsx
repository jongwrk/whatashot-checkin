import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { transparentize } from "polished";
import styled, { keyframes } from "styled-components";
//
import { Grid, Text } from "../common/common.style";
import { COLOR, FONTSIZE } from "../common/theme";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const dot = keyframes`
  0%, 100%{
    content: "테니스는❓";
  }

  40% {
    content: "기세다🔥";
  }

  80% {
    content: "WHAT A SHOT🎾";
  }

`;

const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  position: fixed;
  align-items: center;
  justify-content: center;
  background-color: ${transparentize(0.2, COLOR.WHITE)};
  z-index: 999;

  animation: ${fadeIn} 500ms ease-in-out;
`;

const LoadingText = styled(Text)`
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
      <Grid>
        <DotLottieReact
          src="/anime/loading-tennis-ball.lottie"
          autoplay
          loop
          speed={0.7}
        />
        <LoadingText $size={FONTSIZE.XL} />
      </Grid>
    </Container>
  );
}

export default CLoading;
