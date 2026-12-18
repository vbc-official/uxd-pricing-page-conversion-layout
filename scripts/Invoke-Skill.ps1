<#
.SYNOPSIS
PowerShell runner for standalone skill repository uxd-pricing-page-conversion-layout.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/uxd-pricing-page-conversion-layout'
)

$ErrorActionPreference = 'Stop'
$SkillId = '292'
$SkillSlug = 'uxd-pricing-page-conversion-layout'
$RepoUrl = 'https://github.com/vbc-official/uxd-pricing-page-conversion-layout.git'

$RequiredInputs = @(
    @{ Field = 'Tier & Pricing Model'; Detail = 'Plan names, monthly/annual prices, free trial/freemium terms, and primary billing metric (per seat, usage, flat).' },
    @{ Field = 'Target Buyer Personas'; Detail = 'Who each tier is built for (e.g., solo creator, growing team, regulated enterprise).' },
    @{ Field = 'Key Differentiators'; Detail = 'Top 4-6 features or usage limits that actually drive upgrades between tiers.' },
    @{ Field = 'Trust & Objection FAQs'; Detail = 'Refund policy, cancellation terms, security certifications, and procurement/invoicing options.' }
)
$Checklist = @(
    'Pricing page wireframe/layout spec covering header, billing toggle, tier cards, comparison matrix, and FAQ.',
    'Tier card copy and differentiator hierarchy matrix.',
    'Mobile stacking and comparison-table adaptation spec.',
    'Transparency check confirming clear billing cadence, seat math, and cancellation terms.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'High-Clarity SaaS Pricing Pages, Anchoring, and Plan Comparison'
            Category = 'UI/UX & Design Systems'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
