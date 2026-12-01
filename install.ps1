# Makes http://localhost:8585 always work: starts the player server at login and adds a desktop icon.
# Undo: delete "Utalong server" from shell:startup and "Utalong" from the desktop.
$dir = $PSScriptRoot
$pythonw = (Get-Command pythonw.exe -ErrorAction Stop).Source
$shell = New-Object -ComObject WScript.Shell

$boot = $shell.CreateShortcut((Join-Path ([Environment]::GetFolderPath('Startup')) 'Utalong server.lnk'))
$boot.TargetPath = $pythonw
$boot.Arguments = "`"$dir\serve.py`""
$boot.WorkingDirectory = $dir
$boot.Save()

$desk = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Utalong.url'
Set-Content -Path $desk -Value "[InternetShortcut]`r`nURL=http://localhost:8585/" -Encoding ascii

Start-Process $pythonw -ArgumentList "`"$dir\serve.py`"" -WorkingDirectory $dir -WindowStyle Hidden
Write-Output "Utalong is running at http://localhost:8585"
