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

// parent하위 폴더 리스트 받기
async function loadNodes(parentId){
	try{
		const url = `/nc/loadNodes?parentId=${parentId}`;
		const res = await fetch(url);
        const nodes = await res.json();
        return nodes;
	} catch (error) {
		console.log(error);
	}
}

async function drawSubDirectory(parentId, idx, level) {
    const container = document.querySelector("#left-bar-container");

    loadNodes(parentId).then(nodes => {
        let insertOffset = 1;

        nodes.filter(
			n => n.type === "FOLDER"
		).forEach(n => {
            const layer = document.createElement("div");
            layer.classList.add("layer");
            layer.classList.add("folder");
            layer.dataset.id = n.id;
            layer.dataset.level = level + 1;
            layer.style.marginLeft = `${layer.dataset.level * 12}px`;

            layer.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-right-fill arrow" viewBox="0 0 16 16"><path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 1 0 0 1.506z"/></svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-folder-fill" viewBox="0 0 16 16"><path d="M9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.825a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31L.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3m-8.322.12q.322-.119.684-.12h5.396l-.707-.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981z"/></svg>
            <span class="folderName">${n.name}</span>`;

            const ref = container.children[idx + insertOffset] ?? null;
            container.insertBefore(layer, ref);

            insertOffset++;
        });

        nodes.filter(
			n => n.type === "FILE"
		).forEach(n => {
            const layer = document.createElement("div");
            layer.classList.add("layer");
            layer.classList.add("file");
            layer.dataset.id = n.id;
            layer.dataset.level = level + 1;
			layer.style.marginLeft = `${layer.dataset.level * 12}px`;
			
            layer.innerHTML = `
			    ${getFileIcon(n.fileType)}
			    <span class="fileName">${n.name}.${n.fileType}</span>
			`;

            const ref = container.children[idx + insertOffset] ?? null;
            container.insertBefore(layer, ref);

            insertOffset++;
        });
    });
}

function removeChildren(parentLayer, parentLevel) {
    const container = document.getElementById("left-bar-container");
    const layers = [...container.children];

    let startIndex = layers.indexOf(parentLayer);

    // 부모 아래의 요소를 훑으면서 level이 더 큰 것만 삭제
    for (let i = startIndex + 1; i < layers.length; i++) {
        let level = Number(layers[i].dataset.level);
        
        // 자식/손자까지 level 비교 후 삭제
        if (level > parentLevel) {
            container.removeChild(layers[i]);
        } else {
            break; // 같은 레벨 또는 상위 레벨이면 그만
        }
    }
}


// 폴더 생성 비동기 함수
async function makefolder(parentId, name) {
    try {
        const url = `/nc/makeNodes?parentId=${parentId}&name=${name}`;
        
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ parentId, name })
        });

        if (!res.ok) {
            throw new Error("요청 실패: " + res.status);
        }

        const result = await res.json();
        return result;
        
    } catch (error) {
        console.log("makefolder error:", error);
        return null;
    }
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
			console.log(result);
			if (result.length > 0) {
				for (let r of result){
					const root = document.createElement("p");
				
					root.classList.add("root");
					root.setAttribute("data-id", r.id);
					root.setAttribute("data-name", r.name);
					root.textContent = r.name;
					
					list.appendChild(root);
					
					root.addEventListener('click', (e)=>{
						list.style.display = "none";
						const bar = document.getElementById('left-bar-container');
						
						str = ``;
						str += `<div class="layer folder" data-level="0" data-id="${e.target.dataset.id}">`;
							str += `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-right-fill arrow" viewBox="0 0 16 16"><path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"/></svg>`;
							str += `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-folder-fill" viewBox="0 0 16 16"><path d="M9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.825a2 2 0 0 1-1.991-1.819l-.637-7a2 2 0 0 1 .342-1.31L.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3m-8.322.12q.322-.119.684-.12h5.396l-.707-.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981z"/></svg>`;
							str += `<span class="folderName">${e.target.dataset.name}</span>`;
						str += `</div>`;
						bar.innerHTML = str;
					})
				}
			} else {
				list.innerHTML = "파일이 없습니다.";
			}
		})
	}
})



