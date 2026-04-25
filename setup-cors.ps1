$token = "sk4yqvgE7rMzgT5CvRCsBv3QeRP4NvDshQjV3DMVbcUJx3IqzkwN32iRaKhZjhmXXpwZ5u5BQMxsgzzgyI22zgq966YTUuORXyzoF85LWKt3bXbjLc0qi5wYONdEvAJcpOdITlv63ejueOZyLVlYz4np0J9Z3GZK6wONxDHyG22afnQBS2BK"
$projectId = "ht8911nz"
$baseUrl = "https://$projectId.api.sanity.io/v2024-01-01/projects/$projectId"

$headers = @{
    Authorization = "Bearer $token"
    "Content-Type" = "application/json"
}

# Add CORS origins
$origins = @(
    "http://localhost:3000",
    "http://localhost:3005",
    "http://localhost:3000"
)

foreach ($origin in $origins) {
    Write-Host "Adding CORS origin: $origin"
    $body = @{ origin = $origin } | ConvertTo-Json
    try {
        $result = Invoke-RestMethod -Uri "$baseUrl/cors" -Method POST -Headers $headers -Body $body
        Write-Host "Success: $($result | ConvertTo-Json -Compress)"
    } catch {
        Write-Host "Error: $($_.Exception.Message)"
    }
}

# List current CORS origins
Write-Host "`nCurrent CORS origins:"
try {
    $cors = Invoke-RestMethod -Uri "$baseUrl/cors" -Method GET -Headers $headers
    $cors | ForEach-Object { Write-Host "  - $($_.origin)" }
} catch {
    Write-Host "Error listing CORS: $($_.Exception.Message)"
}
