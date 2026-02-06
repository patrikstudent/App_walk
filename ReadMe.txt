




Installera environment för windows:


öppna projektet i till exempel VSC

Python version 3.8 ska användas när venv installeras
det är möjligt att vissa senare versioner fungerar men 3.12
kommer till exempel inte att fungera


gå till foldern backend och skriv följande i terminalen:

python3.8 -m venv venv
(python 3.8 måste då vara installerad på datorn, en venv folder skapas)


venv\Scripts\activate
(detta aktiverar venv, ordet venv ska läggas till i sökvägen)


pip install -r requirements.txt
(detta installerar den environment som jag har använt)



Starta appen:


aktivera backend skriv:
python app.py

aktivera frontend:
gå till filen index.html, högerklicka och välj "open with liveserver"
har du inte liveserver så går att installera via "extensions" i VSC




Använd appen:

Välj fil och sedan valfri bild (bilder finns med i projektet)
ifall en fotboll väljs så visas en 3D-kub
ifall en traktor väljs så visas en annan 3D-kub
ifall någon annan bild väljs eller om procenten blir för låg så händer inget



Filer:

app.py
sköter routen mellan backend och frontend

model.py
styr själva modelen som analyserar bilder

main.js
sköter 3D och triggar att data skickas till backend


hmtl/css
objekt/design













