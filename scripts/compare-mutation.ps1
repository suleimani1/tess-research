$baseline = Get-Content `
    evidence/baseline/mutation/mutation.json `
    -Raw | ConvertFrom-Json

$improved = Get-Content `
    evidence/improved/mutation/mutation.json `
    -Raw | ConvertFrom-Json

function Get-MutationStatistics($report) {
    foreach ($file in $report.files.PSObject.Properties) {
        $mutants = @($file.Value.mutants)

        $killed = @(
            $mutants | Where-Object status -eq "Killed"
        ).Count

        $timeout = @(
            $mutants | Where-Object status -eq "Timeout"
        ).Count

        $survived = @(
            $mutants | Where-Object status -eq "Survived"
        ).Count

        $uncovered = @(
            $mutants | Where-Object status -eq "NoCoverage"
        ).Count

        $valid = $killed + $timeout + $survived + $uncovered

        $score = $null

        if ($valid -gt 0) {
            $score = [math]::Round(
                (($killed + $timeout) / $valid) * 100,
                2
            )
        }

        [PSCustomObject]@{
            File = Split-Path $file.Name -Leaf
            Total = $mutants.Count
            Killed = $killed
            Timeout = $timeout
            Survived = $survived
            NoCoverage = $uncovered
            Valid = $valid
            Score = $score
        }
    }
}

$before = @(Get-MutationStatistics $baseline)
$after = @(Get-MutationStatistics $improved)

$comparison = foreach ($original in $before) {
    if ($original.File -eq "smoke.ts") {
        continue
    }

    $updated = $after |
        Where-Object File -eq $original.File

    if (-not $updated) {
        throw "Missing improved result: $($original.File)"
    }

    $comparable = $original.File -ne "withdraw.ts"

    $difference = $null

    if (
        $comparable -and
        $null -ne $original.Score -and
        $null -ne $updated.Score
    ) {
        $difference = [math]::Round(
            $updated.Score - $original.Score,
            2
        )
    }

    [PSCustomObject]@{
        File = $original.File
        BaselineMutants = $original.Total
        ImprovedMutants = $updated.Total
        BaselineKilled = $original.Killed
        ImprovedKilled = $updated.Killed
        BaselineScore = $original.Score
        ImprovedScore = $updated.Score
        Difference = $difference
        Comparable = $comparable
    }
}

$comparison |
    ConvertTo-Json -Depth 5 |
    Set-Content -Encoding UTF8 `
        evidence/improved/mutation/comparison.json

$comparison | Format-Table -AutoSize

$beforeComparable = @(
    $before | Where-Object {
        $_.File -notin @("smoke.ts", "withdraw.ts")
    }
)

$afterComparable = @(
    $after | Where-Object {
        $_.File -notin @("smoke.ts", "withdraw.ts")
    }
)

$beforeDetected = (
    ($beforeComparable | Measure-Object Killed -Sum).Sum +
    ($beforeComparable | Measure-Object Timeout -Sum).Sum
)

$afterDetected = (
    ($afterComparable | Measure-Object Killed -Sum).Sum +
    ($afterComparable | Measure-Object Timeout -Sum).Sum
)

$beforeValid = (
    $beforeComparable | Measure-Object Valid -Sum
).Sum

$afterValid = (
    $afterComparable | Measure-Object Valid -Sum
).Sum

$aggregate = [PSCustomObject]@{
    BaselineDetected = $beforeDetected
    BaselineValidMutants = $beforeValid
    BaselineScore = [math]::Round(
        ($beforeDetected / $beforeValid) * 100, 2
    )
    ImprovedDetected = $afterDetected
    ImprovedValidMutants = $afterValid
    ImprovedScore = [math]::Round(
        ($afterDetected / $afterValid) * 100, 2
    )
}

$aggregate |
    ConvertTo-Json |
    Set-Content -Encoding UTF8 `
        evidence/improved/mutation/aggregate-comparison.json

$aggregate | Format-List
