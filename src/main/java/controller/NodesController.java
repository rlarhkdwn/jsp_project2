package controller;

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
			
		case "loadNodes":
			try {
				int parentId = Integer.parseInt(request.getParameter("parentId"));
				List<Nodes> nodes = nsv.loadNodes(parentId);
				log.info(">>> loadNodes " + (nodes.size() > 0 ? "성공" : "실패"));
				
				JSONArray jsonArray = new JSONArray();
				for(Nodes n : nodes) {
					JSONObject obj = new JSONObject();
					obj.put("id", n.getId());
					obj.put("parentId", n.getParentId());
					obj.put("name", n.getName());
					obj.put("type", n.getType().name());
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
			
		case "makeFolder":
			try {
				int parentId = Integer.parseInt(request.getParameter("parentId"));
				String name = request.getParameter("name");
				Nodes node = new Nodes(parentId, name);
				int isOk = nsv.insert(node);
				
			} catch (Exception e) {
				// TODO: handle exception
				e.printStackTrace();
			}
		}
	}

	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		service(request, response);
	}

	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		service(request, response);
	}

}
