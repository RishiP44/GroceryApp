$ErrorActionPreference = 'Stop'
$base = 'http://localhost:3000'

# Unique test accounts for each run
$timestamp = Get-Date -Format 'yyyyMMddHHmmss'
$userAEmail = "team3_a_$timestamp@test.com"
$userBEmail = "team3_b_$timestamp@test.com"
$password = '123456'

$createdItemIdsUserA = @()
$createdItemIdsUserB = @()

function Write-Pass {
    param([string]$message)
    Write-Host "[PASS] $message" -ForegroundColor Green
}

function Write-Fail {
    param([string]$message)
    Write-Host "[FAIL] $message" -ForegroundColor Red
}

function Assert-True {
    param(
        [bool]$Condition,
        [string]$SuccessMessage,
        [string]$FailureMessage
    )

    if ($Condition) {
        Write-Pass $SuccessMessage
    } else {
        Write-Fail $FailureMessage
        throw $FailureMessage
    }
}

function Get-StatusCode {
    param($ErrorRecord)

    if ($null -ne $ErrorRecord.Exception.Response) {
        try {
            return [int]$ErrorRecord.Exception.Response.StatusCode.value__
        } catch {
            return $null
        }
    }

    return $null
}

function Test-ApiAvailable {
    try {
        $health = Invoke-RestMethod -Method Get -Uri "$base/api/health"
        Assert-True ($null -ne $health) "API health endpoint is reachable." "API health endpoint did not return a response."
    } catch {
        Write-Fail "Server is not running at $base. Start the backend first."
        throw
    }
}

function Register-Account {
    param(
        [string]$Name,
        [string]$Email,
        [string]$PasswordValue
    )

    return Invoke-RestMethod -Method Post -Uri "$base/api/auth/register" -ContentType 'application/json' -Body (@{
        name = $Name
        email = $Email
        password = $PasswordValue
    } | ConvertTo-Json)
}

function Login-Account {
    param(
        [string]$Email,
        [string]$PasswordValue
    )

    return Invoke-RestMethod -Method Post -Uri "$base/api/auth/login" -ContentType 'application/json' -Body (@{
        email = $Email
        password = $PasswordValue
    } | ConvertTo-Json)
}

function Get-Headers {
    param([string]$Token)

    return @{
        Authorization = "Bearer $Token"
        'Content-Type' = 'application/json'
    }
}

function Add-Item {
    param(
        [hashtable]$Headers,
        [string]$Name,
        [int]$Quantity,
        [string]$Category
    )

    return Invoke-RestMethod -Method Post -Uri "$base/api/items" -Headers $Headers -Body (@{
        name = $Name
        quantity = $Quantity
        category = $Category
    } | ConvertTo-Json)
}

function Get-Items {
    param([hashtable]$Headers)

    return Invoke-RestMethod -Method Get -Uri "$base/api/items" -Headers $Headers
}

function Update-Item {
    param(
        [hashtable]$Headers,
        [string]$ItemId,
        [string]$Name,
        [int]$Quantity,
        [string]$Category,
        [bool]$Purchased
    )

    return Invoke-RestMethod -Method Put -Uri "$base/api/items/$ItemId" -Headers $Headers -Body (@{
        name = $Name
        quantity = $Quantity
        category = $Category
        purchased = $Purchased
    } | ConvertTo-Json)
}

function Toggle-Item {
    param(
        [hashtable]$Headers,
        [string]$ItemId
    )

    return Invoke-RestMethod -Method Patch -Uri "$base/api/items/$ItemId/toggle" -Headers $Headers
}

function Remove-Item {
    param(
        [hashtable]$Headers,
        [string]$ItemId
    )

    Invoke-RestMethod -Method Delete -Uri "$base/api/items/$ItemId" -Headers $Headers | Out-Null
}

Write-Host "=== Full Functional API Test ===" -ForegroundColor Cyan
Write-Host "Base URL: $base" -ForegroundColor Yellow
Write-Host "User A: $userAEmail" -ForegroundColor Yellow
Write-Host "User B: $userBEmail" -ForegroundColor Yellow

