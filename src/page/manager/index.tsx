import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
//
import {
  Add,
  Back,
  CCard,
  CGenderName,
  ColoredWrapper,
  Container,
  CTextBlock,
  Head,
  Title,
} from "../../common/global.style";
import { COLOR, SPACING } from "../../common/theme";
import { CButton } from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import { useLoadingStore } from "../../store/loading";
import AddManagerModal from "./component/AddManagerModal";
import ResultModal from "./component/ResultModal";

const Reset = styled(CButton)`
  margin-block: ${SPACING.M};
`;

const Active = styled(CButton)`
  margin-block: ${SPACING.M};
`;

function ManagerIndex() {
  const tmpList = [
    {
      id: "manager id",
      name: "홍길동",
      gender: "male",
      phone: "010-1234-1234",
      email: "user@mail.com",
      isAccountBlock: true,
    },
    {
      id: "manager id",
      name: "홍길동",
      gender: "female",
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

  function clickBack() {
    nav("/home", { replace: true });
  }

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
    }
  }

  async function clickSubmit() {
    clickClose();

    await testLoading();

    setisShowResultModal(true);
  }

  useEffect(() => {
    testLoading();
  }, []);

  return (
    <Container>
      <Head>
        <Back onClick={clickBack}>⬅️뒤로가기</Back>
        <Title>직원</Title>
        <Add onClick={clickAdd}>신규 직원 등록➕</Add>
      </Head>

      <ColoredWrapper>
        {tmpList.length ? (
          tmpList.map(
            (
              {
                id,
                gender,
                name,
                phone,
                email,
                isAccountBlock,
              },
              index,
            ) => (
              <CCard key={index}>
                <CGenderName $gender={gender}>
                  <span>
                    {gender === "male" ? "남" : "여"}
                  </span>
                  {name}
                </CGenderName>
                <CTextBlock>
                  {phone}
                  <br />
                  {email}
                </CTextBlock>
                <Reset
                  $bgColor={COLOR.GREY}
                  $color={COLOR.WHITE}
                >
                  비밀번호 초기화
                </Reset>
                <Active
                  $bgColor={COLOR.GREY}
                  $color={COLOR.WHITE}
                >
                  {isAccountBlock
                    ? "계정 활성화"
                    : "계정 정지"}
                </Active>
              </CCard>
            ),
          )
        ) : (
          <CEmpty>⚠️ 등록된 직원이 없습니다.</CEmpty>
        )}
      </ColoredWrapper>

      {isShowAddModal && (
        <AddManagerModal
          onCancel={clickClose}
          onSubmit={clickSubmit}
        ></AddManagerModal>
      )}

      {isShowResultModal && (
        <ResultModal onClick={clickClose}></ResultModal>
      )}
    </Container>
  );
}

export default ManagerIndex;
