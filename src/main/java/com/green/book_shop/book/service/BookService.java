package com.green.book_shop.book.service;

import com.green.book_shop.book.dto.BookCategoryDTO;
import com.green.book_shop.book.dto.BookDTO;
import com.green.book_shop.book.mapper.BookMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookService {
  private final BookMapper bookMapper;
  //카테고리 목록 조회
  public List<BookCategoryDTO> selectBookCategoryList(){
    return bookMapper.selectBookCategoryList();
  }
  //도서 등록
  public void insertBook(BookDTO bookDTO){
    bookMapper.insertBook(bookDTO);
  }
}
