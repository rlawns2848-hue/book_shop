//function함수는 호출이 선언보다 위에 있어도 문제가 없지만
//화살표 함수는 선언이 호출보다 위에 있어야한다.
//아이디 중복 검사 결과 p태그 디자인 변경하는 함수
const set_id_p = (result, msg) => {
  //p태그 선택
  const id_p = document.querySelector('#id_p');
  
  id_p.textContent = msg;
  //유효한 결과
  if(result === 'valid'){
    id_p.classList.add('valid');
    id_p.classList.remove('invalid');
  }
  else{ //invalid
    id_p.classList.add('invalid');
    id_p.classList.remove('valid');
  }
}

// 아이디 중복검사 버튼 클릭시 실행 함수 비동기
const checkDupId = () => {
  

  //입력한 아이디
  const memId = document.querySelector('#memId').value;
  //p태그 선택
  const id_p = document.querySelector('#id_p');
  
  //아이디 입력 여부 확인
  if(memId === ''){
    //p태그에 문구
    // id_p.textContent = '아이디를 입력하지 않았습니다.';
    //p태그에 class 추가 글자 빨간색으로 지정
    //태그.classList.add('클래스명') 클래스 추가
    //태그.classList.remove('클래스명') 클래스 제거
    //태그.classList.toggle('클래스명') 클래스 없으면 추가, 클래스 있으면 제거
    // id_p.classList.remove('valid');
    // id_p.classList.add('invalid');
    set_id_p('invalid','아이디를 입력하지 않았습니다.');
    return;  
  }

  axios.get(`/member/check-dup-id?memId=${memId}`)
  .then((response)=>{
    console.log(response);
    console.log(response.data);
    
    if(response.data){//중복인 경우
      // id_p.textContent = '중복인 아이디입니다.';
      // id_p.classList.add('invalid');
      // id_p.classList.remove('valid');
      set_id_p('invalid','중복된 아이디입니다.');
    }
    else{//중복이 아닌 경우
      // id_p.textContent = '사용 가능한 아이디입니다.';
      // id_p.classList.add('valid');
      // id_p.classList.remove('invalid');
      set_id_p('valid','사용가능한 아이디입니다.');
    }
    
  })
  .catch((error)=>{
    console.log(error);
    console.log('아이디 중복 검사 중 오류 발생!');
  });  
}

// 데이터 유효성 검사
// 회원가입 JOIN 버튼 클릭 시 실행 함수 동기
const isValidata = () => {

}

