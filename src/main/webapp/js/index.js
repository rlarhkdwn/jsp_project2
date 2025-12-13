let treeData = [];        // 서버 전체 노드
let openSet = new Set();  // 열린 폴더 id
let root = null;

// 루트 하위 모든 노드 받기
async function loadAll(rootId) {
	const res = await fetch(`/nc/loadAll?rootId=${rootId}`);
    treeData = await res.json();
    renderTree();
}


// root폴더 리스트 받기
async function loadRoot(){
	try{
		const url = "/nc/loadRoot";
		const res = await fetch(url);
        const result = await res.json();
        return result;
	} catch (error) {
		console.log(error);
	}
}

// root만들기
async function makeRoot(rootName){
	try{
		const url = `/nc/makeRoot?rootName=${rootName}`;
		const res = await fetch(url);
        const result = await res.text();
        return result;
	} catch (error) {
		console.log(error);
	}
}

// 부모 노드받기
async function getParentNode(id){
	try{
		const url = `/nc/getParentNode?id=${id}`;
		const res = await fetch(url);
        const node = await res.json();
        return node;
	} catch (error) {
		console.log(error);
	}
}


// File저장하기
async function saveFile(fileName, fileType, content){
	try{
		const url = `/nc/saveFile`;
		const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ fileName, fileType, content })
        });

        const isOk = await res.text();
        return isOk;
	} catch (error) {
		console.log(error);
	}	
}

// File 삭제
async function removeFile(fileName, fileType){
	try{
		const url = `/nc/removeFile?fileName=${fileName}&fileType=${fileType}`;
		const res = await fetch(url);
        const isOk = await res.text();
        return isOk;
	} catch (error) {
		console.log(error);
	}	
}

// 폴더 생성 비동기 함수
async function makeFolder(parentId, name) {
    try {
        const url = '/nc/makeFolder';
        
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ parentId, name })
        });

        const isOk = await res.text();
        return isOk;
        
    } catch (error) {
        console.log("makefolder error:", error);
        return null;
    }
}


// 파일 생성 비동기 함수
async function makeFile(parentId, name, extend) {
    try {
        const url = '/nc/makeFile';
        
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ parentId, name, extend })
        });

        const isOk = await res.text();
        return isOk;
        
    } catch (error) {
        console.log("makefolder error:", error);
        return null;
    }
}

// 해당 노드 삭제 함수(자식까지)
async function removeNode(id){
	try{
		const url = `/nc/removeNode?id=${id}`;
		const res = await fetch(url);
        const isOk = await res.text();
        return isOk;
	} catch (error) {
		console.log(error);
	}
}


// id로 파일 정보(노드) 받아오기
async function loadFile(id){
	try{
		const url = `/nc/loadFile?id=${id}`;
		const res = await fetch(url);
	    return await res.json();
	} catch (error) {
		console.log(error);
	}	
}

// 파일명, 확장자를 받아 내용을 보내주는 함수
async function getFileContent(name, extend){
	try{
		const url = `/nc/getFileContent?name=${name}&extend=${extend}`;
		const res = await fetch(url);
	    return await res.text();
	} catch (error) {
		console.log(error);
	}
}


// 노드 랜더링
function renderTree() {
    const container = document.getElementById("left-bar-container");
    container.innerHTML = "";

    function draw(parentId, level) {
        const children = treeData.filter(n => n.parentId == parentId);

        const folders = children.filter(n => n.type === "FOLDER");
        const files = children.filter(n => n.type !== "FOLDER");
        const orderedChildren = [...folders, ...files];

        for (const node of orderedChildren) {
            const layer = document.createElement("div");
            layer.classList.add("layer");
            layer.classList.add(node.type === "FOLDER" ? "folder" : "file");
            layer.dataset.id = node.id;
            layer.dataset.level = level;
            layer.style.marginLeft = `${level * 20}px`;

            if (node.type === "FOLDER") {
                if (openSet.has(String(node.id))) { // 열린 폴더
                    layer.innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-down-fill" viewBox="0 0 16 16">
                            <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/>
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-folder-fill" viewBox="0 0 16 16">
                            <path d="M9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.825a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31L.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3"/>
                        </svg>
                        <span class="folderName">${node.name}</span>
                    `;
                } else { // 닫힌 폴더
                    layer.innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-right-fill" viewBox="0 0 16 16">
                            <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 1 0 0 1.506z"/>
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-folder-fill" viewBox="0 0 16 16">
                            <path d="M9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.825a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31L.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3"/>
                        </svg>
                        <span class="folderName">${node.name}</span>
                    `;
                }
            } else { // 파일
                layer.innerHTML = `
                    ${getFileIcon(node.fileType)}
                    <span class="fileName">${node.name}.${node.fileType}</span>
                `;
            }

            container.appendChild(layer);

            // 열린 폴더만 재귀
            if (node.type === "FOLDER" && openSet.has(String(node.id))) {
                draw(node.id, level + 1);
            }
        }
    }

    draw(0, 0); // root부터 시작
}