document.addEventListener("click", (e) => {
	// 드롭다운 영역 밖 클릭 시 닫기
    if (!e.target.closest(".dropdown")) {
		const list = document.getElementById("loadList");
        list.style.display = "none";
    }
    
    
    // 폴더를 클릭한경우 (화살표 포함)
	if (e.target.closest(".folder")) {
	    const targetLayer = e.target.closest(".layer");
	    const container   = document.getElementById("left-bar-container");
	    const idx         = [...container.children].indexOf(targetLayer);
	    let level         = Number(targetLayer.dataset.level);
	    let id            = targetLayer.dataset.id;
	
	    // 클릭된 layer 안에서 arrow를 찾음
	    const arrow = targetLayer.querySelector(".arrow");
	
	    if (targetLayer.classList.contains('open')) {
	        targetLayer.classList.remove("open");
	
	        // JS로 직접 회전 복원
	        if (arrow) {
	            arrow.style.transform = "translateY(4px) rotate(0deg)";
	            arrow.style.transition = "transform 0.1s ease";
	        }
	
	        removeChildren(targetLayer, level);
	
	    } else {
	        targetLayer.classList.add("open");
	
	        // JS로 회전 적용
	        if (arrow) {
	            arrow.style.transform = "translateY(4px) rotate(90deg)";
	            arrow.style.transition = "transform 0.1s ease";
	        }
	
	        drawSubDirectory(id, idx, level);
	    }
	}
    
    // 파일을 클릭한 경우
    if (e.target.closest(".file")) {
		
	}
	
	
	// 우클릭 메뉴 닫기
	if (!e.target.closest("#contextMenu")) {
		const menu = document.getElementById("contextMenu");
		menu.style.display = "none";
    }
    
    // 우클릭 메뉴
    if (e.target.closest(".menu-item")) {
		const menu = e.target.closest(".menu-item");
	    const action = menu.dataset.action;
	    const contextMenu = document.getElementById("contextMenu");
	
	    // 지금 우클릭한 대상 폴더 ID (우클릭 때 저장한 값)
	    const parentId = contextMenu.dataset.targetId;
	
	    // 새 폴더 선택
	    if (action === "newFolder") {
	        // --- 모달 열기 ---
	        const modal = document.getElementById("newFolderModal");
	        const input = document.getElementById("newFolderName");
	
	        modal.style.display = "flex";
	        modal.dataset.parentId = parentId;
	
	        input.value = "";
	        input.focus();
	        
	        // 취소 버튼
	        document.getElementById("newFolderCancel").addEventListener("click", () => {
			    document.getElementById("newFolderModal").style.display = "none";
			});
			
			// 생성 버튼
	        document.getElementById("newFolderOK").addEventListener("click", () => {
				// 폴더 생성 비동기 함수
			    document.getElementById("newFolderModal").style.display = "none";
			});
	    }
	

		
		// 새 파일 선택
		if (menu.dataset.action == "newFile") {
			
		}
		
		// 이름바꾸기 선택
		if (menu.dataset.action == "rename") {
			
		}
		
		// 삭제 선택
		if (menu.dataset.action == "delete") {
			
		}
		
		// 메뉴 닫기
	    contextMenu.style.display = "none";
	}
});

// 우클릭
document.addEventListener("contextmenu", (e) => {
    // 폴더
    if (e.target.closest(".folder")) {
	    e.preventDefault();
	    const menu = document.getElementById("contextMenu");

	    // 메뉴 위치 설정
	    menu.style.left = `${e.pageX}px`;
	    menu.style.top = `${e.pageY}px`;
	    menu.style.display = "block";
	
	    // 선택한 폴더 ID 저장해두기
	    menu.dataset.targetId = folder.dataset.id;
	}
});