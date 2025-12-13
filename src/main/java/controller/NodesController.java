package controller;

import java.io.BufferedReader;
import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import javax.servlet.RequestDispatcher;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.json.simple.JSONArray;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import domain.Nodes;
import service.NodesService;
import service.NodesServiceImpl;


@WebServlet("/nc/*")
public class NodesController extends HttpServlet {
	private static final long serialVersionUID = 1L;
	private static final Logger log = LoggerFactory.getLogger(NodesController.class);
	private RequestDispatcher rdp;

	private String destPage;
    
	private int isOk;
	
	private NodesService nsv;

    public NodesController() {
    	nsv = new NodesServiceImpl();
    }
    
	protected void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		request.setCharacterEncoding("UTF-8");
		response.setCharacterEncoding("UTF-8");
		response.setContentType("text/html; charset=UTF-8");

		String uri = request.getRequestURI();		
		String path = uri.substring(uri.lastIndexOf("/")+1);
		log.info(">>> {}", path);
		
		switch(path) {
		case "loadAll":
			try {
				int rootId = Integer.parseInt(request.getParameter("rootId"));
				List<Nodes> nodes = nsv.loadAll(rootId);
				log.info(">>> loadAll " + (nodes.size() > 0 ? "성공" : "실패"));
				
				JSONArray jsonArray = new JSONArray(); // [] (array)
				for(Nodes n : nodes) {
					JSONObject obj = new JSONObject(); // {} (map)
					obj.put("id", n.getId());
					obj.put("parentId", n.getParentId());
					obj.put("name", n.getName());
					obj.put("type", n.getType().name()); // enum은 string으로 변환
					obj.put("fileType", n.getFileType());
					jsonArray.add(obj);
				}
				log.info(">>> jsonArray " + jsonArray);
				
				// jsonArray => string 변환을 해야 전송 가능
				String jsonData = jsonArray.toJSONString();
				
				PrintWriter out = response.getWriter();
				out.print(jsonData);
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			
			break;
		
		case "loadRoot":
			try {
				List<Nodes> nodes = nsv.loadRoot();
				log.info(">>> loadRoot " + (nodes.size() > 0 ? "성공" : "실패"));
				
				JSONArray jsonArray = new JSONArray(); // [] (array)
				for(Nodes n : nodes) {
					JSONObject obj = new JSONObject(); // {} (map)
					obj.put("id", n.getId());
					obj.put("parentId", n.getParentId());
					obj.put("name", n.getName());
					obj.put("type", n.getType().name()); // enum은 string으로 변환
					obj.put("fileType", n.getFileType());
					jsonArray.add(obj);
				}
				log.info(">>> jsonArray " + jsonArray);
				
				// jsonArray => string 변환을 해야 전송 가능
				String jsonData = jsonArray.toJSONString();
				
				PrintWriter out = response.getWriter();
				out.print(jsonData);
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			break;
			
		case "makeRoot":
			try {
				String rootName = request.getParameter("rootName");
				Nodes node = new Nodes(rootName);
				int id = nsv.makeRoot(node);
				
				log.info(">>> loadRoot " + (id > 0 ? "성공" : "실패"));		
				
				response.setContentType("application/json; charset=UTF-8");
				response.getWriter().print(id);	
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			
		case "makeFolder":
			try {
				BufferedReader br = request.getReader();
			    StringBuilder sb = new StringBuilder();
			    String line;

			    while ((line = br.readLine()) != null) {
			        sb.append(line);
			    }

			    String jsonData = sb.toString();
			    log.info(">>> POST Body = " + jsonData);

			    // json-simple parser
			    JSONParser parser = new JSONParser();
			    JSONObject json = (JSONObject) parser.parse(jsonData);

			    // 값 추출
			    int parentId = Integer.parseInt(json.get("parentId").toString());
			    String name = json.get("name").toString();

			    // 객체 생성
			    Nodes node = new Nodes(parentId, name);

			    // 서비스 호출
			    int isOk = nsv.insertFolder(node);
			    log.info(">>> insertFolder " + (isOk > 0 ? "성공" : "실패"));

			    // 응답
			    response.setContentType("application/json; charset=UTF-8");
			    response.getWriter().print(isOk);
				
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			break;
			
		case "makeFile":
			try {
				BufferedReader br = request.getReader();
			    StringBuilder sb = new StringBuilder();
			    String line;

			    while ((line = br.readLine()) != null) {
			        sb.append(line);
			    }

			    String jsonData = sb.toString();
			    log.info(">>> POST Body = " + jsonData);

			    // json-simple parser
			    JSONParser parser = new JSONParser();
			    JSONObject json = (JSONObject) parser.parse(jsonData);

			    // 값 추출
			    int parentId = Integer.parseInt(json.get("parentId").toString());
			    String name = json.get("name").toString();
			    String extend = json.get("extend").toString();

			    // 객체 생성
			    Nodes node = new Nodes(parentId, name, extend);

			    // 서비스 호출
			    int isOk = nsv.insertFile(node);
			    log.info(">>> insertFile " + (isOk > 0 ? "성공" : "실패"));
			    
			    if (isOk > 0) {
			    	nsv.makeFile(name, extend);
			    }

			    // 응답
			    response.setContentType("application/json; charset=UTF-8");
			    response.getWriter().print(isOk);
				
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			
			break;
			
		case "removeNode":
			try {
				int id = Integer.parseInt(request.getParameter("id"));
				int isOk = nsv.removeNode(id);
				log.info(">>> removeNode " + (isOk > 0 ? "성공" : "실패"));
				
				response.setContentType("application/json; charset=UTF-8");
			    response.getWriter().print(isOk);
			    
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			break;
			
		case "removeFile":
			try {
				String fileName = request.getParameter("fileName");
				String fileType = request.getParameter("fileType");
				int isOk = nsv.removeFile(fileName, fileType);
				log.info(">>> removeFile " + (isOk > 0 ? "성공" : "실패"));
				
				response.setContentType("application/json; charset=UTF-8");
			    response.getWriter().print(isOk);
			    
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			break;
			
		case "getParentNode":
			try {
				int id = Integer.parseInt(request.getParameter("id"));
				Nodes node = nsv.getParentNode(id);
				log.info(">>> getParentNode " + (node != null ? "성공" : "실패"));
			    
				JSONObject obj = new JSONObject();

				obj.put("id", node.getId());
				obj.put("parentId", node.getParentId());
				obj.put("name", node.getName());
				obj.put("type", node.getType().name());
				obj.put("fileType", node.getFileType());

				log.info(">>> obj " + obj);
				
				// jsonArray => string 변환을 해야 전송 가능
				String jsonData = obj.toJSONString();
				
				PrintWriter out = response.getWriter();
				out.print(jsonData);
			    
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			
			break;

		case "loadFile":
			try {
				int id = Integer.parseInt(request.getParameter("id"));
				Nodes node = nsv.loadFile(id);
				log.info(">>> loadFile " + (node != null ? "성공" : "실패"));
				
				JSONObject obj = new JSONObject();
				
				obj.put("id", node.getId());
				obj.put("parentId", node.getParentId());
				obj.put("name", node.getName());
				obj.put("type", node.getType().name());
				obj.put("fileType", node.getFileType());
				
				log.info(">>> obj " + obj);
				
				// jsonArray => string 변환을 해야 전송 가능
				String jsonData = obj.toJSONString();
				
				PrintWriter out = response.getWriter();
				out.print(jsonData);			
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			break;
			
		case "getFileContent":
			try {
				String name = request.getParameter("name");
				String extend = request.getParameter("extend");
				
				// 저장공간에서 파일 내용 불러오기
				String content = nsv.getFileContent(name, extend);
				
				response.setContentType("application/json; charset=UTF-8");
			    response.getWriter().print(content);
				
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			
			break;
			
		case "saveFile":
			try {
				BufferedReader br = request.getReader();
			    StringBuilder sb = new StringBuilder();
			    String line;

			    while ((line = br.readLine()) != null) {
			        sb.append(line);
			    }

			    String jsonData = sb.toString();
			    log.info(">>> POST Body = " + jsonData);

			    // json-simple parser
			    JSONParser parser = new JSONParser();
			    JSONObject json = (JSONObject) parser.parse(jsonData);

			    // 값 추출
			    String name = json.get("fileName").toString();
			    String extend = json.get("fileType").toString();
			    String content = json.get("content").toString();
			    
				int isOk = nsv.saveFile(name, extend, content);
				
				response.setContentType("application/json; charset=UTF-8");
			    response.getWriter().print(isOk);
				
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
			break;
		}
	}

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		service(request, response);
	}

	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		service(request, response);
	}

}
