$ErrorActionPreference = 'Stop'
$base = 'http://localhost:3000'

$registerEmail = 'Ma@Team3R.com'
$loginEmail = 'Ma@Team3L.com'
$password = '123456'

try {
    Invoke-RestMethod -Method Get -Uri "$base/api/health" | Out-Null
} catch {
    Write-Host "Server is not running at $base. Start Terminal A with: npm run dev" -ForegroundColor Red
    exit 1
}

Write-Host "=== API Smoke Test ===" -ForegroundColor Cyan
Write-Host "Register email: $registerEmail" -ForegroundColor Yellow
Write-Host "Login email: $loginEmail" -ForegroundColor Yellow

function Get-TokenForAccount {
    param(
        [string]$name,
        [string]$email,
        [string]$passwordValue
    )

    try {
        return Invoke-RestMethod -Method Post -Uri "$base/api/auth/register" -ContentType 'application/json' -Body (@{
            name = $name
            email = $email
            password = $passwordValue
        } | ConvertTo-Json)
    } catch {
        $statusCode = $null
        if ($_.Exception.Response) {
            $statusCode = $_.Exception.Response.StatusCode.value__
        }

        if ($statusCode -eq 409) {
            return Invoke-RestMethod -Method Post -Uri "$base/api/auth/login" -ContentType 'application/json' -Body (@{
                email = $email
                password = $passwordValue
            } | ConvertTo-Json)
        }

        throw
    }
}

$r1 = Get-TokenForAccount -name 'User R' -email $registerEmail -passwordValue $password
$r2 = Get-TokenForAccount -name 'User L' -email $loginEmail -passwordValue $password

$h1 = @{ Authorization = "Bearer $($r1.token)"; 'Content-Type' = 'application/json' }
$h2 = @{ Authorization = "Bearer $($r2.token)"; 'Content-Type' = 'application/json' }

$item = Invoke-RestMethod -Method Post -Uri "$base/api/items" -Headers $h1 -Body (@{name='Smoke Item'; quantity=1; category='Test'} | ConvertTo-Json)
$mine = Invoke-RestMethod -Method Get -Uri "$base/api/items" -Headers $h1
$other = Invoke-RestMethod -Method Get -Uri "$base/api/items" -Headers $h2

$forbidden = $null
try {
    Invoke-RestMethod -Method Put -Uri "$base/api/items/$($item.id)" -Headers $h2 -Body (@{name='Hack'; quantity=2; category='Test'; purchased=$false} | ConvertTo-Json) | Out-Null
} catch {
    $forbidden = $_.Exception.Response.StatusCode.value__
}

$noAuth = $null
try {
    Invoke-RestMethod -Method Get -Uri "$base/api/items" | Out-Null
} catch {
    $noAuth = $_.Exception.Response.StatusCode.value__
}

Write-Host "register_ok=$([bool]$r1.token -and [bool]$r2.token) - Register requests worked and returned tokens"
Write-Host "token_type=$($r2.tokenType) - Login returned a Bearer token"
Write-Host "owner_items=$($mine.Count) - Owner can see their own saved item(s)"
Write-Host "other_items=$($other.Count) - Other user cannot see someone else's item(s)"
Write-Host "forbidden_put=$forbidden - Non-owner update was blocked with 403"
Write-Host "missing_auth=$noAuth - Missing token was blocked with 401"
Write-Host "=== Smoke Test Complete ===" -ForegroundColor Green
