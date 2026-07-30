import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
//
import {
  ColoredWrapper,
  Container,
  Head,
} from "../../common/global.style";
import { COLOR, DEVICE } from "../../common/theme";
import { CButton } from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import { useLoadingStore } from "../../store/loading";
import CheckinCard from "./component/CheckinCard";
import LastMemberModal from "./component/LastMemberModal";
import { Label } from "./home.style";

const Account = styled.div`
  align-content: center;
`;

const MenuWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
`;

const Menu = styled.div`
  min-width: 80px;
  min-height: 40px;
  text-align: center;
  justify-self: center;
  align-content: center;
  color: ${COLOR.GREY};

  cursor: pointer;

  &:hover {
    color: ${COLOR.PRIMARY};
  }

  ${DEVICE.MOBILE} {
    min-width: 40px;
  }
`;

const More = styled(CButton)`
  justify-self: right;
`;

function HomeIndex() {
  const tmpList = [
    {
      gender: "female",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: true,
    },
    {
      gender: "male",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: false,
    },
    {
      gender: "female",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: true,
    },
    {
      gender: "male",
      name: "김김김",
      ticket: "주 2회 | 총 8회",
      remainCount: 8,
      dt: "2026-12-31",
      isCheckined: false,
    },
  ];

  const nav = useNavigate();

  const { testLoading } = useLoadingStore();

  const [isAdmin, setIsAdmin] = useState(true);
  const [isShowModal, setIsShowModal] = useState(false);

  function clickModal() {
    setIsShowModal(true);
  }

  function clickClose() {
    setIsShowModal(false);
  }

  function clickMore() {
    nav("/home/todayList");
  }

  function clickMenuMember() {
    nav("/member");
  }
  function clickMenuSales() {
    nav("/sales");
  }
  function clickMenuManager() {
    nav("/manager");
  }
  function clickMenuTicket() {
    nav("/ticket");
  }

  function clickCheckin() {}

  function clickCancel() {}

  useEffect(() => {
    testLoading();
  }, []);

  return (
    <Container>
      <Head>
        <Account
          onClick={() => {
            testLoading();
          }}
        >
          👤이윤형 대표
        </Account>

        <MenuWrapper>
          <Menu onClick={clickMenuMember}>회원</Menu>
          <Menu
            style={{
              visibility: isAdmin ? "visible" : "hidden",
            }}
            onClick={clickMenuSales}
          >
            매출
          </Menu>
          <Menu
            style={{
              visibility: isAdmin ? "visible" : "hidden",
            }}
            onClick={clickMenuManager}
          >
            직원
          </Menu>
          <Menu
            style={{
              visibility: isAdmin ? "visible" : "hidden",
            }}
            onClick={clickMenuTicket}
          >
            회원권
          </Menu>
        </MenuWrapper>

        <More onClick={clickModal}>알림🔔🔕</More>
      </Head>

      <ColoredWrapper>
        <Head>
          <Label>
            출석 <span>{tmpList.length}</span>명
          </Label>
          <div></div>
          <More onClick={clickMore}>자세히➡️</More>
        </Head>
        {tmpList.length > 0 ? (
          <>
            {tmpList.map((data, index) => (
              <CheckinCard key={index} data={data} />
            ))}
          </>
        ) : (
          <CEmpty>⚠️ 출석 예정 회원이 없습니다.</CEmpty>
        )}
      </ColoredWrapper>

      {isShowModal && (
        <LastMemberModal onClick={clickClose} />
      )}
    </Container>
  );
}
export default HomeIndex;
