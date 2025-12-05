package repository;

import java.util.List;

import domain.Nodes;

public interface NodesDAO {

	List<Nodes> loadRoot();

	List<Nodes> loadNodes(int parentId);

}
