package repository;

import java.util.List;

import org.apache.ibatis.session.SqlSession;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import domain.Nodes;
import orm.DatabaseBuilder;

public class NodesDAOImpl implements NodesDAO {
	private static final Logger log = LoggerFactory.getLogger(NodesDAOImpl.class);
	private SqlSession sql;
	
	public NodesDAOImpl() {
		new DatabaseBuilder();
		sql = DatabaseBuilder.getFactory().openSession();
	}

	@Override
	public List<Nodes> loadRoot() {
		return sql.selectList("nodesMapper.loadRoot");
	}

	@Override
	public List<Nodes> loadNodes(int parentId) {
		return sql.selectList("nodesMapper.loadNodes", parentId);
	}
}
