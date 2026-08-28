package com.green.book_shop.book.controller;

import com.green.book_shop.book.dto.BookCategoryDTO;
import com.green.book_shop.book.service.BookService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;
//일반회원들이 하는 기능을 이 컨트롤러에 작성
@Controller
@RequiredArgsConstructor
public class BookController {
  private final BookService bookService;

  //도서 목록 페이지로 이동
  @GetMapping("/book/list")
  public String bookList(Model model){
    return "pages/book/book_list";
  }


}
