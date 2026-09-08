//카테고리 등록 버튼 클릭시 실행 함수
const regCategory = () => {
  if(categoryIsValidate()){
    const categoryName = document.querySelector('input[name="categoryName"]').value
    const categoryName_p = document.querySelector('#categoryName-p');
    //중복 카테고리명인지 확인
    axios.get(`/admin-api/check-categoryName?categoryName=${categoryName}`)
   .then((response)=>{
    console.log(response.data);
    if(response.data){
      categoryName_p.textContent = '*카테고리명이 중복됩니다.';
      return;      
    }
    else{
      //유효성 검사 통과하면 submit()
    document.querySelector('#category-reg-form').submit();
    }
  })
  .catch((error)=>{
    console.log('카테고리명 중복 확인 중 오류 발생!');
    console.log(error)
  })
    
  }

}

//카테고리 등록 데이터 유효성 검사
const categoryIsValidate = () => {
  let result = true;
  //카테고리 등록 데이터
  const categoryName = document.querySelector('input[name="categoryName"]').value;
  //경고 메시지 p태그
  const categoryName_p = document.querySelector('#categoryName-p');
  //빈 값을 등록할 수 없다.
  if(categoryName === ''){
    categoryName_p.textContent = '*카테고리명을 입력하지 않았습니다.';
    result = false;
  }
  
  return result;
}

//카테고리 삭제 버튼 클릭시 카테고리 삭제하는 함수
const delCategory = (categoryNo) => {
  location.href=`/admin/del-category/${categoryNo}`;
}


//도서등록 버튼 클릭 시 실행 함수
const regBook =() => {
  //유효성 검사 통과하면 submit
  if(isvalidate()){
    document.querySelector('#reg-book-form').submit();
  }


}

//도서 등록 유효성 검사 
//성공시 return true
const isvalidate = () => {
  let result = true;
  //데이터 정규식
  //제목 정규식 2~30글자
  const titleRegex = /^.{2,30}$/;
  //저자 정규식 2~ 20글자
  const authorRegex = /^.{2,20}$/;
  //가격 정규식 양의 정수
  const priceRegex = /^[1-9][0-9]*$/
  //재고 정규식 양의 정수
  const stockRegex = /^[1-9][0-9]*$/;
  //책 소개 정규식 2~100글자
  const descriptionRegex = /^.{2,100}$/;
  //입력된 데이터
  const categoryNo = document.querySelector('select[name="categoryNo"]').value;
  const bookName = document.querySelector('input[name="bookName"]').value;
  const author = document.querySelector('input[name="author"]').value;
  const bookPrice = document.querySelector('input[name="bookPrice"]').value;
  const stock = document.querySelector('input[name="stock"]').value;
  const bookInfo = document.querySelector('textarea[name="bookInfo"]').value;
  //오류 메시지 띄울 p태그
  const category_p = document.querySelector('#category-p');
  const bookName_p = document.querySelector('#bookName-p');
  const author_p = document.querySelector('#author-p');
  const bookPrice_p = document.querySelector('#bookPrice-p');
  const stock_p = document.querySelector('#stock-p');
  const bookInfo_p = document.querySelector('#bookInfo-p');
  //입력되는 데이터가 빈값이면 안된다.
  if(categoryNo === ''){
    //오류 메시지 p
    category_p.textContent = '카테고리를 선택하셔야합니다.';
    result = false;
  }
  if(bookName === ''){
    bookName_p.textContent = '필수 작성 항목입니다.'; 
    result = false;
  }
  if(author === ''){
    author_p.textContent = '필수 작성 항목입니다.' ;
    result = false;
  }
  if(bookPrice === ''){
    bookPrice_p.textContent = '필수 작성 항목입니다.'; 
    result = false;
  }
  if(stock === ''){
    stock_p.textContent = '필수 작성 항목입니다.' ;
    result = false;
  }
  if(bookInfo === ''){
    bookInfo_p.textContent = '필수 작성 항목입니다.' ;
    result = false;
  }  
  //잘못된 데이터 입력시 오류메시지
  if(!titleRegex.test(bookName)){
    bookName_p.textContent = '책 제목이 올바르지 않습니다.';
    result = false;
  }
  if(!authorRegex.test(author)){
    author_p.textContent = '저자 이름이 잘못되었습니다.';
    result = false;
  }
  if(!priceRegex.test(bookPrice)){
    bookPrice_p.textContent = '가격 정보가 잘못되었습니다.';
    result = false;
  }
  if(!stockRegex.test(stock)){
    stock_p.textContent = '재고 정보가 잘못되었습니다.'; 
    result = false;
  }
  if(!descriptionRegex.test(bookInfo)){
    bookInfo_p.textContent = '책 소개 정보가 잘못되었습니다.';
     result = false;
  }

  return result;
}



