import styled, {
  css,
  type CSSProp,
} from "styled-components";
//
import {
  COLOR,
  DEVICE,
  FONTSIZE,
  RADIUS,
  SPACING,
} from "./theme";

///
/// 1. UTIL MIXIN
///
export const Hover = (style: CSSProp) => css`
  @media (hover: hover) and (pointer: fine) {
    &:hover {
      ${style}
    }
  }
`;

///
/// 2. LAYOUT
///

export const Container = styled.div`
  display: grid;
  grid-template-rows: auto auto 1fr;
  padding: ${SPACING.S};
`;

export const Top = styled.div<{ $column?: string }>`
  display: grid;
  grid-template-columns: ${({ $column }) =>
    $column ?? "1fr 1fr"};
  margin-block: ${SPACING.S};
  margin-left: ${SPACING.XS};
`;

export const Content = styled.div<{
  $width?: string;
  $overflow?: string;
}>`
  display: flex;
  flex-direction: column;

  gap: ${SPACING.S};
  padding: ${SPACING.S};
  border-radius: ${RADIUS};
  background-color: ${COLOR.LIGHT};

  overflow: ${({ $overflow }) => $overflow ?? "scroll"};
  width: ${({ $width }) => $width};

  ${DEVICE.MOBILE} {
    width: 100%;
  }
`;

export const Grid = styled.div<{
  $column?: string;
  $mobile?: string;
}>`
  display: grid;
  align-items: center;
  gap: ${SPACING.XS};

  grid-template-columns: ${({ $column }) =>
    $column ?? "1fr"};

  ${DEVICE.MOBILE} {
    grid-template-columns: ${({ $column, $mobile }) =>
      $mobile ?? $column};
  }
`;

export const Panel = styled.div<{ $gap?: string }>`
  display: flex;
  flex-direction: column;
  align-self: center;
  gap: ${({ $gap }) => $gap ?? 0};
`;

export const StackPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.XS};
`;

export const RightPanel = styled.div`
  display: flex;
  margin-left: auto;
  gap: ${SPACING.XS};
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 80px auto;
  gap: ${SPACING.XS};

  ${DEVICE.MOBILE} {
    grid-template-columns: 72px auto;
  }
`;

///
/// 3. TYPOGRAPHY
///

export const Title = styled.p<{ $weight?: string }>`
  text-align: center;
  align-content: center;
  margin-block: ${SPACING.XS};
  font-size: ${FONTSIZE.XL};
  font-weight: ${({ $weight }) => $weight ?? "600"};
`;

export const SubTitle = styled.p<{
  $weight?: string;
  $align?: string;
}>`
  text-align: ${({ $align }) => $align ?? "center"};
  align-content: center;
  font-size: ${FONTSIZE.L};
  font-weight: ${({ $weight }) => $weight ?? "500"};
`;

export const Text = styled.p<{
  $align?: string;
  $color?: string;
  $size?: string;
  $isDesktop?: boolean;
  $isMobile?: boolean;
}>`
  display: block;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  align-items: center;
  align-content: center;
  justify-content: ${({ $align }) => $align ?? "center"};
  text-align: ${({ $align }) => $align ?? "center"};
  color: ${({ $color }) => $color ?? COLOR.GREY};
  font-size: ${({ $size }) => $size ?? FONTSIZE.M};

  ${({ $isDesktop }) =>
    $isDesktop &&
    css`
      ${DEVICE.MOBILE} {
        display: none;
      }
    `}

  ${({ $isMobile }) =>
    $isMobile &&
    css`
      ${DEVICE.MOBILE} {
        justify-content: center;
        text-align: center;
      }
    `}
`;

export const InnerText = styled.span<{ $color?: string }>`
  color: ${({ $color }) => $color ?? COLOR.GREY};
  margin: ${SPACING.XS};
`;

export const Direction = styled(Text)`
  text-align: center;
  color: ${COLOR.PRIMARY};
  font-size: ${FONTSIZE.XS};
  padding-block: ${SPACING.XS};
`;

///
/// 4. ELEMENT
///

export const InputLabel = styled.div`
  outline: none;
  align-content: center;
  border-radius: ${RADIUS};
  padding-inline: ${SPACING.S};
`;

export const HiddenRadio = styled.input`
  display: none;
`;

export const Logo = styled.img`
  height: 100%;
  object-fit: cover;
`;
