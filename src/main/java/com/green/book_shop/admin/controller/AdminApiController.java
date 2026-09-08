package com.green.book_shop.admin.controller;

import com.green.book_shop.book.service.BookService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

//@RestController는 비동기 통신만 지원한다.
//@ResponseBody 쓸 필요 없다.
@RestController
@RequiredArgsConstructor
@RequestMapping("/admin-api")
public class AdminApiController {
  private final BookService bookService;

  //카테고리 중복 확인 비동기
  @GetMapping("/check-categoryName")
  public boolean checkCategoryName(@RequestParam(name="categoryName") String categoryName){
    //카테고리 중복 확인 메서드 실행 후 리턴
    return bookService.checkCategory(categoryName);
  }

}

