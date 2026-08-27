import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
//
import {
  Container,
  Content,
  Grid,
  InnerText,
  Text,
  Top,
} from "../../common/common.style";
import { COLOR } from "../../common/theme";
import CButton from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import { useLoadingStore } from "../../store/loading";
import AddTicketModal from "./component/AddTicketModal";
import DetailModal from "./component/DetailModal";
import TicketCard from "./component/TicketCard";

export interface ITicketInfo {
  id?: string;
  isRegular?: boolean;
  isGroup?: boolean;
  weeklyCount?: number;
  monthlyCount?: number;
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

function TicketIndex() {
  const tmpList: ITicketInfo[] = [
    {
      id: "ticket id1",
      isRegular: true,
      isGroup: true,
      price: 300000,
      weeklyCount: 1,
      monthlyCount: 4,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id1",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id2",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id3",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id2",
      isRegular: false,
      isGroup: false,
      price: 350000,
      weeklyCount: 0,
      monthlyCount: 10,
      totalCount: 10,
      expire: 90,
      managerList: [
        {
          id: "manager id1",
          name: "이윤형",
          price: 400000,
        },
      ],
    },
    {
      id: "ticket id3",
      isRegular: true,
      isGroup: true,
      price: 300000,
      weeklyCount: 1,
      monthlyCount: 0,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id1",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id2",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id3",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id4",
      isRegular: false,
      isGroup: true,
      price: 350000,
      weeklyCount: 3,
      totalCount: 12,
      expire: 90,
      managerList: [
        {
          id: "manager id1",
          name: "이윤형",
          price: 400000,
        },
      ],
    },
    {
      id: "ticket id5",
      isRegular: true,
      isGroup: false,
      price: 300000,
      weeklyCount: 1,
      monthlyCount: 4,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id1",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id2",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id3",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id6",
      isRegular: false,
      isGroup: false,
      price: 350000,
      weeklyCount: 3,
      monthlyCount: 4,
      totalCount: 12,
      expire: 90,
      managerList: [],
    },
    {
      id: "ticket id7",
      isRegular: true,
      price: 300000,
      weeklyCount: 1,
      monthlyCount: 4,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id1",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id2",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id3",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id8",
      isRegular: false,
      price: 350000,
      weeklyCount: 3,
      totalCount: 12,
      expire: 90,
      managerList: [
        {
          id: "manager id1",
          name: "이윤형",
          price: 400000,
        },
      ],
    },
    {
      id: "ticket id9",
      isRegular: true,
      price: 300000,
      weeklyCount: 1,
      monthlyCount: 4,
      totalCount: 4,
      expire: 30,
      managerList: [
        {
          id: "manager id1",
          name: "이윤형",
          price: 310000,
        },
        {
          id: "manager id2",
          name: "유진욱",
          price: 320000,
        },
        {
          id: "manager id3",
          name: "니지카",
          price: 330000,
        },
      ],
    },
    {
      id: "ticket id10",
      isRegular: false,
      price: 350000,
      weeklyCount: 3,
      totalCount: 12,
      expire: 90,
      managerList: [
        {
          id: "manager id1",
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

  function handleAdd(data: ITicketInfo | undefined) {
    console.log(data);
    clickClose();
    testLoading();
  }

  function clickDelete() {
    clickClose();
    testLoading();
  }

  function clickSave(data: ITicketInfo | undefined) {
    console.log(data);
    clickClose();
    testLoading();
  }

  useEffect(() => {
    testLoading();
  }, []);

  return (
    <Container>
      <Content>
        <Top>
          <Text $align="left">
            총 회원권{" "}
            <InnerText $color={COLOR.PRIMARY}>
              {tmpList.length}
            </InnerText>
            개
          </Text>
          <CButton.Normal
            $align="right"
            $color={COLOR.WHITE}
            $bgColor={COLOR.GREY}
            onClick={clickAdd}
          >
            회원권 등록➕
          </CButton.Normal>
        </Top>

        {tmpList.length > 0 ? (
          <Grid $column="repeat(4, 1fr)" $mobile="1fr 1fr">
            {tmpList.map((data, index) => (
              <TicketCard
                key={index}
                data={data}
                onClick={() => clickCard(index)}
              />
            ))}
          </Grid>
        ) : (
          <CEmpty>⚠️ 등록된 회원권이 없습니다.</CEmpty>
        )}
      </Content>

      {isShowDetailModal && (
        <DetailModal
          onClose={clickClose}
          onDelete={clickDelete}
          onSave={clickSave}
          data={tmpList[selected]}
        />
      )}

      {isShowAddModal && (
        <AddTicketModal
          onClose={clickClose}
          onAdd={handleAdd}
        />
      )}
    </Container>
  );
}

export default TicketIndex;
