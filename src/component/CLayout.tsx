import { Outlet } from "react-router-dom";
import styled from "styled-components";
//
import { COLOR } from "../common/theme";
import CFooter from "./CFooter";
import CHeader from "./CHeader";

const Conatiner = styled.div`
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100%;
  background-color: ${COLOR.WHITE};
`;

function CLayout() {
  return (
    <Conatiner>
      <CHeader />
      <Outlet />
      <CFooter />
    </Conatiner>
  );
}

export default CLayout;
