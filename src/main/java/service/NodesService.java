package service;

import java.io.File;
import java.util.List;

import domain.Nodes;

public interface NodesService {
	
	List<Nodes> loadAll(int rootId);

	List<Nodes> loadRoot();

	int insertFolder(Nodes node);
	
	int insertFile(Nodes node);

	int removeNode(int id);

	Nodes getParentNode(int id);

	Nodes loadFile(int id);

	String getFileContent(String name, String extend);

	int makeFile(String name, String extend);

	int saveFile(String name, String extend, String content);

	int removeFile(String fileName, String fileType);

	int makeRoot(Nodes node);

}