try {
    # 1. Health check
    Test-ApiAvailable

    # 2. Register two new users
    $registerA = Register-Account -Name 'User A' -Email $userAEmail -PasswordValue $password
    $registerB = Register-Account -Name 'User B' -Email $userBEmail -PasswordValue $password

    Assert-True ([bool]$registerA.token) "User A registered and received a token." "User A registration failed or token missing."
    Assert-True ([bool]$registerB.token) "User B registered and received a token." "User B registration failed or token missing."
    Assert-True ($registerA.tokenType -eq 'Bearer') "User A token type is Bearer." "User A token type is not Bearer."
    Assert-True ($registerB.tokenType -eq 'Bearer') "User B token type is Bearer." "User B token type is not Bearer."

    # 3. Duplicate registration should fail with 409
    $duplicateStatus = $null
    try {
        Register-Account -Name 'User A Duplicate' -Email $userAEmail -PasswordValue $password | Out-Null
    } catch {
        $duplicateStatus = Get-StatusCode $_
    }
    Assert-True ($duplicateStatus -eq 409) "Duplicate registration correctly returned 409." "Duplicate registration did not return 409."

    # 4. Login with existing user
    $loginA = Login-Account -Email $userAEmail -PasswordValue $password
    Assert-True ([bool]$loginA.token) "User A login succeeded and returned a token." "User A login failed."

    $headersA = Get-Headers -Token $registerA.token
    $headersB = Get-Headers -Token $registerB.token

    # 5. Create item as User A
    $itemA = Add-Item -Headers $headersA -Name 'Milk' -Quantity 1 -Category 'Dairy'
    $createdItemIdsUserA += $itemA.id
    Assert-True ([bool]$itemA.id) "User A created an item successfully." "User A item creation failed."

    # 6. Owner can read own items
    $itemsA = Get-Items -Headers $headersA
    $userAOwnsCreatedItem = $false
    foreach ($i in $itemsA) {
        if ($i.id -eq $itemA.id) {
            $userAOwnsCreatedItem = $true
            break
        }
    }
    Assert-True $userAOwnsCreatedItem "User A can see their created item." "User A cannot see their created item."

    # 7. Other user should not see User A's item
    $itemsB = Get-Items -Headers $headersB
    $userBSeesUserAItem = $false
    foreach ($i in $itemsB) {
        if ($i.id -eq $itemA.id) {
            $userBSeesUserAItem = $true
            break
        }
    }
    Assert-True (-not $userBSeesUserAItem) "User B cannot see User A's private item." "User B can see User A's item, which violates ownership."

    # 8. Owner update success
    $updatedItemA = Update-Item -Headers $headersA -ItemId $itemA.id -Name 'Milk Updated' -Quantity 2 -Category 'Dairy' -Purchased $false
    Assert-True ($updatedItemA.name -eq 'Milk Updated' -and $updatedItemA.quantity -eq 2) "Owner update succeeded." "Owner update did not persist expected values."

    # 9. Non-owner update forbidden
    $forbiddenUpdateStatus = $null
    try {
        Update-Item -Headers $headersB -ItemId $itemA.id -Name 'Hack' -Quantity 99 -Category 'Test' -Purchased $false | Out-Null
    } catch {
        $forbiddenUpdateStatus = Get-StatusCode $_
    }
    Assert-True ($forbiddenUpdateStatus -eq 403) "Non-owner update correctly returned 403." "Non-owner update was not blocked with 403."

    # 10. Toggle purchased
    $toggledItem = Toggle-Item -Headers $headersA -ItemId $itemA.id
    Assert-True ($toggledItem.purchased -eq $true) "Toggle endpoint changed purchased to true." "Toggle endpoint did not set purchased to true."

    $toggledItemBack = Toggle-Item -Headers $headersA -ItemId $itemA.id
    Assert-True ($toggledItemBack.purchased -eq $false) "Toggle endpoint changed purchased back to false." "Toggle endpoint did not set purchased back to false."

    # 11. Missing auth should return 401
    $missingAuthStatus = $null
    try {
        Invoke-RestMethod -Method Get -Uri "$base/api/items" | Out-Null
    } catch {
        $missingAuthStatus = Get-StatusCode $_
    }
    Assert-True ($missingAuthStatus -eq 401) "Missing token correctly returned 401." "Missing token did not return 401."

    # 12. Invalid token should return 401
    $invalidAuthStatus = $null
    try {
        Invoke-RestMethod -Method Get -Uri "$base/api/items" -Headers @{
            Authorization = 'Bearer definitely_invalid_token'
        } | Out-Null
    } catch {
        $invalidAuthStatus = Get-StatusCode $_
    }
    Assert-True ($invalidAuthStatus -eq 401) "Invalid token correctly returned 401." "Invalid token did not return 401."

    # 13. Validation test: missing item name should fail
    $validationStatus = $null
    try {
        Invoke-RestMethod -Method Post -Uri "$base/api/items" -Headers $headersA -Body (@{
            quantity = 1
            category = 'Test'
        } | ConvertTo-Json) | Out-Null
    } catch {
        $validationStatus = Get-StatusCode $_
    }
    Assert-True (($validationStatus -eq 400) -or ($validationStatus -eq 422)) "Invalid item payload was rejected." "Invalid item payload was not rejected."

    # 14. Non-owner delete forbidden
    $forbiddenDeleteStatus = $null
    try {
        Remove-Item -Headers $headersB -ItemId $itemA.id
    } catch {
        $forbiddenDeleteStatus = Get-StatusCode $_
    }
    Assert-True ($forbiddenDeleteStatus -eq 403) "Non-owner delete correctly returned 403." "Non-owner delete was not blocked with 403."

    # 15. Owner delete success
    Remove-Item -Headers $headersA -ItemId $itemA.id
    $createdItemIdsUserA = $createdItemIdsUserA | Where-Object { $_ -ne $itemA.id }

    $itemsAAfterDelete = Get-Items -Headers $headersA
    $deletedStillExists = $false
    foreach ($i in $itemsAAfterDelete) {
        if ($i.id -eq $itemA.id) {
            $deletedStillExists = $true
            break
        }
    }
    Assert-True (-not $deletedStillExists) "Owner delete succeeded and item no longer exists." "Deleted item still appears after owner delete."

    Write-Host "=== Full Functional API Test Complete ===" -ForegroundColor Cyan
    Write-Host "All critical tests passed." -ForegroundColor Green
}
catch {
    Write-Host "=== Test Run Failed ===" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    throw
}
finally {
    # Cleanup best effort
    try {
        if ($headersA) {
            foreach ($id in $createdItemIdsUserA) {
                try { Remove-Item -Headers $headersA -ItemId $id } catch {}
            }
        }

        if ($headersB) {
            foreach ($id in $createdItemIdsUserB) {
                try { Remove-Item -Headers $headersB -ItemId $id } catch {}
            }
        }
    } catch {}
}