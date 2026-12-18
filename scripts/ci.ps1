$ErrorActionPreference = 'Stop'

npm ci
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

npm test
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

npm run build
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

$output = & node build/hello.js
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}
if ($output -ne 'Hello World') {
    Write-Error "Unexpected output: $output"
    exit 1
}

Write-Output $output
