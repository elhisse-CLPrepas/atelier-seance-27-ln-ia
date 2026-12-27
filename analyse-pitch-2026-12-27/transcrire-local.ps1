param(
    [Parameter(Mandatory=$true)][string]$AudioPath,
    [Parameter(Mandatory=$true)][string]$OutputPath,
    [Parameter(Mandatory=$true)][double]$DurationSeconds
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$recognizerPitch = [System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers() | Where-Object { $_.Culture.Name -eq 'fr-FR' } | Select-Object -First 1
if ($null -eq $recognizerPitch) { throw 'Moteur de reconnaissance fr-FR absent.' }
$enginePitch = [System.Speech.Recognition.SpeechRecognitionEngine]::new([string]$recognizerPitch.Id)
$grammarPitch = New-Object System.Speech.Recognition.DictationGrammar
$enginePitch.LoadGrammar($grammarPitch)
$enginePitch.EndSilenceTimeout = [TimeSpan]::FromMilliseconds(500)
$enginePitch.EndSilenceTimeoutAmbiguous = [TimeSpan]::FromMilliseconds(800)
$enginePitch.InitialSilenceTimeout = [TimeSpan]::FromSeconds(20)
$enginePitch.SetInputToWaveFile((Resolve-Path -LiteralPath $AudioPath).Path)
$streamPitch = [System.IO.File]::Open($OutputPath, [System.IO.FileMode]::CreateNew, [System.IO.FileAccess]::Write)
$writerPitch = New-Object System.IO.StreamWriter($streamPitch, (New-Object System.Text.UTF8Encoding($false)))
$writerPitch.AutoFlush = $true
$emptyPitch = 0
$countPitch = 0
try {
    for ($iterationPitch = 0; $iterationPitch -lt 1000; $iterationPitch++) {
        $beforePitch = $enginePitch.RecognizerAudioPosition.TotalSeconds
        $resultPitch = $enginePitch.Recognize([TimeSpan]::FromSeconds(20))
        $afterPitch = $enginePitch.RecognizerAudioPosition.TotalSeconds
        if ($null -ne $resultPitch) {
            $wordsPitch = foreach ($wordPitch in $resultPitch.Words) {
                $audioWordPitch = $resultPitch.GetAudioForWordRange($wordPitch, $wordPitch)
                [ordered]@{
                    text = $wordPitch.Text
                    confidence = [Math]::Round($wordPitch.Confidence, 4)
                    start_seconds = [Math]::Round($audioWordPitch.AudioPosition.TotalSeconds, 3)
                    duration_seconds = [Math]::Round($audioWordPitch.Duration.TotalSeconds, 3)
                    word_position_raw_seconds = [Math]::Round($wordPitch.AudioPosition.TotalSeconds, 3)
                }
            }
            $recordPitch = [ordered]@{
                text = $resultPitch.Text
                confidence = [Math]::Round($resultPitch.Confidence, 4)
                start_seconds = [Math]::Round($resultPitch.Audio.AudioPosition.TotalSeconds, 3)
                duration_seconds = [Math]::Round($resultPitch.Audio.Duration.TotalSeconds, 3)
                recognizer_position_seconds = [Math]::Round($afterPitch, 3)
                words = @($wordsPitch)
                method = 'Windows System.Speech fr-FR, dictation libre, sans texte de reference fourni au moteur'
            }
            $writerPitch.WriteLine(($recordPitch | ConvertTo-Json -Depth 6 -Compress))
            $countPitch++
            $emptyPitch = 0
        } elseif ($afterPitch -le $beforePitch + 0.001) {
            $emptyPitch++
        }
        if ($afterPitch -ge $DurationSeconds - 0.2 -or $emptyPitch -ge 2) { break }
    }
    Write-Output ('Segments: ' + $countPitch + '; position: ' + [Math]::Round($enginePitch.RecognizerAudioPosition.TotalSeconds, 3))
} finally {
    $writerPitch.Dispose()
    $enginePitch.Dispose()
}
