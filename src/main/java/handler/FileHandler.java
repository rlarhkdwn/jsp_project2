package handler;

import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class FileHandler {

    private final String UPLOAD_DIR = "C:\\Users\\User\\Desktop\\project\\_fileUpload\\";

    public FileHandler() {}


    public int uploadFile(String fileName, String fileType, String content) {
        try {
            // 디렉토리 없으면 생성
            File dir = new File(UPLOAD_DIR);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            // 파일 경로
            File file = new File(dir, fileName + "." + fileType);

            // 파일 내용 쓰기
            try (FileWriter writer = new FileWriter(file)) {
                writer.write(content);
            }
            return 1;
        } catch (IOException e) {
            e.printStackTrace();
            return 0;
        }
    }


    public String getFile(String fileName, String fileType) {
        try {
            File file = new File(UPLOAD_DIR + fileName + "." + fileType);

            if (!file.exists()) {
                return null;
            }

            // 파일 내용 읽기
            return Files.readString(Path.of(file.getAbsolutePath()));

        } catch (IOException e) {
            e.printStackTrace();
            return null;
        }
    }


	public int removeFile(String fileName, String fileType) {
        File file = new File(UPLOAD_DIR + fileName + "." + fileType);
        return file.delete() ? 1 : 0;
	}
}