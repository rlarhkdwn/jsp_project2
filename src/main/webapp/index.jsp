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
	
	<div id="newRootModal" class="modal">
    	<div class="modal-content">
	        <h3 id="newRootModalTitle">새 폴더 만들기</h3>
	        <input type="text" id="newRootName" placeholder="이름을 입력하세요">
	        <div class="modal-buttons">
	            <button class="newNodeCancel" id="newRootCancel">취소</button>
	            <button class="newNodeOK" id="newRootOK">생성</button>
	        </div>
        </div>
    </div>
	
	<div id="body">
		<div id="left-bar-container"></div>
		<div id="contextMenu">
		    <p class="menu-item" data-action="newFolder">새 폴더</p>
		    <p class="menu-item" data-action="newFile">새 파일</p>
		    <p class="menu-item" data-action="delete">삭제</p>
		</div>
		<div id="main">
			<div id=contentBox></div>
		</div>
	</div>
	
	<div id="newNodeModal" class="modal">
    	<div class="modal-content">
	        <h3 id="newNodeModalTitle">새 폴더 만들기</h3>
	        <input type="text" id="newNodeName" placeholder="이름을 입력하세요">
	        <div class="modal-buttons">
	            <button class="newNodeCancel" id="newNodeCancel">취소</button>
	            <button class="newNodeOK" id="newNodeOK">생성</button>
	        </div>
        </div>
    </div>
</div>
	
	<script type="text/javascript" src="js/index.js"></script>
</body>
</html>