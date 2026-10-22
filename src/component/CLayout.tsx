import { Outlet, useNavigate } from "react-router-dom";
import styled from "styled-components";
//
import { useState } from "react";
import {
  Content,
  Panel,
  Text,
} from "../common/common.style";
import { COLOR, WIDTH } from "../common/theme";
import type { GenderType } from "../type/common";
import CBadge from "./CBadge";
import CButton from "./CButton";
import CCard from "./CCard";
import CFooter from "./CFooter";
import CHeader from "./CHeader";
import CModal from "./CModal";
import NoticeAlert from "./NoticeAlert";
import ProfileModal from "./ProfileModal";

const Conatiner = styled.div`
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100%;
  background-color: ${COLOR.WHITE};
`;

function CLayout({ isAuth = true }: { isAuth?: boolean }) {
  const tmpResultList: {
    id: string;
    name: string;
    gender: GenderType;
    phone: string;
    targetDate: string;
  }[] = [
    {
      id: "user1",
      name: "홍길동",
      gender: "MALE",
      phone: "010-1234-1234",
      targetDate: "화, 목, 토",
    },
    {
      id: "user2",
      name: "홍길순",
      gender: "FEMALE",
      phone: "010-1234-1234",
      targetDate: "월, 수",
    },
  ];

  const nav = useNavigate();

  const [isShowSearch, setIsShowSearch] = useState(false);
  const [isShowProfile, setIsShowProfile] = useState(false);
  const [isShowNotice, setIsShowNotice] = useState(
    isAuth && true,
  );
  const [searchList, setSearchList] = useState<
    {
      id: string;
      name: string;
      gender: GenderType;
      phone: string;
      targetDate: string;
    }[]
  >([]);

  function handleSeacrh(keyword: string) {
    if (!keyword) {
      return;
    }

    const resultList = tmpResultList.find(
      (member) => member.name === keyword,
    );

    if (!resultList) {
      return;
    }

    setIsShowSearch(true);
    setSearchList([resultList]);
  }

  function clickCard(id: string) {
    clickCloseSearch();

    nav(`/member/detail/${id}`, { replace: true });
  }

  function handleProfile() {
    setIsShowProfile(true);
  }

  function handleNotice() {
    setIsShowNotice(true);
  }

  function clickCloseSearch() {
    setSearchList([]);
    setIsShowSearch(false);
  }

  function clickCloseNotice() {
    setIsShowNotice(false);
  }

  function clickCloseProfile() {
    setIsShowProfile(false);
  }

  return (
    <Conatiner>
      <CHeader
        isAuth={isAuth}
        clickProfile={handleProfile}
        clickNotice={handleNotice}
        onSearch={handleSeacrh}
      />
      <Outlet />
      {isShowSearch && (
        <CModal title="회원 검색 결과">
          <Content $width={WIDTH.MEDIUM}>
            {searchList.map(
              (
                { id, gender, name, phone, targetDate },
                index,
              ) => (
                <CCard.Click
                  key={index}
                  column="1fr 1fr"
                  mobile="1fr"
                  onClick={() => clickCard(id)}
                >
                  <Panel>
                    <Text $align="left">
                      {name}
                      <CBadge>{GENDER_TEXT[gender]}</CBadge>
                    </Text>
                    <Text $align="left">{phone}</Text>
                  </Panel>
                  <Text $align="left">
                    <br />
                    {targetDate}
                  </Text>
                </CCard.Click>
              ),
            )}
          </Content>

          <CButton.One
            $bgColor={COLOR.GREY}
            $color={COLOR.WHITE}
            onClick={clickCloseSearch}
          >
            확인
          </CButton.One>
        </CModal>
      )}
      {isShowNotice && (
        <NoticeAlert onClick={clickCloseNotice} />
      )}
      {isShowProfile && (
        <ProfileModal
          onClick={clickCloseProfile}
        ></ProfileModal>
      )}
      <CFooter />
    </Conatiner>
  );
}

export default CLayout;
