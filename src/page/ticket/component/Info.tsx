import {
  useEffect,
  useState,
  type ChangeEvent,
} from "react";
//
import {
  Content,
  Direction,
  Grid,
  InputLabel,
  Panel,
  Row,
  SubTitle,
  Text,
} from "../../../common/common.style";
import {
  COLOR,
  SPACING,
  WIDTH,
} from "../../../common/theme";

import { useShallow } from "zustand/shallow";
import CButton from "../../../component/CButton";
import CDropdown, {
  type CDropdownOption,
} from "../../../component/CDropdown";
import CEmpty from "../../../component/CEmpty";
import { CInput } from "../../../component/CInput";
import CRadio from "../../../component/CRadio";
import CTooltip from "../../../component/CTooltip";
import type { IManager } from "../../../model/manager";
import type { ITicket } from "../../../model/ticket";
import { useManagerStore } from "../../../store/manager";
import type {
  TicketFormatType,
  TicketLessonType,
} from "../../../type/ticket";
import Price from "./Price";

function Info({
  data,
  setData,
}: {
  data: ITicket;
  setData: (data: ITicket) => void;
}) {
  const { managerList, getManagerList } = useManagerStore(
    useShallow((state) => ({
      managerList: state.managerList,
      getManagerList: state.getManagerList,
    })),
  );

  const REGULAR_LIST: CDropdownOption<{
    weeklyCount: number;
  }>[] = [
    {
      id: "week1_month4",
      label: "주 1회 (월 4회)",
      weeklyCount: 1,
    },
    {
      id: "week2_month8",
      label: "주 2회 (월 8회)",
      weeklyCount: 2,
    },
    {
      id: "week3_month12",
      label: "주 3회 (월 12회)",
      weeklyCount: 3,
    },
  ];

  const COUPONT_LIST: CDropdownOption<{
    monthlyCount: number;
  }>[] = [
    {
      id: "week0_month5",
      label: "월 5회",
      monthlyCount: 5,
    },
    {
      id: "week0_month8",
      label: "월 10회",
      monthlyCount: 10,
    },
    {
      id: "week0_month15",
      label: "월 15회",
      monthlyCount: 15,
    },
  ];

  const DURATION_LIST: CDropdownOption<{
    duration: number;
  }>[] = [
    {
      label: "1개월 (30일)",
      id: "30day",
      duration: 30,
    },
    {
      label: "2개월 (60일)",
      id: "60day",
      duration: 60,
    },
    {
      label: "3개월 (90일)",
      id: "90day",
      duration: 90,
    },
    {
      label: "6개월 (180일)",
      id: "180day",
      duration: 180,
    },
  ];

  const [isShowAddTip, setIsShowAddTip] = useState(false);
  const [availableList, setAvailableList] = useState<
    IManager[]
  >([]);

  const format = data.format ?? "REGULAR";
  const lesson = data.lesson ?? "PRIVATE";
  const weeklyCount = data.weeklyCount ?? 0;
  const monthlyCount = data.monthlyCount ?? 0;
  const duration = data.duration ?? 30;
  const totalCount = data.totalCount ?? 0;
  const price = data.price ?? 0;
  const priceList = data.priceList ?? [];

  const selectedWeeklyCount =
    REGULAR_LIST.find(
      (e) => e.weeklyCount === weeklyCount,
    ) ?? null;
  const selectedMonthlyCount =
    COUPONT_LIST.find(
      (e) => e.monthlyCount === monthlyCount,
    ) ?? null;
  const selectedDuration =
    DURATION_LIST.find((e) => e.duration === duration) ??
    null;

  function changeFormat(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.defaultValue;

    setData({
      ...data,
      format: newValue as TicketFormatType,
      weeklyCount: 0,
      monthlyCount: 0,
      totalCount: 0,
      duration: 0,
      price: 0,
      priceList: [],
    });
  }

  function changeLesson(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.defaultValue;

    setData({
      ...data,
      lesson: newValue as TicketLessonType,
    });
  }

  function clickDelete(id?: string) {
    setData({
      ...data,
      priceList: data.priceList?.filter(
        (e) => e.mid !== id,
      ),
    });
  }

  function clickShow() {
    if (!managerList) {
      return;
    }

    const resultList = managerList.filter(
      (manager) =>
        !priceList.some(
          (current) => current.mid === manager.id,
        ),
    );

    setAvailableList(resultList);
    setIsShowAddTip(true);
  }

  function handleAdd(mid?: string, name?: string) {
    if (!mid) {
      /// fail
      return;
    }

    setData({
      ...data,
      priceList: [
        ...data.priceList!,
        {
          mid,
          name,
          price: 0,
        },
      ],
    });

    clickClose();
  }

  function clickClose() {
    setIsShowAddTip(false);
  }

  function handleSelectWeeklyCount(
    select: CDropdownOption,
  ) {
    const totalCount =
      (REGULAR_LIST.find((e) => e.id === select.id)
        ?.weeklyCount ?? 0) *
      4 *
      Math.floor(duration / 30);

    setData({
      ...data,
      weeklyCount:
        REGULAR_LIST.find((e) => e.id === select.id)
          ?.weeklyCount ?? 0,
      totalCount,
    });
  }

  function handleSelectMonthlyCount(
    select: CDropdownOption,
  ) {
    const totalCount =
      (COUPONT_LIST.find((e) => e.id === select.id)
        ?.monthlyCount ?? 0) * Math.floor(duration / 30);

    setData({
      ...data,
      monthlyCount:
        COUPONT_LIST.find((e) => e.id === select.id)
          ?.monthlyCount ?? 0,
      totalCount,
    });
  }

  function handleSelectDuration(
    select: CDropdownOption<{ duration: number }>,
  ) {
    const totalCount =
      format === "REGULAR"
        ? weeklyCount * 4 * Math.floor(select.duration / 30)
        : monthlyCount * Math.floor(select.duration / 30);

    setData({
      ...data,
      duration: select.duration,
      totalCount,
    });
  }

  function changeInput(e: ChangeEvent<HTMLInputElement>) {
    const newInput = e.target.value;
    setData({
      ...data,
      price: Number(newInput.replaceAll(",", "")),
    });
  }

  function changeManagerPrice(
    price: string,
    targetId?: string,
  ) {
    const newValueList = priceList.map((manager) =>
      manager.mid === targetId
        ? {
            ...manager,
            price: Number(price),
          }
        : manager,
    );

    setData({
      ...data,
      priceList: newValueList,
    });
  }

  useEffect(() => {
    if (!managerList) {
      getManagerList();
    }
  }, [managerList]);

  return (
    <>
      <Content $overflow="visible" $width={WIDTH.SMALL}>
        <Grid>
          <Row>
            <InputLabel>종류</InputLabel>
            <CRadio
              name="type"
              value={format}
              onChange={changeFormat}
              option={[
                {
                  label: "정규",
                  value: "REGULAR",
                },
                {
                  label: "쿠폰",
                  value: "COUPON",
                },
              ]}
            />
          </Row>
          <Row>
            <InputLabel>유형</InputLabel>
            <CRadio
              name="lesson"
              value={lesson}
              onChange={changeLesson}
              option={[
                {
                  label: "개인",
                  value: "PRIVATE",
                },
                {
                  label: "그룹",
                  value: "GROUP",
                },
              ]}
            />
          </Row>
          <Row>
            <InputLabel>
              {format === "REGULAR" ? "주" : "월"}간 횟수
            </InputLabel>
            {format === "REGULAR" ? (
              <CDropdown
                placeholder="횟수를 선택하세요."
                optionList={REGULAR_LIST}
                selectedValue={selectedWeeklyCount}
                onSelect={handleSelectWeeklyCount}
              />
            ) : (
              <CDropdown
                placeholder="횟수를 선택하세요."
                optionList={COUPONT_LIST}
                selectedValue={selectedMonthlyCount}
                onSelect={handleSelectMonthlyCount}
              />
            )}
          </Row>
          <Row>
            <InputLabel>유효기간</InputLabel>
            <CDropdown
              placeholder="유효기간을 선택하세요."
              selectedValue={selectedDuration}
              optionList={DURATION_LIST}
              onSelect={handleSelectDuration}
            />
          </Row>
          <Row>
            <InputLabel>총 횟수</InputLabel>
            <Grid $column="6fr 1fr">
              <CInput
                $textAlign="center"
                value={totalCount}
                disabled
              />
              <Text>회</Text>
            </Grid>
          </Row>
          <Direction>
            💡 총 횟수는 주/월간 횟수와 유효기간으로 자동
            입력 됩니다.
          </Direction>
          <Row>
            <InputLabel>기본가격</InputLabel>
            <Grid $column="6fr 1fr">
              <CInput
                name="price"
                value={price.toLocaleString()}
                placeholder="가격을 입력하세요."
                $borderColor={COLOR.LIGHT}
                $textAlign="center"
                required
                onChange={changeInput}
              />
              <Text>원</Text>
            </Grid>
          </Row>
        </Grid>
      </Content>
      <Content>
        <Grid $column="1fr 1fr">
          <Text $align="left">직원별 가격</Text>
          <CTooltip.Position>
            <CButton.Normal
              $align="right"
              onClick={clickShow}
            >
              가격 지정 ➕
            </CButton.Normal>

            {isShowAddTip && (
              <CTooltip.Content>
                <Panel $gap={SPACING.L}>
                  <SubTitle>
                    회원권 등록 | 직원 선택
                  </SubTitle>
                  {!managerList?.length ? (
                    <CEmpty>
                      ⚠️ 등록된 직원이 없습니다.{" "}
                    </CEmpty>
                  ) : availableList.length === 0 ? (
                    <CEmpty>
                      ⚠️ 모든 직원이 가격 지정 상태입니다.
                    </CEmpty>
                  ) : (
                    <Grid>
                      {availableList.map((data, index) => (
                        <CButton.Border
                          key={index}
                          $bgColor={COLOR.WHITE}
                          $borderColor={COLOR.GREY}
                          onClick={() =>
                            handleAdd(data.id, data.name)
                          }
                        >
                          {data.name}
                        </CButton.Border>
                      ))}
                    </Grid>
                  )}

                  <CButton.One
                    $bgColor={COLOR.GREY}
                    $color={COLOR.WHITE}
                    onClick={clickClose}
                  >
                    닫기
                  </CButton.One>
                </Panel>
              </CTooltip.Content>
            )}
          </CTooltip.Position>
        </Grid>

        {priceList.length ? (
          <Grid>
            {priceList.map((data, index) => (
              <Price
                key={index}
                data={data}
                onChange={(price) =>
                  changeManagerPrice(price, data.mid)
                }
                onClick={() => clickDelete(data.mid)}
              />
            ))}
          </Grid>
        ) : (
          <CEmpty>
            ⚠️ 모든 직원이 기본가로 적용됩니다.
          </CEmpty>
        )}
      </Content>
    </>
  );
}

export default Info;
