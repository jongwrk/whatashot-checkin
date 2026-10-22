import styled from "styled-components";
//
import React, {
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import {
  Logo,
  Panel,
  Text,
  Title,
} from "../common/common.style";
import {
  COLOR,
  DEVICE,
  FONTSIZE,
  SPACING,
} from "../common/theme";
import { useLoadingStore } from "../store/loading";
import CGNB from "./CGNB";
import CSearch from "./CSearch";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${SPACING.S};
`;

const TitleBar = styled.div<{ $isAuth: boolean }>`
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  align-items: center;
  position: relative;
  gap: ${SPACING.XS};
  padding-block: ${SPACING.S};

  ${DEVICE.MOBILE} {
    grid-template-columns: ${({ $isAuth }) =>
      $isAuth ? "1fr 1fr" : "1fr"};
  }
`;

const HLogo = styled(Logo)`
  justify-self: start;
  height: 80px;

  ${DEVICE.MOBILE} {
    display: none;
  }

  cursor: pointer;
`;

const HTitle = styled(Title)`
  ${DEVICE.MOBILE} {
    font-size: ${FONTSIZE.L};
  }
`;

function CHeader({
  isAuth = true,
  clickProfile,
  clickNotice,
  onSearch,
}: {
  isAuth?: boolean;
  clickProfile: () => void;
  clickNotice: () => void;
  onSearch: (keyword: string) => void;
}) {
  const nav = useNavigate();

  const { testLoading } = useLoadingStore();

  const [input, setInput] = useState("");

  const refInput = useRef<HTMLInputElement>(null);

  function clickLogo() {
    nav("/", { replace: true });
  }

  function changeInput(e: ChangeEvent<HTMLInputElement>) {
    const newInput = e.target.value;
    setInput(newInput);
  }

  function search() {
    if (input) {
      testLoading();
      onSearch(input);
      setInput("");
      refInput.current?.blur();
    }
  }

  function clickSearch() {
    search();
  }

  function keydownEnter(
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Enter") {
      search();
    }
  }

  return (
    <Container>
      <TitleBar $isAuth={isAuth}>
        <HLogo
          onClick={clickLogo}
          src="/image/main-logo.png"
        />
        <Panel>
          <HTitle $weight="bold">
            WHAT A SHOT TENNIS🎾
          </HTitle>
          <Text>GANGNAM</Text>
        </Panel>

        {isAuth && (
          <CSearch
            ref={refInput}
            value={input}
            $bgColor={COLOR.WHITE}
            $borderColor={COLOR.LIGHT}
            color={COLOR.GREY}
            placeholder="회원 검색"
            onChange={changeInput}
            onKeyDown={keydownEnter}
            onClick={clickSearch}
          />
        )}
      </TitleBar>
      {isAuth && (
        <CGNB
          clickNotice={clickNotice}
          clickProfile={clickProfile}
        />
      )}
    </Container>
  );
}

export default CHeader;
