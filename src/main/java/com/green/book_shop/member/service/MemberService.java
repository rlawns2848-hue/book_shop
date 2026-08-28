package com.green.book_shop.member.service;

import com.green.book_shop.member.dto.MemberDTO;
import com.green.book_shop.member.mapper.MemberMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MemberService {
  private final MemberMapper memberMapper;

  //Id 중복 확인
  public boolean checkDupId(String memId){
    MemberDTO result = memberMapper.checkDupId(memId);
    //데이터가 조회되면 중복 - true 리턴
    //데이터가 조회되지 않으면 중복아님 - false 리턴
    if (result != null){
      return true;
    }
    else {
      return false;
    }
  }

  //회원가입
  public void joinMember(MemberDTO memberDTO){
    memberMapper.joinMember(memberDTO);
  }
  //로그인
  public MemberDTO login(MemberDTO memberDTO){
    return memberMapper.login(memberDTO);
  }

}
