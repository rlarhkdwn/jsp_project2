# JSP 파일/폴더 트리 관리 프로젝트

간단한 JSP 기반 프로젝트로, 파일과 폴더를 트리 구조로 관리하는 기능을 구현한 예제입니다.

# 기능
- 폴더 생성, 삭제
- 파일 생성, 삭제, 읽기, 저장
- 트리 구조로 파일/폴더 표시
- 브라우저에서 간단히 파일 내용을 편집 가능

# 사용 기술
- Java (Servlet)
- JSP
- JavaScript
- HTML/CSS

# 설치 및 실행
1. jdk-11, tomcat v9.0
2. handler > FileHandler 에서 파일 저장경로 설정(private final String UPLOAD_DIR = "C:\\Users\\User\\Desktop\\project\\_fileUpload\\";)
3. DB 테이블 생성
4. DB 연결 (orm 패키지 안에 mybatisConfig.xml 추가)

# DB 구문
CREATE TABLE nodes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    parent_id INT,
    name VARCHAR(50) NOT NULL,
    type ENUM('FOLDER', 'FILE') NOT NULL,
    file_type VARCHAR(50),   -- 파일일 때만
    created_at DATETIME DEFAULT NOW(),
    FOREIGN KEY (parent_id) REFERENCES nodes(id)
        ON DELETE CASCADE
);

# 이미지
## 루트 불러오기
<img width="1919" height="945" alt="Image" src="https://github.com/user-attachments/assets/35204ae4-d1e8-4c21-a75c-61e83873e595" />

## 폴더 클릭해서 하위 폴더/파일 불러오기
<img width="1919" height="943" alt="Image" src="https://github.com/user-attachments/assets/79ee809f-08eb-49b1-8cdd-75235bc21772" />

## 우클릭 메뉴
<img width="1919" height="945" alt="Image" src="https://github.com/user-attachments/assets/7b27c2c6-c087-41c1-bac4-4cb5291a8240" />

## 새 파일 생성(txt만 정상적으로 읽기 쓰기 가능)
<img width="1919" height="946" alt="Image" src="https://github.com/user-attachments/assets/2401ac08-0b3a-4729-8eef-e96400f9cbd5" />
<img width="1919" height="949" alt="Image" src="https://github.com/user-attachments/assets/6ad21868-e3cb-4191-9bf1-4a3001ccc939" />

## 실제 파일 저장
<img width="1919" height="1028" alt="Image" src="https://github.com/user-attachments/assets/a2ba1b69-3821-4ed2-a563-8cc5da8cea1b" />

## DB 테이블
<img width="1919" height="408" alt="Image" src="https://github.com/user-attachments/assets/85c696b9-e596-4e3a-aced-a3bbdf998107" />