// 폴더 삭제시 자식까지 openSet에서 삭제
function removeOpenSetByTargetId(targetId) {
    const container = document.getElementById("left-bar-container");
    const layers = [...container.children];

    const targetLayer = layers.find(l => l.dataset.id == targetId);
    if (!targetLayer) return;

    const targetLevel = Number(targetLayer.dataset.level);
    const startIndex = layers.indexOf(targetLayer);

    // 자기 자신도 제거
    openSet.delete(targetId);

    // 아래 자식들만 제거
    for (let i = startIndex + 1; i < layers.length; i++) {
        const level = Number(layers[i].dataset.level);

        if (level > targetLevel) {
            openSet.delete(layers[i].dataset.id);
        } else {
            break;
        }
    }
}

// 삭제폴다 하위 삭제 파일들 구하는 함수
function getRemoveFiles(targetId) {
    const files = [];

    function traverse(parentId) {
        // parentId의 직속 자식 찾기
        const children = treeData.filter(n => n.parentId == parentId);

        children.forEach(n => {
            if (n.type === "FILE") {
                files.push({ fileName: n.name, fileType: n.fileType });
            } else if (n.type === "FOLDER") {
                traverse(n.id); // 폴더면 하위 재귀 탐색
            }
        });
    }

	const node = treeData.find(n => n.id == targetId);
	files.push({ fileName: node.name, fileType: node.fileType })

    traverse(targetId);
    return files;
} 

// 컨테이너에서 몇번째 layer인지 구하기
function getIndexInLevel(el) {
    const container = document.getElementById("left-bar-container");
    return [...container.children].indexOf(el);
}


// 파일 확장자별 아이콘 받기
function getFileIcon(fileType) { 
    switch(fileType.toLowerCase()) {
        case "txt": return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-filetype-txt" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M14 4.5V14a2 2 0 0 1-2 2h-2v-1h2a1 1 0 0 0 1-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zM1.928 15.849v-3.337h1.136v-.662H0v.662h1.134v3.337zm4.689-3.999h-.894L4.9 13.289h-.035l-.832-1.439h-.932l1.228 1.983-1.24 2.016h.862l.853-1.415h.035l.85 1.415h.907l-1.253-1.992zm1.93.662v3.337h-.794v-3.337H6.619v-.662h3.064v.662H8.546Z"/>
</svg>`;
        case "gif":
            return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-filetype-gif" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M14 4.5V14a2 2 0 0 1-2 2H9v-1h3a1 1 0 0 0 1-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zM3.278 13.124a1.4 1.4 0 0 0-.14-.492 1.3 1.3 0 0 0-.314-.407 1.5 1.5 0 0 0-.48-.275 1.9 1.9 0 0 0-.636-.1q-.542 0-.926.229a1.5 1.5 0 0 0-.583.632 2.1 2.1 0 0 0-.199.95v.506q0 .408.105.745.105.336.32.58.213.243.533.377.323.132.753.132.402 0 .697-.111a1.29 1.29 0 0 0 .788-.77q.097-.261.097-.551v-.797H1.717v.589h.823v.255q0 .199-.09.363a.67.67 0 0 1-.273.264 1 1 0 0 1-.457.096.87.87 0 0 1-.519-.146.9.9 0 0 1-.305-.413 1.8 1.8 0 0 1-.096-.615v-.499q0-.547.234-.85.237-.3.665-.301a1 1 0 0 1 .3.044q.136.044.236.126a.7.7 0 0 1 .17.19.8.8 0 0 1 .097.25zm1.353 2.801v-3.999H3.84v4h.79Zm1.493-1.59v1.59h-.791v-3.999H7.88v.653H6.124v1.117h1.605v.638z"/>
</svg>`;
        case "pdf":
            return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-filetype-pdf" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M14 4.5V14a2 2 0 0 1-2 2h-1v-1h1a1 1 0 0 0 1-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zM1.6 11.85H0v3.999h.791v-1.342h.803q.43 0 .732-.173.305-.175.463-.474a1.4 1.4 0 0 0 .161-.677q0-.375-.158-.677a1.2 1.2 0 0 0-.46-.477q-.3-.18-.732-.179m.545 1.333a.8.8 0 0 1-.085.38.57.57 0 0 1-.238.241.8.8 0 0 1-.375.082H.788V12.48h.66q.327 0 .512.181.185.183.185.522m1.217-1.333v3.999h1.46q.602 0 .998-.237a1.45 1.45 0 0 0 .595-.689q.196-.45.196-1.084 0-.63-.196-1.075a1.43 1.43 0 0 0-.589-.68q-.396-.234-1.005-.234zm.791.645h.563q.371 0 .609.152a.9.9 0 0 1 .354.454q.118.302.118.753a2.3 2.3 0 0 1-.068.592 1.1 1.1 0 0 1-.196.422.8.8 0 0 1-.334.252 1.3 1.3 0 0 1-.483.082h-.563zm3.743 1.763v1.591h-.79V11.85h2.548v.653H7.896v1.117h1.606v.638z"/>
</svg>`;
        default: // 기본값 txt
            return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-filetype-txt" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M14 4.5V14a2 2 0 0 1-2 2h-2v-1h2a1 1 0 0 0 1-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zM1.928 15.849v-3.337h1.136v-.662H0v.662h1.134v3.337zm4.689-3.999h-.894L4.9 13.289h-.035l-.832-1.439h-.932l1.228 1.983-1.24 2.016h.862l.853-1.415h.035l.85 1.415h.907l-1.253-1.992zm1.93.662v3.337h-.794v-3.337H6.619v-.662h3.064v.662H8.546Z"/>
</svg>`;
    }
}

