import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Add,
  Back,
  CCard,
  CGenderName,
  Container,
  CTextBlock,
  Head,
  Title,
} from "../../common/global.style";
import { COLOR } from "../../common/theme";
import { CButton } from "../../component/CButton";
import { ColoredWrapper } from "../home/home.style";
import AddManagerModal from "./component/AddManagerModal";
import ResultModal from "./component/ResultModal";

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

  const [isShowAddModal, setIsShowAddModal] =
    useState(false);
  const [isShowResultModal, setisShowResultModal] =
    useState(false);

  const nav = useNavigate();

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

  function clickSubmit() {
    clickClose();

    setisShowResultModal(true);
  }

  return (
    <Container>
      <Head>
        <Back onClick={clickBack}>⬅️뒤로가기</Back>
        <Title>직원</Title>
        <Add onClick={clickAdd}>신규 직원 등록➕</Add>
      </Head>

      <ColoredWrapper>
        {tmpList.map(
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
              <CButton
                $bgColor={COLOR.GREY}
                $color={COLOR.WHITE}
                style={{
                  marginBlock: "10px",
                }}
              >
                비밀번호 초기화
              </CButton>
              <CButton
                $bgColor={COLOR.GREY}
                $color={COLOR.WHITE}
                style={{
                  marginBlock: "10px",
                }}
              >
                {isAccountBlock
                  ? "계정 활성화"
                  : "계정 정지"}
              </CButton>
            </CCard>
          ),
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
