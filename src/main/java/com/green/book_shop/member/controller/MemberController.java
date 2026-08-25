package com.green.book_shop.member.controller;

import com.green.book_shop.member.dto.MemberDTO;
import com.green.book_shop.member.service.MemberService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Controller
@RequiredArgsConstructor
public class MemberController {
  private final MemberService memberService;

  //Id 중복 확인
  @ResponseBody
  @GetMapping("/member/check-dup-id")
  public boolean checkDupId(@RequestParam(name = "memId")String memId){
    return memberService.checkDupId(memId);
  }
  //회원가입
  @PostMapping("/member/join")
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



}
