import styled from "styled-components";
//
import React, {
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import { GTitle } from "../common/global.style";
import { COLOR, DEVICE, FONTSIZE } from "../common/theme";
import { useLoadingStore } from "../store/loading";
import { Logo } from "./component.style";
import CSearch from "./CSearch";

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  align-items: center;
  position: relative;
  margin: clamp(8px, 1.5vw, 16px);
`;

const HLogo = styled(Logo)`
  justify-self: start;
  height: 72px;

  ${DEVICE.MOBILE} {
    height: 60px;
  }

  cursor: pointer;
`;

const HTitle = styled(GTitle)`
  font-weight: bold;
  font-size: ${FONTSIZE.LARGE};
  justify-self: center;
  white-space: nowrap;
`;

function CHeader({
  isHeader = true,
  isSearch = true,
  onSearch,
}: {
  isHeader?: boolean;
  isSearch?: boolean;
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
    isHeader && (
      <Container>
        <HLogo
          onClick={clickLogo}
          src="/image/main-logo.png"
        />
        <HTitle>왓어샷 테니스장</HTitle>
        {isSearch && (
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
          ></CSearch>
        )}
      </Container>
    )
  );
}

export default CHeader;
