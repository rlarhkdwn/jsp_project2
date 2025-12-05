package service;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import domain.Nodes;
import repository.NodesDAO;
import repository.NodesDAOImpl;

public class NodesServiceImpl implements NodesService {
	private static final Logger log = LoggerFactory.getLogger(NodesServiceImpl.class);
	
	private NodesDAO ndao;
	
	public NodesServiceImpl() {
		ndao = new NodesDAOImpl();
	}

	@Override
	public List<Nodes> loadRoot() {
		return ndao.loadRoot();
	}

	@Override
	public List<Nodes> loadNodes(int parentId) {
		return ndao.loadNodes(parentId);
	}

}
