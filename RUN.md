# MAISON 프로젝트 실행 방법

## 1. Node.js 설치 확인

터미널(PowerShell 또는 CMD)에서 다음을 입력하세요.

```bash
node -v
npm -v
```

버전이 출력되면 이미 설치된 것입니다.  
`인식할 수 없음` / `not found` 라면 아래에서 Node.js를 설치하세요.

- **다운로드**: https://nodejs.org (LTS 버전 권장)
- **또는 winget**: `winget install OpenJS.NodeJS.LTS`

설치 후 **터미널을 다시 열거나 Cursor를 재시작**해야 `node`/`npm`이 인식될 수 있습니다.

---

## 2. 의존성 설치 및 실행

### 방법 A: 스크립트 사용 (권장)

프로젝트 폴더에서 **`install-and-run.bat`** 파일을 더블클릭하거나,  
CMD에서 프로젝트 폴더로 이동한 뒤 실행하세요.

```cmd
cd "d:\이충현\AI\CURSOR\06_94PAGE"
install-and-run.bat
```

- 처음 실행 시 `npm install` 후 개발 서버가 자동으로 실행됩니다.
- 브라우저에서 **http://localhost:3000** 으로 접속하세요.

### 방법 B: 수동 실행

**1) 의존성 설치**

```bash
npm install
```

**2) 개발 서버 실행**

```bash
npm run dev
```

**3) 브라우저에서 접속**

- http://localhost:3000

---

## 3. 문제 해결

### ⚠️ "NPM이 인식되지 않습니다" / CommandNotFoundException

PowerShell에서 `npm run dev` 입력 시 위와 같은 오류가 나오면:

**원인:** Node.js가 설치되지 않았거나, 설치되어 있어도 **PATH에 없어서** 터미널이 `npm`을 찾지 못하는 경우입니다.

**해결 순서:**

1. **Node.js 설치 여부 확인**
   - **시작 메뉴** → "Node.js" 또는 "node" 검색해서 실행 파일이 있는지 확인
   - 또는 **설정** → **앱** → "Node.js" 검색

2. **설치되어 있지 않다면**
   - https://nodejs.org 접속 → **LTS** 버전 다운로드 후 설치
   - 설치 시 **"Add to PATH"** 옵션이 체크되어 있는지 확인

3. **설치 후 반드시**
   - **Cursor를 완전히 종료**한 뒤 다시 실행
   - 또는 Cursor 안에서 **새 터미널** 열기 (기존 터미널 탭 닫고 새로 열기)
   - 그 다음 다시 `node -v`, `npm -v` 입력해서 버전이 나오는지 확인

4. **임시로 실행만 하고 싶다면**
   - **CMD(명령 프롬프트)** 사용:  
     `Win + R` → `cmd` 입력 → Enter  
     그 다음:
     ```cmd
     cd /d "d:\이충현\AI\CURSOR\06_94PAGE"
     install-and-run.bat
     ```
   - 또는 탐색기에서 프로젝트 폴더 열고 **`install-and-run.bat`** 더블클릭  
   (bat 파일은 Windows가 Node 경로를 찾아서 실행하는 경우가 많습니다)

---

### ⚠️ "스크립트를 실행할 수 없으므로 npm.ps1 파일을 로드할 수 없습니다"

PowerShell에서 `npm -v` 또는 `npm run dev` 입력 시 위와 같은 **실행 정책** 오류가 나오면:

**원인:** Windows PowerShell이 보안상 스크립트(.ps1) 실행을 막고 있는 상태입니다. Node.js는 설치되어 있습니다.

**해결 (PowerShell에서 한 번만 실행):**

1. **PowerShell을 관리자 권한으로 열지 말고**, 일반 PowerShell 또는 Cursor 터미널에서 아래를 **한 줄** 입력 후 Enter:

   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

2. `실행 정책을 변경하시겠습니까?` 라고 나오면 **Y** 입력 후 Enter.

3. 같은 터미널에서 다시:

   ```powershell
   npm -v
   npm run dev
   ```

**관리자 권한이 없거나 명령이 거부되면:** CMD(명령 프롬프트)를 사용하세요. CMD는 이 제한이 없습니다.

- `Win + R` → `cmd` 입력 → Enter
- 다음 입력:
  ```cmd
  cd /d "d:\이충현\AI\CURSOR\06_94PAGE"
  npm install
  npm run dev
  ```

---

| 증상 | 조치 |
|------|------|
| `node`/`npm`을 찾을 수 없음 | Node.js 설치 후 **Cursor 재시작** 또는 **새 터미널** 열기 |
| **npm.ps1 로드할 수 없음** (스크립트 실행 불가) | `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` 실행 |
| 한글 경로 오류 | CMD에서 `chcp 65001` 실행 후 다시 시도 |
| 포트 3000 사용 중 | 다른 터미널에서 3000 사용 중인 앱 종료 후 재실행 |

빌드만 하고 실행하지 않으려면:

```bash
npm run build
npm run start
```
