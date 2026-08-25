//-----모달 관련 함수------//
//모달창 오픈(active 클래스 추가)
const openModal = (modal_id) => {
  const modal_tag = document.querySelector(modal_id);
  modal_tag.classList.add('active');

}
//모달창 닫기(active 클래스 삭제)
const closeModal = (modal_id) => {
  const modal_tag = document.querySelector(modal_id);
  modal_tag.classList.remove('active');

  //모달창 안의 폼 요소들을 초기화
  //모달창 안에 form태그가 있을 때만 실행한다.
  //모달창 안에서 form태그 찾는다.
  const form_tag = modal_tag.querySelector('form');
  if(form_tag != null){//form태그 있으면
    //form 태그 안 폼요소 초기화
    form_tag.reset();
    //id유효성 검사 p태그들 모두 초기화
    //textContent는 앞이 태그일때만 가능하다.
    //앞이 태그여야 함수를 쓸 수 있다.
    //여러개의 태그를 선택한 경우에는 배열로 나온다.
    const pTags = document.querySelectorAll('.validate-p');
    //반목문
    for(const pTag of pTags){
      pTag.textContent = '';
    }

  }

}
// onclick에 여러 함수를 넣을 수도 있지만 그닥 쓰지 않는 방법이다.
// 본래 쓰는 함수에 기능을 추가하는 방법을 많이 쓴다.
