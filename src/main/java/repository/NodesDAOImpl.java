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
	public List<Nodes> loadAll(int rootId) {
		// TODO Auto-generated method stub
		return sql.selectList("nodesMapper.loadAll", rootId);
	}

	@Override
	public List<Nodes> loadRoot() {
		return sql.selectList("nodesMapper.loadRoot");
	}
	
	@Override
	public int insertFolder(Nodes node) {
		int isOk = sql.insert("nodesMapper.insertFolder", node);
		if (isOk > 0) sql.commit();
		return isOk;
	}
	
	@Override
	public int insertFile(Nodes node) {
		int isOk = sql.insert("nodesMapper.insertFile", node);
		if (isOk > 0) sql.commit();
		return isOk;
	}

	@Override
	public int removeNode(int id) {
		int isOk = sql.insert("nodesMapper.removeNode", id);
		if (isOk > 0) sql.commit();
		return isOk;
	}

	@Override
	public Nodes getParentNode(int id) {
		// TODO Auto-generated method stub
		return sql.selectOne("nodesMapper.getParentNode", id);
	}

	@Override
	public Nodes loadFile(int id) {
		// TODO Auto-generated method stub
		return sql.selectOne("nodesMapper.loadFile", id);
	}

	@Override
	public int makeRoot(Nodes node) {
		int isOk = sql.insert("nodesMapper.makeRoot", node);
		if (isOk > 0) sql.commit();
		return node.getId();
	}
}
