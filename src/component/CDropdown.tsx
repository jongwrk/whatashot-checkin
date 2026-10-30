import { transparentize } from "polished";
import { useEffect, useRef, useState } from "react";
import styled, { css } from "styled-components";
import {
  Hover,
  InnerText,
  Text,
} from "../common/common.style";
import {
  COLOR,
  HEIGHT,
  RADIUS,
  SPACING,
} from "../common/theme";

type CDropdownOption<T = unknown> = {
  id: string;
  label: string;
} & T;

const Container = styled.div<{ $disabled?: boolean }>`
  position: relative;
  background-color: ${({ $disabled }) =>
    $disabled ? COLOR.DISABLED : COLOR.WHITE};
  border-radius: ${RADIUS};
`;

const Open = styled.button<{ $disabled?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: transparent;
  box-sizing: border-box;
  border: none;
  width: 100%;
  height: ${HEIGHT.M};
  padding-inline: ${SPACING.S};

  cursor: ${({ $disabled }) =>
    $disabled ? "default" : "pointer"};
`;

const Content = styled.div`
  border: none;
  position: absolute;
  left: 0;
  top: 100%;
  width: 100%;
  box-sizing: border-box;
  z-index: 998;
  overflow-y: auto;
  color: ${COLOR.GREY};
  margin-top: -${SPACING.S};
  background-color: ${COLOR.WHITE};
  max-height: calc(36px * 5);
  border-radius: 0 0 ${RADIUS} ${RADIUS};
  box-shadow:
    5px 8px 10px -3px rgba(0, 0, 0, 0.2),
    2px 3px 4px -2px rgba(0, 0, 0, 0.05);
`;

const OptionList = styled.ul`
  margin-block: ${SPACING.XS};
  list-style: none;
`;

const OptionItem = styled.li<{ $isSelected?: boolean }>`
  padding-inline: ${SPACING.S};
  padding-block: ${SPACING.XS};
  color: ${COLOR.GREY};

  cursor: pointer;

  ${Hover(css`
    color: ${COLOR.WHITE};
    background-color: ${transparentize(0.1, COLOR.PRIMARY)};
  `)}
`;

function CDropdown<T>({
  optionList,
  selectedValue,
  placeholder = "",
  onSelect,
  disabled,
}: {
  optionList: CDropdownOption<T>[];
  selectedValue: CDropdownOption<T> | null;
  placeholder?: string;
  onSelect: (value: CDropdownOption<T>) => void;
  disabled?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  function clickOpen() {
    if (disabled) {
      return;
    }

    setIsOpen((prev) => !prev);
  }

  const clickItem = (option: CDropdownOption<T>) => {
    onSelect(option);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside,
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
  }, [isOpen]);

  return (
    <Container ref={dropdownRef} $disabled={disabled}>
      <Open $disabled={disabled} onClick={clickOpen}>
        <Text>{selectedValue?.label ?? placeholder}</Text>
        🔽
      </Open>

      {isOpen && (
        <Content>
          <OptionList>
            {optionList.map((option, index) => (
              <OptionItem
                key={index}
                $isSelected={
                  selectedValue?.id === option.id
                }
                onClick={() => clickItem(option)}
              >
                {option.label}
                <InnerText>
                  {selectedValue?.id === option.id
                    ? "✅"
                    : ""}
                </InnerText>
              </OptionItem>
            ))}
          </OptionList>
        </Content>
      )}
    </Container>
  );
}

export default CDropdown;
export type { CDropdownOption };
