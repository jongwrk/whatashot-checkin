import { useEffect, useState } from "react";
//
import { useShallow } from "zustand/shallow";
import {
  Container,
  Content,
  Grid,
  InnerText,
  Text,
  Top,
} from "../../common/common.style";
import { COLOR, FONTSIZE } from "../../common/theme";
import CButton from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import ResultAlert from "../../component/ResultAlert";
import type { IManager } from "../../model/manager";
import { useManagerStore } from "../../store/manager";
import type { GenderType } from "../../type/common";
import ActiveConfirmModal from "./component/ActiveConfirmModal";
import AddModal from "./component/AddModal";
import Card from "./component/Card";

function ManagerIndex() {
  const {
    managerList,
    getManagerList,
    setManager,
    addManager,
    resetManager,
  } = useManagerStore(
    useShallow((state) => ({
      managerList: state.managerList,
      getManagerList: state.getManagerList,
      setManager: state.setManager,
      addManager: state.addManager,
      resetManager: state.resetManager,
    })),
  );

  const [isShowAddModal, setIsShowAddModal] =
    useState(false);
  const [isShowResultModal, setisShowResultModal] =
    useState(false);
  const [isShowResetAlert, setIsShowResetAlert] =
    useState(false);
  const [isShowActiveConfirm, setIsShowActiveConfirm] =
    useState(false);
  const [selectManager, setSelectManager] =
    useState<IManager | null>(null);
  const [newManagerId, setNewManagerId] = useState("");
  const [newManagerPw, setNewManagerPw] = useState("");

  function clickAdd() {
    setIsShowAddModal(true);
  }

  function clickClose() {
    if (isShowAddModal) {
      setIsShowAddModal(false);

      setNewManagerId("");
      setNewManagerPw("");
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

  async function clickReset(manager: IManager) {
    if (!manager?.email) {
      return;
    }

    await resetManager(manager.email!);
    setIsShowResetAlert(true);
  }

  function clickActive(manager: IManager) {
    setSelectManager(manager);
    setIsShowActiveConfirm(true);
  }

  function clickConfirm() {
    clickClose();

    if (!selectManager?.id) {
      /// 선택된 매니저가 없는 경우 return
      return;
    }

    setManager(selectManager.id!, !selectManager.isActive);
  }

  async function clickSubmit(
    name: string,
    phone: string,
    gender: GenderType,
    email: string,
  ) {
    if (
      !name ||
      !phone ||
      phone.length < 13 ||
      !gender ||
      !email
    ) {
      return;
    }

    console.log(name, phone, gender, email);
    clickClose();

    const tempPassword = await addManager(
      name,
      phone,
      email,
      gender,
    );

    setNewManagerId(email);
    setNewManagerPw(tempPassword);

    setisShowResultModal(true);
  }

  useEffect(() => {
    if (!managerList) {
      getManagerList();
    }
  }, [managerList]);

  return (
    <Container>
      <Content>
        <Top $column="1fr 1fr">
          {managerList?.length ? (
            <Text $align="left">
              총 직원{" "}
              <InnerText $color={COLOR.PRIMARY}>
                {managerList?.length}
              </InnerText>
              명{" "}
            </Text>
          ) : (
            <div></div>
          )}

          <CButton.Normal
            $align="right"
            $color={COLOR.WHITE}
            $bgColor={COLOR.GREY}
            onClick={clickAdd}
          >
            신규 직원 등록➕
          </CButton.Normal>
        </Top>

        {managerList?.length ? (
          <Grid>
            {managerList.map((data, index) => (
              <Card
                data={data}
                key={index}
                clickReset={() => clickReset(data)}
                clickActive={() => clickActive(data)}
              />
            ))}
          </Grid>
        ) : (
          <CEmpty>⚠️ 등록된 직원이 없습니다.</CEmpty>
        )}
      </Content>
      {isShowResetAlert && (
        <ResultAlert
          title="비밀번호 초기화"
          children={
            <>
              <Grid>
                <Text>
                  비밀번호 초기화 링크를 발송했습니다.
                </Text>
                <Text>
                  <InnerText $color={COLOR.PRIMARY}>
                    메일함을 확인
                  </InnerText>
                  하세요.
                </Text>
                <br />
                <Text $size={FONTSIZE.S}>
                  💡 비밀번호를 변경하기 전까지
                  <br />
                  해당 계정은 사용할 수 없습니다.
                </Text>
              </Grid>
            </>
          }
          onClick={clickClose}
        />
      )}

      {isShowActiveConfirm && (
        <ActiveConfirmModal
          data={selectManager!}
          onCancel={clickClose}
          onConfirm={clickConfirm}
        />
      )}

      {isShowAddModal && (
        <AddModal
          onCancel={clickClose}
          onSubmit={clickSubmit}
        />
      )}

      {isShowResultModal && (
        <ResultAlert
          title="신규 직원 등록"
          children={
            <>
              <Grid $column="1fr 1fr">
                <Text>아이디 </Text>
                <Text $align="left">{newManagerId}</Text>
                <Text>비밀번호</Text>
                <Text $align="left">{newManagerPw}</Text>
              </Grid>

              <Text $size={FONTSIZE.S}>
                💡 임시 비밀번호로 생성한 계정이므로
                <br />
                <InnerText $color={COLOR.PRIMARY}>
                  "초기화"
                </InnerText>
                버튼을 눌러 링크를 전달하세요.
              </Text>
            </>
          }
          onClick={clickClose}
        />
      )}
    </Container>
  );
}

export default ManagerIndex;
