package com.green.book_shop.book.mapper;

import com.green.book_shop.book.dto.BookCategoryDTO;
import com.green.book_shop.book.dto.BookDTO;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface BookMapper {
  //카테고리 목록 조회 쿼리 실행
  public List<BookCategoryDTO> selectBookCategoryList();
  //도서 등록 쿼리 실행
  public void insertBook(BookDTO bookDTO);

}
