package com.green.book_shop.member.mapper;

import com.green.book_shop.member.dto.MemberDTO;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MemberMapper {
  //ID 중복 확인 쿼리 실행
  //쿼리 실행 메서드의 리턴 타입
  //-> 쿼리실행 결과 전체 데이터를 받아올 자료형
  public MemberDTO checkDupId(String memId);

  //회원가입 쿼리 실행
  public void joinMember(MemberDTO memberDTO);

  //로그인 쿼리 실행
  public MemberDTO login(MemberDTO memberDTO);

}
