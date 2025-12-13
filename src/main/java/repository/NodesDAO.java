package repository;

import java.util.List;

import domain.Nodes;

public interface NodesDAO {
	
	List<Nodes> loadAll(int rootId);

	List<Nodes> loadRoot();

	int insertFolder(Nodes node);

	int removeNode(int id);

	Nodes getParentNode(int id);

	int insertFile(Nodes node);

	Nodes loadFile(int id);

	int makeRoot(Nodes node);

}