// 불러오기 드롭다운
document.getElementById('loadBtn').addEventListener('click', ()=>{
    const list = document.getElementById("loadList");

    list.style.display = list.style.display === "block" ? "none" : "block";
	if (list.style.display === "block") {
		list.innerHTML = "";
		loadRoot().then(result => {
			if (result.length > 0) {
				for (let r of result){
					const rootFolder = document.createElement("p");
				
					rootFolder.classList.add("root");
					rootFolder.setAttribute("data-id", r.id);
					rootFolder.setAttribute("data-name", r.name);
					rootFolder.textContent = r.name;
					
					list.appendChild(rootFolder);
					
					rootFolder.addEventListener('click', (e)=>{
						list.style.display = "none";
						root = e.target.dataset.id;
						loadAll(root);
						renderTree();
						openSet = new Set();
					})
				}
			} else {
				list.innerHTML = "파일이 없습니다.";
			}
		})
	}
})


document.addEventListener("click", async (e) => {
	// 드롭다운 영역 밖 클릭 시 닫기
    if (!e.target.closest(".dropdown")) {
		const list = document.getElementById("loadList");
        list.style.display = "none";
    }
	
	// 새로만들기 root생성
	if (e.target.id == 'addBtn'){
		// --- 모달 열기 ---
        const modal = document.getElementById("newRootModal");
        const input = document.getElementById("newRootName");
		document.getElementById("newRootModalTitle").innerText = `새로만들기`;
		
        modal.style.display = "flex";

        input.value = "";
        input.focus();
	}
	
	// 새로만들기 확인
	if (e.target.id == 'newRootOK') {
		const rootName = document.getElementById('newRootName').value;
		makeRoot(rootName).then(id => {
			loadAll(id);
			renderTree();
		})
		
		
		document.getElementById("newRootModal").style.display = "none";
	}

	// 새로만들기 취소
	if (e.target.id == 'newRootCancel') {
		document.getElementById("newRootName").value = '';
		document.getElementById("newRootModal").style.display = "none";
	}
	
	
	// 저장하기
	if (e.target.id == 'saveBtn'){
		const contentBox = document.getElementById('contentBox');
		const textarea = contentBox.querySelector('textarea');
		const fileName = contentBox.dataset.fileName;
		const fileType = contentBox.dataset.fileType;
		const content = textarea.value;
		saveFile(fileName, fileType, content);
	}
    
    
    // 폴더를 클릭한경우 (화살표 포함) => 폴더 열기
	if (e.target.closest(".folder")) {
	    let id = e.target.closest(".folder").dataset.id;
		if (openSet.has(id)) {
			openSet.delete(id);
		} else {
			openSet.add(id);			
		}
		renderTree();
	}
    
	
    // 파일을 클릭한 경우 => 파일 열기
	if (e.target.closest(".file")) {
	    let id = e.target.closest('.layer').dataset.id;

	    (async () => {
	        const file = await loadFile(id);	        
	        const fileContent = await getFileContent(file.name, file.fileType);

	        const contentBox = document.getElementById('contentBox');
	        contentBox.innerHTML = `<textarea id="contentArea">${fileContent}</textarea>`;
			contentBox.dataset.fileName = file.name;
			contentBox.dataset.fileType = file.fileType;
	    })();
	}
	
	
	// 우클릭 메뉴 닫기
	if (!e.target.closest("#contextMenu")) {
		const menu = document.getElementById("contextMenu");
		menu.style.display = "none";
    }
    
    // 우클릭 메뉴
    if (e.target.closest(".menu-item")) {
		const menu = document.getElementById("contextMenu");
		const menuItem = e.target.closest(".menu-item");
	    const action = menuItem.dataset.action;
	
	    // 지금 우클릭한 대상 폴더 ID (우클릭 때 저장한 값)
	    const targetId = menu.dataset.targetId;
	
	    // 새 폴더, 새파일 선택
	    if (action === "newFolder" || action == "newFile") {
			// 모달에 선택한 메뉴 저장
			menu.dataset.action = action;
			
	        // --- 모달 열기 ---
	        const modal = document.getElementById("newNodeModal");
	        const input = document.getElementById("newNodeName");
			document.getElementById("newNodeModalTitle").innerText = `새 ${action === "newFolder" ? "폴더" : "파일"} 만들기`;
			
	        modal.style.display = "flex";
	        modal.dataset.parentId = targetId;
	
	        input.value = "";
	        input.focus();
	    }
		
		// 삭제 선택
		if (action == "delete") {
			removeOpenSetByTargetId(targetId);
			removeNode(targetId).then(_ => {
				const files = getRemoveFiles(targetId);
				console.log(files);
				for(let file of files) {
					removeFile(file.fileName, file.fileType);
				}
				loadAll(root);
				renderTree();
			});	
		}
		
		// 메뉴 닫기
	    menu.style.display = "none";
	}
	
	// 노드 생성 취소
	if (e.target.closest(".newNodeCancel")) {
		document.getElementById("newNodeName").value = '';
		document.getElementById("newNodeModal").style.display = "none";
	}
	
	// 노드 생성 확인
	if (e.target.closest(".newNodeOK")) {
		const menu = document.getElementById("contextMenu");
		let parentId = null;
		
		// parentId 구하기
		// 우클릭 대상이 FOLDER일경우 폴더 하위에 생성
		if (menu.dataset.type == "FOLDER") {
			document.getElementById("newNodeModal").style.display = "none";
			parentId = menu.dataset.targetId; // 우클릭시 저장했던 id
	     
		} else if (menu.dataset.type == "FILE") { // 우클릭 대상이 파일일 경우 같은 레벨에 생성
			const parentNode = await getParentNode(menu.dataset.targetId);
			parentId = parentNode.id;
		}

		
		// 생성
		if (menu.dataset.action === "newFolder") {
			// 폴더 생성 비동기 함수
			let name = document.getElementById('newNodeName').value;
			makeFolder(parentId, name).then(result => {
				console.log("폴더 생성 " + (result > 0 ? "성공" : "실패"))
				openSet.add(parentId);
				loadAll(root);
				renderTree();
			});

			// 우클릭 메뉴창 닫기
			document.getElementById("newNodeModal").style.display = "none";
			
		} else if (menu.dataset.action === "newFile") { // 새 파일 생성
			// 파일 생성 비동기 함수
			let input = document.getElementById('newNodeName').value;
			let dotIndex = input.lastIndexOf(".");
			let name = input.substring(0, dotIndex);      // 파일명
			let extend = input.substring(dotIndex + 1);   // 확장자
			if (dotIndex == -1) {
				name = input;
				extend = "txt";
			}
			makeFile(parentId, name, extend).then(result => {
				console.log("파일 생성 " + (result > 0 ? "성공" : "실패"))
				openSet.add(parentId);
				loadAll(root);
				renderTree();
			});

			// 우클릭 메뉴창 닫기
			document.getElementById("newNodeModal").style.display = "none";		
		}

	}
});

// 우클릭
document.addEventListener("contextmenu", (e) => {
	const target = e.target.closest(".folder, .file");

	if (target) {
	    e.preventDefault();
		const menu = document.getElementById("contextMenu");
	  	// 선택한 노드 ID 저장
	  	menu.dataset.targetId = target.dataset.id;

		// 메뉴 위치 설정
		menu.style.left = `${e.pageX}px`;
		menu.style.top = `${e.pageY}px`;
		menu.style.display = "block";
		
		// 타입 저장 (folder 또는 file)
		if (target.classList.contains("folder")) {
			menu.dataset.type = "FOLDER";
	    } else if (target.classList.contains("file")) {
	    	menu.dataset.type = "FILE";
	    }
	}
});