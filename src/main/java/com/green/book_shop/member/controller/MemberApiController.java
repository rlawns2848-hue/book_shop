package com.green.book_shop.member.controller;

import com.green.book_shop.member.dto.MemberDTO;
import com.green.book_shop.member.service.MemberService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

//@RestController는 비동기 통신만 지원한다.
//@ResponseBody 쓸 필요 없다.
@RestController
@RequiredArgsConstructor
@RequestMapping("/member-api")
public class MemberApiController {
  private final MemberService memberService;

  //Id 중복 확인
  @ResponseBody
  @GetMapping("/check-dup-id")
  public boolean checkDupId(@RequestParam(name = "memId")String memId){
    return memberService.checkDupId(memId);
  }

  //로그인
  @GetMapping("/login")
  public MemberDTO login(MemberDTO memberDTO, HttpServletRequest request){
    //로그인 쿼리 실행
    //조회되면 로그인 가능
    //조회되지 않으면 로그인 불가능 -> null
    MemberDTO loginInfo = memberService.login(memberDTO);
    //로그인 가능한 회원이면
    if (loginInfo != null){
      //세션 객체 생성
      HttpSession session = request.getSession();
      //세션에 로그인 정보 저장(아이디 - memId, 권한 - memRole)
      session.setAttribute("loginInfo",loginInfo);

    }
    //로그인 여부 판단을 위해 로그인 정보 리턴
    return loginInfo;
  }

}
