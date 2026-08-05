import styled from "styled-components";
import {
  COLOR,
  FONTSIZE,
  RADIUS,
  SPACING,
} from "../common/theme";

interface ICSearchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  $bgColor?: string;
  $borderColor?: string;
  ref?: React.RefObject<HTMLInputElement | null>;
  onClick?: () => void;
}

const SearchBox = styled.div<{ $borderColor?: string }>`
  display: grid;
  grid-template-columns: auto auto;
  border-radius: ${RADIUS};
  font-size: ${FONTSIZE.SMALL};

  border-style: solid;
  border-width: 1px;
  border-color: ${({ $borderColor }) => $borderColor};

  &:focus-within {
    border-color: ${({ $borderColor }) =>
      $borderColor === "transparent"
        ? COLOR.WHITE
        : COLOR.PRIMARY};
  }
`;

const SearchInput = styled.input<ICSearchProps>`
  display: flex;
  outline: none;
  appearance: none;
  border: none;
  margin: 0;
  min-width: 0;
  align-content: center;

  padding: ${SPACING.S};
  border-radius: ${RADIUS};
  color: ${COLOR.GREY};

  &::placeholder {
    color: ${COLOR.GREY};
    opacity: 0.8;
  }
`;

const SearchButton = styled(CButton)`
  padding: 0;
  min-width: 0;
  min-height: 0;
  margin-inline: ${SPACING.S};
  text-align: right;

  cursor: pointer;
`;

import { CButton } from "./CButton";

function CSearch(props?: ICSearchProps) {
  return (
    <SearchBox
      $borderColor={props?.$borderColor ?? "transparent"}
    >
      <SearchInput
        ref={props?.ref}
        value={props?.value}
        maxLength={props?.maxLength ?? 13}
        placeholder={props?.placeholder}
        onChange={props?.onChange}
        onKeyDown={props?.onKeyDown}
      ></SearchInput>
      <SearchButton onClick={props?.onClick}>
        🔎
      </SearchButton>
    </SearchBox>
  );
}

export default CSearch;
