<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
<link rel="stylesheet" href="css/index.css">
</head>
<body>
	<div id="top">
		<div class="dropdown">
			<button id="loadBtn" class="topBtn">불러오기</button>
			<div id="loadList"></div>
		</div>
		<button id="addBtn" class="topBtn">새로 만들기</button>
		<button id="saveBtn" class="topBtn">저장</button>
	</div>
	
	<div id="body">
		<div id="left-bar-container"></div>
		<div id="contextMenu">
		    <p class="menu-item" data-action="newFolder">새 폴더</p>
		    <p class="menu-item" data-action="newFile">새 파일</p>
		    <p class="menu-item" data-action="rename">이름 변경</p>
		    <p class="menu-item" data-action="delete">삭제</p>
		</div>
		<div id="main">
			<div id="open_files"></div>
			<div id=content></div>
		</div>
	</div>
	
	<div id="newFolderModal" class="modal">
    	<div class="modal-content">
	        <h3>새 폴더 만들기</h3>
	        <input type="text" id="newFolderName" placeholder="폴더 이름을 입력하세요">
	        <div class="modal-buttons">
	            <button id="newFolderCancel">취소</button>
	            <button id="newFolderOK">생성</button>
	        </div>
        </div>
    </div>
</div>
	
	<script type="text/javascript" src="js/index.js"></script>
</body>
</html>