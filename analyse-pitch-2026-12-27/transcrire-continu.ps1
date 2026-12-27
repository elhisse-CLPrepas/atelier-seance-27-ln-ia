param(
    [Parameter(Mandatory=$true)][string]$AudioPath,
    [Parameter(Mandatory=$true)][string]$OutputPath
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
Add-Type -AssemblyName System.Web.Extensions
$codePitch = @'
using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Speech.Recognition;
using System.Text;
using System.Threading;
using System.Web.Script.Serialization;

public static class PitchContinuousTranscription {
    public static void Run(string input, string output, string recognizerId) {
        using (var engine = new SpeechRecognitionEngine(recognizerId))
        using (var finished = new ManualResetEvent(false))
        using (var stream = new FileStream(output, FileMode.CreateNew, FileAccess.Write, FileShare.Read))
        using (var writer = new StreamWriter(stream, new UTF8Encoding(false))) {
            var serializer = new JavaScriptSerializer();
            writer.AutoFlush = true;
            engine.LoadGrammar(new DictationGrammar());
            engine.EndSilenceTimeout = TimeSpan.FromMilliseconds(500);
            engine.EndSilenceTimeoutAmbiguous = TimeSpan.FromMilliseconds(800);
            engine.InitialSilenceTimeout = TimeSpan.Zero;
            engine.BabbleTimeout = TimeSpan.Zero;
            Action<string, RecognitionResult> record = (kind, result) => {
                if (result == null || result.Audio == null) return;
                var words = new List<object>();
                foreach (var word in result.Words) {
                    var audio = result.GetAudioForWordRange(word, word);
                    words.Add(new {
                        text = word.Text,
                        confidence = Math.Round(word.Confidence, 4),
                        start_seconds = Math.Round(audio.AudioPosition.TotalSeconds, 3),
                        duration_seconds = Math.Round(audio.Duration.TotalSeconds, 3)
                    });
                }
                writer.WriteLine(serializer.Serialize(new {
                    kind = kind,
                    text = result.Text,
                    confidence = Math.Round(result.Confidence, 4),
                    start_seconds = Math.Round(result.Audio.AudioPosition.TotalSeconds, 3),
                    duration_seconds = Math.Round(result.Audio.Duration.TotalSeconds, 3),
                    recognizer_position_seconds = Math.Round(engine.RecognizerAudioPosition.TotalSeconds, 3),
                    words = words
                }));
            };
            engine.SpeechRecognized += (sender, e) => record("recognized", e.Result);
            engine.SpeechRecognitionRejected += (sender, e) => record("rejected", e.Result);
            engine.SpeechDetected += (sender, e) => {
                writer.WriteLine(serializer.Serialize(new {kind="detected", start_seconds=Math.Round(e.AudioPosition.TotalSeconds,3)}));
            };
            engine.RecognizeCompleted += (sender, e) => {
                writer.WriteLine(serializer.Serialize(new {
                    kind = "completed", input_stream_ended = e.InputStreamEnded,
                    cancelled = e.Cancelled,
                    error = e.Error == null ? null : e.Error.GetType().FullName
                }));
                finished.Set();
            };
            engine.SetInputToWaveFile(input);
            engine.RecognizeAsync(RecognizeMode.Multiple);
            if (!finished.WaitOne(TimeSpan.FromMinutes(15))) {
                engine.RecognizeAsyncCancel();
                finished.WaitOne(TimeSpan.FromSeconds(10));
                throw new TimeoutException("Transcription locale interrompue apres quinze minutes.");
            }
        }
    }
}
'@
Add-Type -TypeDefinition $codePitch -ReferencedAssemblies @([System.Speech.Recognition.SpeechRecognitionEngine].Assembly.Location, [System.Web.Script.Serialization.JavaScriptSerializer].Assembly.Location)
$infoPitch = [System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers() | Where-Object { $_.Culture.Name -eq 'fr-FR' } | Select-Object -First 1
if ($null -eq $infoPitch) { throw 'Moteur fr-FR absent.' }
[PitchContinuousTranscription]::Run((Resolve-Path -LiteralPath $AudioPath).Path, [System.IO.Path]::GetFullPath($OutputPath), $infoPitch.Id)
Write-Output 'Transcription continue terminee.'
