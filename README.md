# JSP 파일/폴더 트리 관리 프로젝트

간단한 JSP 기반 프로젝트로, 파일과 폴더를 트리 구조로 관리하는 기능을 구현한 예제입니다.

## 기능
- 폴더 생성, 삭제
- 파일 생성, 삭제, 읽기, 저장
- 트리 구조로 파일/폴더 표시
- 브라우저에서 간단히 파일 내용을 편집 가능

## 사용 기술
- Java (Servlet)
- JSP
- JavaScript
- HTML/CSS

## 설치 및 실행
1. jdk-11, tomcat v9.0
2. handler > FileHandler 에서 파일 저장경로 설정(private final String UPLOAD_DIR = "C:\\Users\\User\\Desktop\\project\\_fileUpload\\";)
3. DB 테이블 생성
4. DB 연결 (orm 패키지 안에 mybatisConfig.xml 추가)

## DB 구문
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
