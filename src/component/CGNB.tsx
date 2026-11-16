import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled, { css } from "styled-components";
//
import { Grid, Hover, Text } from "../common/common.style";
import {
  COLOR,
  DEVICE,
  HEIGHT,
  SPACING,
} from "../common/theme";
import { GENDER_TEXT } from "../constant/common";
import { MANAGER_ROLE_TEXT } from "../constant/manager";
import { useAuthStore } from "../store/auth";
import { useHomeStore } from "../store/home";
import CButton from "./CButton";

export const MenuBar = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: center;
  padding-inline: ${SPACING.XS};
  height: ${HEIGHT.M};

  ${DEVICE.MOBILE} {
    height: auto;
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      "second second"
      "first third";
    margin-block: ${SPACING.S};
    gap: ${SPACING.XS};

    & > *:nth-child(1) {
      grid-area: first;
    }
    & > *:nth-child(2) {
      grid-area: second;
    }
    & > *:nth-child(3) {
      grid-area: third;
    }
  }
`;

const Menu = styled.div<{
  $isSelected?: boolean;
}>`
  min-width: 60px;
  align-content: center;
  text-align: center;
  padding-block: ${SPACING.S};
  color: ${({ $isSelected }) =>
    $isSelected ? COLOR.PRIMARY : COLOR.GREY};

  cursor: pointer;

  ${Hover(css`
    color: ${COLOR.PRIMARY};
  `)}

  ${DEVICE.MOBILE} {
    min-width: 36px;
  }
`;

const Profile = styled.div`
  cursor: pointer;
`;

function CGNB({
  clickProfile,
  clickNotice,
}: {
  clickProfile: () => void;
  clickNotice: () => void;
}) {
  const nav = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const info = useAuthStore((state) => state.info);
  const homeData = useHomeStore((state) => state.homeData);

  // userRole이 CEO | ENGINNER 인지 연산
  const [isAdmin, _] = useState(
    info?.permission === "ADMIN",
  );

  function clickMenu(path: string) {
    nav(path, { replace: true });
  }

  return (
    <MenuBar>
      <Profile onClick={clickProfile}>
        <Text $align="left">
          {GENDER_TEXT[info?.gender ?? ""]}
          {info?.name ?? "UNKNOWN"} (
          {MANAGER_ROLE_TEXT[info?.role ?? ""]})
        </Text>
      </Profile>

      <Grid
        $column={isAdmin ? "repeat(5, 1fr)" : "1fr 1fr"}
      >
        <Menu
          $isSelected={currentPath.startsWith("/home")}
          onClick={() => clickMenu("/home")}
        >
          출석
        </Menu>
        <Menu
          $isSelected={currentPath.startsWith("/member")}
          onClick={() => clickMenu("/member")}
        >
          회원
        </Menu>

        {
          /// TODO
          false && (
            <Menu
              $isSelected={currentPath.startsWith("/sales")}
              onClick={() => clickMenu("/sales")}
            >
              매출
            </Menu>
          )
        }
        {isAdmin && (
          <Menu
            $isSelected={currentPath.startsWith("/manager")}
            onClick={() => clickMenu("/manager")}
          >
            직원
          </Menu>
        )}
        {isAdmin && (
          <Menu
            $isSelected={currentPath.startsWith("/ticket")}
            onClick={() => clickMenu("/ticket")}
          >
            회원권
          </Menu>
        )}
      </Grid>

      <CButton.Normal $align="right" onClick={clickNotice}>
        알림{" "}
        {homeData?.todayLastMemberList?.length
          ? "🔔"
          : "🔕"}
      </CButton.Normal>
    </MenuBar>
  );
}

export default CGNB;
