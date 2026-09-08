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
  //카테고리 중복 확인
  public boolean checkCategory(String categoryName){
    //데이터 조회
    String result = bookMapper.checkCategory(categoryName);
    //중복이면 데이터 조회되고 true 리턴
    //중복이 아니면 데이터 조회되지 않고 false 리턴
//    if(result != null){ //중복인 경우
//      return true;
//    }
//    else { //중복이 아닌 경우
//      return false;
//    }
    return result != null ? true : false;
  }

  //카테고리 등록
  public void insertCategory(BookCategoryDTO bookCategoryDTO){
    bookMapper.insertCategory(bookCategoryDTO);
  }
  //카테고리 삭제
  public void deleteCategory(int categoryNo){
    bookMapper.deleteCategory(categoryNo);
  }
}
