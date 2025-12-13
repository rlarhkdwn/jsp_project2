package service;

import java.io.File;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import domain.Nodes;
import handler.FileHandler;
import repository.NodesDAO;
import repository.NodesDAOImpl;

public class NodesServiceImpl implements NodesService {
	private static final Logger log = LoggerFactory.getLogger(NodesServiceImpl.class);
	
	private NodesDAO ndao;
	
	public NodesServiceImpl() {
		ndao = new NodesDAOImpl();
	}
	
	@Override
	public List<Nodes> loadAll(int rootId) {
		return ndao.loadAll(rootId);
	}

	@Override
	public List<Nodes> loadRoot() {
		return ndao.loadRoot();
	}

	@Override
	public int insertFolder(Nodes node) {
		return ndao.insertFolder(node);
	}
	
	@Override
	public int insertFile(Nodes node) {
		// TODO Auto-generated method stub
		return ndao.insertFile(node);
	}

	@Override
	public int removeNode(int id) {
		return ndao.removeNode(id);
	}

	@Override
	public Nodes getParentNode(int id) {
		// TODO Auto-generated method stub
		return ndao.getParentNode(id);
	}

	@Override
	public Nodes loadFile(int id) {
		// TODO Auto-generated method stub
		return ndao.loadFile(id);
	}

	@Override
	public String getFileContent(String name, String extend) {
		FileHandler fh = new FileHandler();
		return fh.getFile(name, extend);
	}

	@Override
	public int makeFile(String name, String extend) {
		FileHandler fh = new FileHandler();
		return fh.uploadFile(name, extend, "");
	}

	@Override
	public int saveFile(String name, String extend, String content) {
		FileHandler fh = new FileHandler();
		int isOk = fh.uploadFile(name, extend, content);
		return isOk;
	}

	@Override
	public int removeFile(String fileName, String fileType) {
		FileHandler fh = new FileHandler();
		int isOk = fh.removeFile(fileName, fileType);
		return isOk;
	}

	@Override
	public int makeRoot(Nodes node) {
		return ndao.makeRoot(node);
	}

}
