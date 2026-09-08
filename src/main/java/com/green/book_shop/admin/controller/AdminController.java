package com.green.book_shop.admin.controller;

import com.green.book_shop.book.dto.BookCategoryDTO;
import com.green.book_shop.book.dto.BookDTO;
import com.green.book_shop.book.service.BookService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;
//관리자가 사용하는 기능들은 이 컨트롤러에 작성
@Controller
//@RequestMapping("/admin")이렇게 하면 url앞에 /admin이 생략해도 된다.
@RequestMapping("/admin")
@RequiredArgsConstructor
public class AdminController {
  private final BookService bookService;

  //관리자 로그인 -> 관리자 대시보드 페이지로 이동
  //대시보드 페이지(관리자 메인페이지)
  //localhost:8080/admin
  @GetMapping("")
  public String adminMain(HttpServletRequest request){
    HttpSession session = request.getSession();
    return "/pages/admin/dash_board";
  }
  //로그아웃
  @GetMapping("/logout")
  public String logout(HttpServletRequest request){
    //세션 객체 생성
    HttpSession session = request.getSession();
    //세션 로그인 정보 삭제
    session.invalidate();
    return "redirect:/";
  }

  //도서 등록 페이지
  @GetMapping("/book-form")
  public String bookForm(Model model){
    //카테고리 목록을 조회해서 html에 전달
    List<BookCategoryDTO> categorys = bookService.selectBookCategoryList();
    model.addAttribute("categorys", categorys);
    return "/pages/admin/book_form";
  }
  //도서 등록
  @PostMapping("/reg-book")
  public String regBook(BookDTO bookDTO){
    //도서 등록 쿼리 실행
    bookService.insertBook(bookDTO);
    return "redirect:/admin/book-form";
  }
  //카테고리 등록
  @PostMapping("/reg-category")
  public String regCategory(BookCategoryDTO bookCategoryDTO){
    //카테고리 등록 후 도서 등록페이지로 이동
    bookService.insertCategory(bookCategoryDTO);
    return "redirect:/admin/book-form";
  }

  //카테고리 삭제 - 보류
  @GetMapping("/del-category/{categoryNo}")
  public String delCategory(@PathVariable("categoryNo") int categoryNo){
    //카테고리 삭제 후 본래 페이지로 이동
    //bookService.deleteCategory(categoryNo);
    return "redirect:/admin/book-form";
  }

}
