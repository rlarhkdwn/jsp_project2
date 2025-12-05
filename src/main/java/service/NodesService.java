package service;

import java.util.List;

import domain.Nodes;

public interface NodesService {

	List<Nodes> loadRoot();

	List<Nodes> loadNodes(int parentId);

}
