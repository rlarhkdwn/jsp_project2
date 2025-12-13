package domain;

public class Nodes {
    private int id;
    private int parentId;
    private String name;

    public enum Type { FOLDER, FILE }
    private Type type;

    private String fileType;
    private String createdAt;

    public Nodes() {}

    // root 생성용
    public Nodes(String name) {
        this.name = name;
        this.type = Type.FOLDER;
    }
    
    // folder 생성용
    public Nodes(int parentId, String name) {
        this.parentId = parentId;
        this.name = name;
        this.type = Type.FOLDER;
    }
    
    // file 생성용
    public Nodes(int parentId, String name, String fileType) {
        this.parentId = parentId;
        this.name = name;
        this.type = Type.FILE;
        this.fileType = fileType;
    }
    
    public Nodes(int id, int parentId, String name, Type type, String fileType, String createdAt) {
        this.id = id;
        this.parentId = parentId;
        this.name = name;
        this.type = type;
        this.fileType = fileType;
        this.createdAt = createdAt;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getParentId() { return parentId; }
    public void setParentId(int parentId) { this.parentId = parentId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Type getType() { return type; }
    public void setType(Type type) { this.type = type; }

    public String getFileType() { return fileType; }
    public void setFileType(String fileType) { this.fileType = fileType; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }

    @Override
    public String toString() {
        return "Nodes [id=" + id + ", parentId=" + parentId + ", name=" + name + 
            ", type=" + type + ", fileType=" + fileType + ", createdAt=" + createdAt + "]";
    }
}