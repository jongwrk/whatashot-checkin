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
import type { MemberGenderType } from "../../common/type";
import CButton from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import { useLoadingStore } from "../../store/loading";
import ActiveConfirmModal from "./component/ActiveConfirmModal";
import AddManagerModal from "./component/AddManagerModal";
import AddResultAlert from "./component/AddResultAlert";
import ManagerCard from "./component/ManagerCard";
import ResetManagerAlert from "./component/ResetManagerAlert";

function ManagerIndex() {
  const tmpList: {
    id: string;
    gender: MemberGenderType;
    name: string;
    phone: string;
    email: string;
    isAccountBlock: boolean;
  }[] = [
    {
      id: "manager id",
      name: "홍길동",
      gender: "MALE",
      phone: "010-1234-1234",
      email: "user@mail.com",
      isAccountBlock: true,
    },
    {
      id: "manager id",
      name: "홍길동",
      gender: "FEMALE",
      phone: "010-1234-1234",
      email: "user@mail.com",
      isAccountBlock: false,
    },
  ];

  const nav = useNavigate();

  const { testLoading } = useLoadingStore();

  const [isShowAddModal, setIsShowAddModal] =
    useState(false);
  const [isShowResultModal, setisShowResultModal] =
    useState(false);
  const [isShowResetAlert, setIsShowResetAlert] =
    useState(false);
  const [isShowActiveConfirm, setIsShowActiveConfirm] =
    useState(false);
  const [selectManager, setSelectManager] = useState<{
    id: string;
    gender: MemberGenderType;
    name: string;
    phone: string;
    email: string;
    isAccountBlock: boolean;
  }>();

  function clickAdd() {
    setIsShowAddModal(true);
  }

  function clickClose() {
    if (isShowAddModal) {
      setIsShowAddModal(false);
      return;
    }

    if (isShowResultModal) {
      setisShowResultModal(false);
      return;
    }

    if (isShowResetAlert) {
      setIsShowResetAlert(false);
      return;
    }

    if (isShowActiveConfirm) {
      setIsShowActiveConfirm(false);
      return;
    }
  }

  function clickReset(id: string) {
    setIsShowResetAlert(true);
  }

  function clickActive(manager: {
    id: string;
    gender: MemberGenderType;
    name: string;
    phone: string;
    email: string;
    isAccountBlock: boolean;
  }) {
    setSelectManager(manager);
    setIsShowActiveConfirm(true);
  }

  function clickConfirm() {
    testLoading();
    clickClose();
  }

  async function clickSubmit() {
    clickClose();

    testLoading();

    setisShowResultModal(true);
  }

  useEffect(() => {
    testLoading();
  }, []);

  return (
    <Container>
      <Content>
        <Top $column="1fr 1fr">
          <Text $align="left">
            총 직원{" "}
            <InnerText $color={COLOR.PRIMARY}>
              {tmpList.length}
            </InnerText>
            명{" "}
          </Text>

          <CButton.Normal
            $align="right"
            $color={COLOR.WHITE}
            $bgColor={COLOR.GREY}
            onClick={clickAdd}
          >
            신규 직원 등록➕
          </CButton.Normal>
        </Top>

        {tmpList.length > 0 ? (
          <Grid>
            {tmpList.map((data, index) => (
              <ManagerCard
                data={data}
                key={index}
                clickReset={() => clickReset(data.id)}
                clickActive={() => clickActive(data)}
              />
            ))}
          </Grid>
        ) : (
          <CEmpty>⚠️ 등록된 직원이 없습니다.</CEmpty>
        )}
      </Content>
      {isShowResetAlert && (
        <ResetManagerAlert onClose={clickClose} />
      )}

      {isShowActiveConfirm && (
        <ActiveConfirmModal
          data={selectManager}
          onCancel={clickClose}
          onConfirm={clickConfirm}
        />
      )}

      {isShowAddModal && (
        <AddManagerModal
          onCancel={clickClose}
          onSubmit={clickSubmit}
        />
      )}

      {isShowResultModal && (
        <AddResultAlert onClick={clickClose} />
      )}
    </Container>
  );
}

export default ManagerIndex;
