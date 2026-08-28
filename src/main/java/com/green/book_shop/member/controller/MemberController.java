package com.green.book_shop.member.controller;

import com.green.book_shop.member.dto.MemberDTO;
import com.green.book_shop.member.service.MemberService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

//동기와 비동기 다 쓸 수 있음
//구분을 위해 @ResponseBody붙임
@Controller
@RequiredArgsConstructor
@RequestMapping("/member")
//controller에 @RequestMapping("/member")붙이면 url앞에 /member이 붙는다.
//요청보내려면 url앞에 /member을 붙여야한다.
public class MemberController {
  private final MemberService memberService;

  //회원가입
  @PostMapping("/join")
  public String join(MemberDTO memberDTO){
    //연락처 데이터를 포멧에 맞게 변경
    memberDTO.setMemTel();
    //전달받은 데이터 확인
    System.out.println(memberDTO);
    //회원가입 멤버 데이터베이스에 추가
    memberService.joinMember(memberDTO);
    //회원가입 후 홈페이지로 다시 이동
    return "redirect:/book/list";
  }

  //로그아웃
  @GetMapping("/logout")
  public String logout(HttpServletRequest request) {
    //세션 객체 생성
    HttpSession session = request.getSession();
    //세션 로그인 정보 삭제
    session.invalidate();
    return "redirect:/";
  }


}
