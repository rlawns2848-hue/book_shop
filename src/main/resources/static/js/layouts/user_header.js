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
// 아이디 중복검사와 유효성 검사 같이 진행
const checkDupId = () => {
  //아이디 정규식
  const idRegex = /^[a-zA-Z0-9]{4,20}$/;
  
  //회원가입 아이디 input태그에 입력한 값
  const memId = document.querySelector('#join-modal input[name="memId"]').value;
  //p태그 선택
  const id_p = document.querySelector('#id_p');
  
  //아이디 유효성 검사 실패 시 실행
  //아이디 입력 여부 확인
  if(!idRegex.test(memId)){
    //p태그에 문구
    // id_p.textContent = '아이디를 입력하지 않았습니다.';
    //p태그에 class 추가 글자 빨간색으로 지정
    //태그.classList.add('클래스명') 클래스 추가
    //태그.classList.remove('클래스명') 클래스 제거
    //태그.classList.toggle('클래스명') 클래스 없으면 추가, 클래스 있으면 제거
    // id_p.classList.remove('valid');
    // id_p.classList.add('invalid');
    set_id_p('invalid','아이디는 4~20글자 영문, 숫자만 가능합니다.');
    return;  
  }

  axios.get(`/member-api/check-dup-id?memId=${memId}`)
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
      
      // 회원가입 버튼 활성화(disabled 속성 제거)
      const join_btn = document.querySelector('#join-btn');
      join_btn.removeAttribute('disabled');
    }
    
  })
  .catch((error)=>{
    console.log(error);
    console.log('아이디 중복 검사 중 오류 발생!');
  });  
}
//회원가입 모달창의 id input값 변경시 실행되는 함수
const addDisabled = () => {
  //회원가입 버튼에 disabled속성 추가
  //setAttribute('속성','속성값')
  document.querySelector('#join-btn').setAttribute('disabled','');

  //id유효성 검사 p태그도 초기화
  document.querySelector('#id_p').textContent = '';
}

//회원가입 유효성 검사
//유효성 검사 성공시 true 리턴
const joinValidate = () => {
  //유효성 검사 결과를 저장하는 변수
  let result = true;
  
  //비밀번호 정규식
  const pwRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,20}$/;
  //이름 정규식
  const nameRegex = /^[가-힣]{2,10}$/;
  //연락처 정규식
  const telRegex = /^01[016789]-\d{3,4}-\d{4}$/;
  
  //회원가입 비밀번호 input태그 value
  const memPw = document.querySelector('#join-modal input[name="memPw"]').value;
  //비밀번호 확인
  const confirmPw = document.querySelector('#confirmPw').value;
  //이름
  const memName = document.querySelector('#join-modal input[name="memName"]').value;
  //연락처
  const memTel1 = document.querySelector('input[name="memTel1"]').value;
  const memTel2 = document.querySelector('input[name="memTel2"]').value;
  const memTel3 = document.querySelector('input[name="memTel3"]').value;
  //완성된 연락처
  const memTel = `${memTel1}-${memTel2}-${memTel3}`;

  //비밀번호 유효성 검사 실패시 실행
  if(!pwRegex.test(memPw)){
    result = false;
    document.querySelector('#pw-p').textContent = '비밀번호는 6~20글자, 영문과 숫자 조합만 가능합니다.';
  }
  //비번과 비번확인이 일치하지 않을 때 실행
  if(memPw != confirmPw){
    result = false;
    document.querySelector('#confirm-pw-p').textContent = '비밀번호가 일치하지 않습니다.';
  }
  //이름 유효성 검사 실패시 실행
  if(!nameRegex.test(memName)){
    result = false;
    document.querySelector('#name-p').textContent ='이름은 2~10글자, 한글만 가능합니다.'
  }
  //연락처 유효성 검사 실패시 실행
  if(!telRegex.test(memTel)){
    result = false;
    document.querySelector('#tel-p').textContent = '연락처 정보가 정확하지 않습니다.';
  }

  return result;
}

// 회원가입 JOIN 버튼 클릭 시 실행 함수 동기
// 데이터 유효성 검사 및 회원가입 요청
const join = () => {
  //유효성 검사
  const validate_result = joinValidate();

  //유효성 검사 성공시
  if(validate_result){
    //submit
    document.querySelector('#join-form').submit();
  }

}
//카카오 우편 번호 찾기 기능
//Address의 검색 버튼 클릭하면 주소록이 뜨는 함수
const openPost = () => {
  new kakao.Postcode({
        oncomplete: function(data) {
          //주소 input에 도로명 주소 삽입한다.
           document.querySelector('input[name="memAddr"]').value = data.roadAddress;//도로명 주소
        }
    }).open();
}

//로그인 유효성 검사 함수
//로그인 유효성 검사 성공시 true
const loginValidate = (memId, memPw) => {
  let result = true;

  //유효성 검사 결과 문구를 입력할 p태그
  const pTag = document.querySelector('#login-modal .validate-p');
  //아이디나 비밀번호를 입력하지 않으면 경고문구 출력
  if(memId ==='' || memPw ===''){
    pTag.textContent = '아이디 혹은 비밀번호를 입력하지 않았습니다.';
    result = false;
  }

  return result;
}

//로그인 모달창의 로그인 버튼 클릭시 실행하는 함수
const login = () =>{
  //입력한 아이디와 비밀번호
  const memId = document.querySelector('#login-modal input[name="memId"]').value
  const memPw = document.querySelector('#login-modal input[name="memPw"]').value
  //유효성 검사, 로그인 결과 문구를 입력할 p태그
  const pTag = document.querySelector('#login-modal .validate-p');
  //유효성 검사
  const result = loginValidate(memId, memPw);
  //유효성 섬사 통과 시 비동기 방식으로 로그인
  if(result){
    //로그인 결과에 따른 경고메시지 출력 비동기로 해야함.
    axios.get(`/member-api/login?memId=${memId}&memPw=${memPw}`)
    .then((response)=>{
      //리턴되는 데이터 확인
      console.log(response.data);
      //로그인한 사람의 권한에 따라 이동 페이지가 다름
      //로그인 실패시
      if(response.data === ''){
        pTag.textContent='아이디 혹은 비밀번호를 잘못 입력했습니다.';
      }
      else{//로그인 성공시
        //일발 회원 user -> 도서 목록페이지
        if(response.data.memRole === 'USER'){
          //도서 목록 페이지로 이동
          location.href='/book/list';
        }
        //관리자 admin ->관리자 대시보드 페이지
        else{
          //관리자 대시보드 페이지로 이동
          location.href = '/admin';
        }

      }

    })
    .catch((error)=>{
      console.log('로그인 중 에러 발생!');
      console.log(error);
    });

  }

}



