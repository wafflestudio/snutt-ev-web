# snutt-ev-web

스누티티 강의평 웹뷰

<br/><br/>

## Setup

### yarn berry

[docs](https://yarnpkg.com/getting-started/migration#editor-support)

```sh
yarn dlx @yarnpkg/sdks vscode
```

<br/>

### 환경 변수

루트 디렉토리의 `.env.local`에 아래와 같이 세팅한다.

```
# server endpoints (SNUTT v2 API)
SERVER_SIDE_API_URL=https://snutt-api-dev.wafflestudio.com
NEXT_PUBLIC_API_URL=https://snutt-api-dev.wafflestudio.com

# SNUTT v2 API 의 web client key. x-os-type: web 과 함께 x-client-key 헤더로 보낸다
NEXT_PUBLIC_CLIENT_KEY=

# enable/disable react-query devtools
NEXT_PUBLIC_REACT_QUERY_DEVTOOL=true

# app env (local / dev / prod / test)
NEXT_PUBLIC_APP_ENV=local

# bundle analyze (true / false)
ANALYZE=false
```

<br/>

### 인증

사용하려는 브라우저의 cookie 에 아래 값을 세팅해준다. 앱은 웹뷰를 열기 전에 같은 쿠키를 넣어 준다.

```
x-access-token   # v2 access token (JWT). Authorization: Bearer 로 보낸다. v1 토큰이 아니다
```

배포할 때 client key 는 GitHub Actions 시크릿 `EV_WEB_CLIENT_KEY` 에서 docker build-arg `CLIENT_KEY` 로 넣는다.

<br/><br/>

## Deployments

- [github actions](./.github/workflows/)
- wafflestudio k8s (작성 필요)

<br/><br/>

## Package Manager

`yarn berry` P'n'P 를 이용하고 있습니다. (zero-install)

<br/><br/>

## Testing

### e2e test

[playwright](https://playwright.dev/) 를 이용하고 있습니다.

root directory 의 [e2e](./e2e/) 폴더 아래에 페이지별로 e2e 테스트코드를 **`*.spec.ts`** 파일에 작성합니다.

```sh
yarn test:e2e
```

첫 실행일 경우 playwright 가 요구하는 브라우저 preset 을 설치해야 합니다.

```sh
npx playwright@{package.json에 명시된 버전} install
```

<br/>

### unit test

[jest](https://jestjs.io/) 를 이용하고 있습니다.

```sh
yarn test:unit
```
