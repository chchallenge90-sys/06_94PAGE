# GitHub에 프로젝트 푸시하기

저장소: **https://github.com/chchallenge90-sys/06_94PAGE.git**

---

## 방법 1: 배치 파일 실행 (권장)

1. **CMD(명령 프롬프트)** 또는 **PowerShell**을 연다.
2. 프로젝트 폴더로 이동:
   ```cmd
   cd /d "D:\이충현\AI\CURSOR\06_94PAGE"
   ```
3. **push-to-github.bat** 실행:
   - 탐색기에서 `push-to-github.bat` 더블클릭  
   - 또는 터미널에서: `push-to-github.bat`
4. 안내에 따라 **Y** 입력 후 Enter. (최초 푸시 시 GitHub 로그인/토큰 입력이 필요할 수 있음)

---

## 방법 2: 수동으로 Git 명령 실행

프로젝트 폴더에서 아래를 **순서대로** 실행한다.

```cmd
cd /d "D:\이충현\AI\CURSOR\06_94PAGE"

git init
git remote add origin https://github.com/chchallenge90-sys/06_94PAGE.git
git add .
git commit -m "Initial commit: MAISON fashion landing"
git branch -M main
git push -u origin main
```

- 이미 `git init` 되어 있으면 `git init` 생략.
- 이미 `origin`이 있으면:  
  `git remote remove origin`  
  후 다시 `git remote add origin ...` 실행.
- 푸시 시 GitHub **로그인** 또는 **Personal Access Token** 입력이 필요할 수 있다.

---

## 문제 해결

### "[ERROR] Git not found" 가 나올 때

**1) Git 설치하기 (아직 안 했다면)**

1. 브라우저에서 **https://git-scm.com** 접속
2. **Download for Windows** 클릭 후 설치 파일 실행
3. 설치 시 **"Git from the command line and also from 3rd-party software"** (또는 "Add Git to PATH") 옵션을 **선택**한 뒤 설치
4. 설치가 끝나면 **CMD를 완전히 닫았다가 새 CMD**를 연 다음 다시 `push-to-github.bat` 실행

**2) 이미 설치했는데도 안 잡힐 때**

- **시작 메뉴**에서 **"Git Bash"** 검색 후 실행
- Git Bash 창에서 아래 입력 (경로는 슬래시 `/` 사용):

  ```bash
  cd "D:/이충현/AI/CURSOR/06_94PAGE"
  git init
  git remote add origin https://github.com/chchallenge90-sys/06_94PAGE.git
  git add .
  git commit -m "Initial commit MAISON"
  git branch -M main
  git push -u origin main
  ```

- 또는 **Git CMD** (시작 메뉴에서 "Git CMD" 검색)를 열고:

  ```cmd
  cd /d "D:\이충현\AI\CURSOR\06_94PAGE"
  push-to-github.bat
  ```

---

| 증상 | 조치 |
|------|------|
| `git`을 찾을 수 없음 | 위 "Git not found" 절차대로 설치 후 **새 CMD** 또는 **Git Bash** 사용 |
| `Permission denied` / 인증 실패 | GitHub 로그인, 또는 Personal Access Token 사용 |
| `remote origin already exists` | `git remote remove origin` 후 `git remote add origin ...` 다시 실행 |

완료 후 **https://github.com/chchallenge90-sys/06_94PAGE** 에서 코드가 보이면 성공이다.
