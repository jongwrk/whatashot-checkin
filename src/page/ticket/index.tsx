import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
//
import {
  GCCard,
  GColoredWrapper,
  GContainer,
  GHead,
  GLButton,
  GRButton,
  GText,
  GTitle,
} from "../../common/global.style";
import { DEVICE, SPACING } from "../../common/theme";
import CEmpty from "../../component/CEmpty";
import { useLoadingStore } from "../../store/loading";
import AddTicketModal from "./component/AddTicketModal";
import DetailModal from "./component/DetailModal";

export interface ITicketInfo {
  id?: string;
  isRegular?: boolean;
  weeklyCount?: number;
  totalCount?: number;
  expire?: number;
  price?: number;
  managerList?: IManagerPrice[];
}

export interface IManagerPrice {
  id: string;
  name: string;
  price: number;
}

const TicketWrapper = styled(GColoredWrapper)`
  grid-template-columns: 1fr 1fr 1fr;
  gap: ${SPACING.M};

  ${DEVICE.MOBILE} {
    grid-template-columns: 1fr 1fr;
  }
`;

const TicketCard = styled(GCCard)`
  grid-template-columns: none;
  height: auto;
  padding: ${SPACING.L};
  justify-items: start;

  &:hover {
    opacity: 0.8;
  }

  cursor: pointer;
`;

function TicketIndex() {
  const tmpList: ITicketInfo[] = [
    {
      id: "ticket id",
      isRegular: true,
      price: 300000,
      weeklyCount: 1,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id",
      isRegular: false,
      price: 350000,
      weeklyCount: 3,
      totalCount: 12,
      expire: 90,
      managerList: [
        {
          id: "manager id",
          name: "이윤형",
          price: 400000,
        },
      ],
    },
    {
      id: "ticket id",
      isRegular: true,
      price: 300000,
      weeklyCount: 1,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id",
      isRegular: false,
      price: 350000,
      weeklyCount: 3,
      totalCount: 12,
      expire: 90,
      managerList: [
        {
          id: "manager id",
          name: "이윤형",
          price: 400000,
        },
      ],
    },
    {
      id: "ticket id",
      isRegular: true,
      price: 300000,
      weeklyCount: 1,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id",
      isRegular: false,
      price: 350000,
      weeklyCount: 3,
      totalCount: 12,
      expire: 90,
      managerList: [],
    },
    {
      id: "ticket id",
      isRegular: true,
      price: 300000,
      weeklyCount: 1,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id",
      isRegular: false,
      price: 350000,
      weeklyCount: 3,
      totalCount: 12,
      expire: 90,
      managerList: [
        {
          id: "manager id",
          name: "이윤형",
          price: 400000,
        },
      ],
    },
    {
      id: "ticket id",
      isRegular: true,
      price: 300000,
      weeklyCount: 1,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id",
      isRegular: false,
      price: 350000,
      weeklyCount: 3,
      totalCount: 12,
      expire: 90,
      managerList: [
        {
          id: "manager id",
          name: "이윤형",
          price: 400000,
        },
      ],
    },
  ];

  const nav = useNavigate();

  const { testLoading } = useLoadingStore();

  const [isShowAddModal, setIsShowAddModal] =
    useState(false);
  const [isShowDetailModal, setIsShowDetailModal] =
    useState(false);
  const [selected, setSelected] = useState(0);

  function clickBack() {
    nav("/home", { replace: true });
  }

  function clickAdd() {
    setIsShowAddModal(true);
  }

  function clickCard(index: number) {
    setSelected(index);
    setIsShowDetailModal(true);
  }

  function clickClose() {
    if (isShowAddModal) {
      setIsShowAddModal(false);
    }

    if (isShowDetailModal) {
      setIsShowDetailModal(false);
    }
  }

  function clickSubmit() {
    clickClose();
    testLoading();
  }

  function clickSave() {
    clickClose();
    testLoading();
  }

  useEffect(() => {
    testLoading();
  }, []);

  return (
    <GContainer>
      <GHead>
        <GLButton onClick={clickBack}>⬅️뒤로가기</GLButton>
        <GTitle>회원권</GTitle>
        <GRButton onClick={clickAdd}>
          회원권 추가➕
        </GRButton>
      </GHead>

      <TicketWrapper>
        {tmpList.length ? (
          tmpList.map(
            (
              {
                id,
                isRegular,
                price,
                weeklyCount,
                totalCount,
                expire,
                managerList,
              },
              index,
            ) => (
              <TicketCard
                key={index}
                onClick={() => clickCard(index)}
              >
                <GText>
                  {isRegular ? "🟨 [정규]" : "⬛ [쿠폰]"}
                </GText>
                <GText>{price?.toLocaleString()} 원</GText>
                <br />
                <GText>
                  주 {weeklyCount} 회 / 총 {totalCount} 회
                </GText>
                <GText>유효기간 {expire} 일</GText>
                <br />
                {managerList?.length ? (
                  <GText>
                    가격 설정 {managerList.length} 건
                  </GText>
                ) : (
                  <GText>기본가 적용</GText>
                )}
              </TicketCard>
            ),
          )
        ) : (
          <CEmpty>⚠️ 등록된 회원권이 없습니다.</CEmpty>
        )}
      </TicketWrapper>

      {isShowDetailModal && (
        <DetailModal
          onClose={clickClose}
          onSave={clickSave}
          ticketInfo={tmpList[selected]}
        />
      )}
      {isShowAddModal && (
        <AddTicketModal
          onClose={clickClose}
          onSave={clickSubmit}
        />
      )}
    </GContainer>
  );
}

export default TicketIndex;
