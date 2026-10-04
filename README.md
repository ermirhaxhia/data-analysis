# Data Analyst Course — Libri Personal i Referencave

Ky repo eshte nje **liber personal referencash** per **disa kurse Udemy** ne te njejten
kohe -- fillimisht "Complete Data Analyst Bootcamp", tani edhe "Machine Learning A-Z" --
i organizuar ne menyre qe te mund te kerkohet shpejt (git + web statik), **pa pasur nevoje
per AI ose internet** — i dobishem sidomos ne kompani ku perdorimi i AI eshte i kufizuar.

Permban dy pjese kryesore:

- **[book/](book/)** — "libri", i ndare ne **nje nen-folder per cdo kurs** (p.sh.
  `book/Data_Analyst/`, `book/ML/`), secili me disa file `.ipynb` (nje per kapitull), me
  perkufizime, shpjegime dhe shembuj kodi/SQL/formula. Ky eshte **burimi i vertete
  (source of truth)** i permbajtjes.
- **[site/](site/)** — nje web statik (HTML/CSS/JS, pa build step, pa internet) me kerkim
  (search) **te unifikuar** mbi te gjithe kurset njekohesisht, plus nje sidebar me
  "dropdown" per kurs (shih me poshte), i gjeneruar automatikisht.

## Struktura e repos

```
book/
  Data_Analyst/                       <- Kursi "Complete Data Analyst Bootcamp"
    01_Hyrje.ipynb                       <- parathenie (jo e numeruar si "Kapitulli")
    Kapitulli_1_Python_Bazik.ipynb       <- Kapitulli 1: sintakse, variabla, tipe te dhenash, etj. (MBYLLUR)
    Kapitulli_2_....ipynb                <- kapitujt e rradhes, nje file per secilin
    data/                                 <- dataset te vegjel te referuar nga ndonje kapitull
  ML/                                  <- Kursi "Machine Learning A-Z" (numerim i vecante, ML_N)
    ML_1_Regresioni_Linear_i_Thjeshte.ipynb
  _Shabllon_Kapitulli.ipynb           <- kopjoje per kapituj te rinj (nuk indeksohet, fillon me "_";
                                          qendron jashte nen-folder-ave te kurseve, sepse eshte i perbashket)
scripts/
  nb_builder.py                <- helper per te ndertuar .ipynb ne menyre programore (opsionale)
  build_search_index.py        <- lexon book/<Kursi>/*.ipynb -> gjeneron site/data.js
site/
  index.html, style.css, app.js
  vendor/katex/                <- KaTeX i bundle-uar lokalisht (rendering formulash, pa internet)
  data.js                      <- GJENERUAR -- mos e edito me dore, rigjenerohet nga scripts/
```

**Per te shtuar nje kurs te ri:** krijo thjesht nje nen-folder te ri direkt nen `book/`
(p.sh. `book/Excel_Avanced/`) dhe vendos `.ipynb` e kapitujve brenda -- `build_search_index.py`
e zbulon automatikisht (asnje ndryshim kodi s'duhet) dhe do te shfaqet si grup i vecante
"dropdown" ne sidebar te site-it.

Skedarët/dosjet burimore origjinale (transkriptet, `.ipynb` e mentorit) përpunohen jashtë
`book/` dhe fshihen pasi përmbajtja e tyre kalon në kapitullin përkatës — `book/*.ipynb`
mbetet e vetmja kopje e përhershme.

### Numerimi i Kapitujve

Permbajtja kryesore e kursit numerohet si **"Kapitulli N: Titulli"** (ky eshte titulli
`# ` brenda notebook-ut, jo domosdoshmerisht parashtesa e emrit te file-it). Cdo kapitull
= **nje file i vetem `.ipynb`** ne `book/`. Radha e planifikuar:

1. **Python Bazik** — sintakse, semantike, variabla, tipe te dhenash, struktura te dhenash
   (list/tuple/set/dict), funksione, lambda/map/filter, module, file handling, exceptions _(MBYLLUR — 193 zera)_
2. **Python per Data Analyst** — numpy, pandas (Series/DataFrame, leximi i te dhenave nga
   burime te ndryshme), matplotlib, seaborn _(MBYLLUR — 235 zera)_
3. **Hyrje ne Statistike** — deskriptive vs inferenciale, population/sample, teknika
   kampionimi, llojet e te dhenave, shkallet e matjes _(MBYLLUR — 242 zera)_
4. **Statistika Deskriptive** — mean/median/mode, variance/std (+ Bessel's Correction), random
   variables, percentile/quartile, five number summary/box plot/outliers, histogram/skewness,
   covariance/correlation (Pearson/Spearman) _(MBYLLUR — 251 zera)_
5. **Tipet e Shperndarjeve Probabilitare dhe Funksionet e Shperndarjeve** — PMF/PDF/CDF,
   Bernoulli, Binomial, Poisson, Normal/Gaussian (+ Empirical Rule), Z-score/Standard Normal,
   Uniform, Log-Normal, Power Law, Pareto, Central Limit Theorem, Estimates _(MBYLLUR — 13 zera)_
6. **Statistika Inferenciale dhe Testi i Hipotezave** — hypothesis testing (null/alternate),
   p-value, significance value, Z-test, Student's T-distribution/T-test, Type I/II errors,
   Bayes' Theorem, Confidence Interval/Margin of Error, Chi-Square Test, ANOVA (+ F-test)
   _(MBYLLUR — 15 zera)_
7. **Feature Engineering ne Python** — Missing Values (MCAR/MAR/MNAR + imputation), Imbalanced
   Dataset (upsampling/downsampling), SMOTE, Five Number Summary & Box Plot me kod, Data Encoding
   (One-Hot, Label, Ordinal, Target Guided Ordinal) _(MBYLLUR — 7 zera)_
8. **EDA me Python** — Red Wine Quality (df.info/describe/corr, heatmap, pairplot, catplot),
   Flight Price Prediction (feature engineering: date/time splitting, ordinal + one-hot encoding),
   Google Play Store (data cleaning i thelluar + EDA/insights me groupby) _(MBYLLUR — 4 zera)_
9. **Hyrje ne SQL** — CREATE DATABASE/TABLE, INSERT INTO, SELECT (+ CONCAT, alias), DISTINCT,
   Temporary Tables (# / ##), WHERE, ORDER BY, AND/OR, NOT/BETWEEN/IN, NULL handling, UPDATE,
   DELETE/TRUNCATE/DROP, comments, SELECT TOP N, funksionet agregate (MAX/MIN/SUM/AVG/COUNT) + GROUP BY,
   HAVING, WHERE vs HAVING, INNER/LEFT/RIGHT/FULL/SELF/ANTI JOIN, UNION/UNION ALL, LIKE + wildcards,
   CASE (+ nested), SQL Data Types, kopjimi i te dhenave, subqueries, constraints (NOT NULL/UNIQUE/
   CHECK/DEFAULT/PRIMARY KEY/FOREIGN KEY), Order of Execution _(MBYLLUR — 40 zera)_
10. **Funksionet SQL** — Window Functions (ROW_NUMBER/RANK/DENSE_RANK + PARTITION BY, LEAD/LAG,
    FIRST_VALUE/LAST_VALUE + ROWS BETWEEN), ISNULL/COALESCE _(MBYLLUR — 7 zera)_
11. **SQL i Avancuar** — CTE (+ Multiple, + Recursive), Stored Procedures, Views, Indexes
    (Clustered/Non-Clustered) _(MBYLLUR — 8 zera)_
12. **Pyetje SQL (Ushtrime dhe Interviste)** — pyetje baze (SELECT/WHERE/AND-OR-NOT/BETWEEN/IN),
    pyetje JOIN (perfshire self-join, subquery+DENSE_RANK per tie-breaking), Nth Highest Salary
    (4 menyra), Manager-Reportee self-join, fshirja e duplikateve (rreshta te plote dhe sipas
    nje kolone specifike) _(ne pune — 8 zera deri tani)_
13. **Power BI** — **Power Query Editor**: data types + auto-detect, data profiling (column
    distribution/quality/profile), distinct vs unique count (+ primary key candidate rule),
    Append Queries (UNION ALL analogy), te 6 llojet e Merge Queries (Inner/Left/Right/Full
    Outer + Left/Right Anti + krahasim me SQL JOIN-et), Group By (basic/advanced), Transpose/
    Pivot/Unpivot, Add Column vs Transform (Extract Text Before/After/Between Delimiters).
    **DAX**: Calculated Table/Column/Measure, funksione per date (MONTH/WEEKDAY/WEEKNUM/FORMAT),
    funksione teksti (CONCATENATE/LEFT/RIGHT/MID/LEN), Measures Table, funksionet aggregate
    (SUM/SUMX etj.), Calculated Column vs Measure (performance), Row vs Filter Context,
    CALCULATETABLE, CALCULATE, DIVIDE, ALL/ALLSELECTED/ALLEXCEPT, funksione logjike (AND/OR/
    NOT/IF/DATEDIFF), SWITCH(TRUE()), Time Intelligence (TOTALMTD/QTD/YTD, SAMEPERIODLASTYEAR).
    **Pyetje Scenario**: M Query Parameters (ndryshim dinamik i tabeles burimore), What-If
    Parameters (slicer per vlere dinamike ne measure) _(ne pune — 30 zera deri tani)_
14. **Excel** — funksione aggregate bazë (SUM/AVERAGE/COUNT/MAX/MIN + AutoSum), UPPER/LOWER/
    SQRT/POWER/MID, SUBSTITUTE/TRIM (leading/trailing spaces), LEFT/RIGHT/LEN/PROPER, CONCAT,
    IF + Nested IF, COUNTIF (kriter i vetem), SUMIF/AVERAGEIF/MINIFS/MAXIFS (kriter i vetem),
    familja IFS (SUMIFS/AVERAGEIFS/COUNTIFS/MINIFS/MAXIFS -- kritere te shumefishta), funksione
    date bazë (TODAY/DATE/DAY/MONTH/YEAR/WEEKDAY/DAYS/NOW), VLOOKUP (+ limitimi i kerkimit
    majtas), XLOOKUP _(ne pune — 12 zera deri tani)_
15. **Snowflake** — arkitektura (3 shtresat, separation of storage/compute), SQL Worksheets +
    TPC-H sample data, Virtual Warehouses (Auto Suspend/Resume, Multi-cluster), lidhja me AWS
    S3 (IAM Role + STORAGE INTEGRATION), ngarkimi i te dhenave (STAGE + COPY INTO), lidhja me
    Azure Blob Storage (krahasim me AWS) _(ne pune — 6 zera deri tani)_
16. **AWS** _(ne pritje)_

`01_Hyrje.ipynb` (parathenie) eshte material hyres/pergatitor dhe nuk hyn ne kete numerim.

### Machine Learning (kurs i vecante -- "Machine Learning A-Z")

Numerim i vecante nga lista e siperme, sepse eshte nje kurs Udemy krejt tjeter (jo Data
Analyst Bootcamp). Titujt e kapitujve fillojne me `ML N` ne vend te `Kapitulli N` (shih
`site/app.js`, `chapterSortKey`, per si renditen ne sidebar -- kapitujt ML shfaqen pas te
gjithe kapitujve te Data Analyst).

1. **Regresioni Linear i Thjeshte (Simple Linear Regression)** — ekuacioni (b0/b1), Ordinary
   Least Squares, sklearn Estimator API (pattern universal per te gjithe kapitujt e ML-se),
   implementimi i plote Python (sklearn) dhe R (lm, summary/p-value/significance stars/R²,
   ggplot2) _(MBYLLUR — 7 zera; s'ka file `.csv` te bashkangjitur, vetem kod + formula te
   verifikuara, jo numra konkrete nga dataset)_
2. **Regresioni Linear i Shumefishte (Multiple Linear Regression)** — ekuacioni, 6 Supozimet
   e Regresionit Linear (+ Anscombe's Quartet), Dummy Variables + Dummy Variable Trap,
   P-Values/Statistical Significance (Coin Toss intuition + tabela e yjeve), 5 Metodat e
   Ndertimit te Modelit (All-in/Backward/Forward/Bidirectional/All Possible Models),
   implementimi i plote Python (50 Startups, OneHotEncoder, statsmodels.OLS backward
   elimination, bonus single-prediction + coef_/intercept_) dhe R (factor, formula
   shorthand `~ .`, backward elimination manuale + funksion automatik) _(MBYLLUR — 14 zera;
   kodi u verifikua duke u EKZEKUTUAR realisht -- Python dhe R -- mbi dataset sintetik
   strukturisht identik, jo vetem kontrolluar teorikisht)_
3. **Regresioni Polinomial (Polynomial Regression)** — ekuacioni, pse quhet "linear" (linear
   ne koeficientet, jo ne X -- pyetje klasike interviste), rasti "Truth or Bluff" (dataset
   Position_Salaries), implementimi i plote Python (PolynomialFeatures) dhe R (kolona
   manuale Level2/3/4), trik-u i kurbes se lëmuar (np.arange/seq), Regression Template i
   pergjithesuar per modelet jo-lineare te ardhshme _(MBYLLUR — 10 zera; dataset-i i
   rindertuar u kryq-verifikua duke ekzekutuar kodin dhe duke pershtatur saktesisht shifrat
   e thena verbalisht ne video -- $330,378 dhe $158,862)_
4. **Regresioni SVR (Support Vector Regression)** — intuita (tubi epsilon-insensitive,
   ndryshoret slack, support vectors, Vapnik/Bell Labs), rregulli i ri per kur duhet feature
   scaling (ekuacion explicit vs implicit) i zbatuar edhe te `y` (jo vetem `X`, dy scaler-a
   te vecante `sc_X`/`sc_y`), implementimi i plote Python (sklearn.svm.SVR kernel='rbf',
   `transform`/`inverse_transform` per parashikim dhe vizualizim) dhe R (`e1071::svm`,
   `type='eps-regression'`, s'kerkon feature scaling manual), krahasimi Python vs R --
   rezultate te ndryshme ($170,370 vs $177,861, ndryshe nga ML 2/ML 3) me shpjegimin pse
   (optimizim iterativ me hiperparametra, jo zgjidhje e mbyllur si OLS) _(MBYLLUR — 14 zera;
   te dyja implementimet u ekzekutuan realisht mbi dataset-in Position_Salaries -- Python
   dha $170,370.02, perputhje pothuajse ekzakte me shifren e thene ne video)_
5. **Regresioni me Pemë Vendimi (Decision Tree Regression)** — termi CART (umbrella term
   per classification+regression trees), intuita (splits, information entropy, terminal
   leaves, parashikimi = mesatarja e leaf-it), rregulli "s'duhet feature scaling" (bazuar ne
   kushte, jo ekuacione/distanca), kategoria e re "jo-linear DHE jo-i-vazhdueshem" (step
   function, ndryshe nga te gjitha modelet e meparshme), kurthi i vizualizimit ne rezolucion
   te ulet (vija te drejta gabimisht implikojne vazhdimesi) vs rezolucioni i larte (0.01) qe
   zbulon "shkallet" e verteta, implementimi i plote Python (DecisionTreeRegressor) dhe R
   (`rpart` -- me nje gotcha te rendesishme: default s'ben ASNJE split ne 10 rreshta, duhet
   `rpart.control(minsplit = 1)`) _(MBYLLUR — 18 zera; Python dha $150,000, R (i rregulluar)
   dha $250,000 -- te dyja u verifikuan duke ekzekutuar realisht kodin, perfshire numri i
   sakte i intervaleve/kufijve te "shkalles" (4 intervale, kufij 6.5/8.5/9.5, identike me
   video))_
6. **Regresioni Random Forest (Random Forest Regression)** — modeli i 6-te dhe I FUNDIT i
   pjeses Regression; ensemble learning (Random Forest = ekip Decision Trees + mesatarizim),
   analogjia e kavanozit me xhelena (mesatarja e shume hamendësimeve eshte me e sakte se
   1 hamendësim), rregulli "s'duhet feature scaling" i trashëguar nga Decision Tree,
   implementimi i plote Python (`RandomForestRegressor`, `n_estimators`) dhe R
   (`randomForest` -- sintakse e vecante `x=`/`y=` jo `formula=`), koncepti "me shume peme
   s'do te thote me shume shkallë, por mesatare me e sakte" (konvergjence statistikore),
   eksperimenti direkt me `ntree=10/100/500` qe demonstron ligjin e numrave te medhenj,
   permbledhje e evoluimit te kategorive te modeleve (linear -> jo-linear -> jo-linear
   jo-i-vazhdueshem -> ensemble) _(MBYLLUR — 14 zera; Python verifikuar identik me video
   ($167,000 per n_estimators=10); R verifikuar duke ekzekutuar te 3 rastet -- tendenca e
   konvergjences drejt $160K u konfirmua plotesisht, edhe pse shifrat e sakta ndryshojne
   nga video per shkak te versionit te librarise/rastesise, e shenuar haptazi si e tille)_
7. **Evaluimi i Performances se Modeleve (R² dhe Adjusted R²)** — koncept TERTHOR (jo model
   i ri, vlen per te gjitha modelet ML 1-6); intuita SS_res vs SS_tot dhe formula
   `R² = 1 - SS_res/SS_tot`, rregull praktik interpretimi (0.9 shume mire, <0.4 keq, negativ
   = pa kuptim), problemi themelor i R² (rritet ose mbetet i njejte KURRE s'ulet kur shtohen
   feature te reja, edhe krejt te rastesishme), zgjidhja Adjusted R² (ndëshkim per numrin e
   feature-ve `k`) _(MBYLLUR — 10 zera; formula manuale u verifikua identike me
   `sklearn.metrics.r2_score`; problemi i R² u demonstrua duke shtuar realisht nje kolone
   te rastesishme (R² u rrit 0.669→0.704), dhe Adjusted R² u verifikua qe e ndëshkon sakte
   kete rast (0.628→0.619, zbriti))_
8. **Zgjedhja e Modelit te Regresionit (Regression Model Selection)** — KAPITULLI I FUNDIT
   i Pjeses 2 (Regression); pergjigja praktike per "cilin model te zgjedh": provoji te 5
   (perpos Simple Linear) me 5 code templates generike (kusht: CSV, feature ne kolonat e
   para, target ne fund, pa missing/categorical), gjithmone train/test split + `r2_score`;
   demo ("Combined Cycle Power Plant", UCI, 9568 rreshta, 4 feature -- Random Forest fiton
   me R²=0.96); DY bonus interviste: (a) perdorimi i Adjusted R² si "opinion i dyte" per te
   rikontrolluar vendimet arbitrare te backward elimination (ML 2), (b) interpretimi i
   koeficienteve te regresionit linear (shenja = drejtimi, kurthi i njesive/magnitude)
   _(MBYLLUR — 11 zera; **PERDITESUAR** me dataset-in dhe kodin origjinal te mentorit (marre
   me vone nga folder-i "Model Selection") -- te 5 R² u VERIFIKUAN duke ekzekutuar realisht
   mbi `Data.csv`-ne e vertete: perputhje pothuajse ekzakte me shifrat e videos (dif. maksimale
   ~0.002), Random Forest konfirmuar fitues (0.9616); bonus-et me Adjusted R² dhe kurthi i
   njesive (100x) u verifikuan plotesisht duke ekzekutuar mbi `50_Startups.csv`)_

**Pjesa 2 (Regression) e kursit "Machine Learning A-Z" eshte plotesisht e MBYLLUR (ML 1-8).**

### Pjesa 3 (Classification)

9. **Regresioni Logjistik (Logistic Regression)** — modeli i pare i Classification; intuita
   (kurba sigmoide, ekuacioni log-odds, prag vendimi 50%), Maximum Likelihood Estimation
   (procesi konceptual per te gjetur kurben me te mire), rasti i biznesit
   `Social_Network_Ads.csv`, implementimi i plote Python (`LogisticRegression`,
   `predict` vs `predict_proba`) dhe R (`glm` me `family=binomial`, prag manual `ifelse`),
   koncept i ri themelor **Confusion Matrix + Accuracy** (zevendeson R² per klasifikim),
   vizualizimi (prediction regions/boundary -- gjithmone vije e drejte per klasifikues
   linear), Classification Template i pergjithesuar (+ gotcha `factor()` kompulsiv per
   Decision Tree/Random Forest Classification, ML 14-15) _(MBYLLUR — 21 zera; dataset-i
   real i videos s'u dha, mekanizmi i plote u verifikua realisht me dataset sintetik
   (Python Accuracy 0.82, R Accuracy 0.81 -- shume afer, sepse MLE ka zgjidhje unike
   globale, ndryshe nga SVR/RF); koncepti i Maximum Likelihood u verifikua konkretisht duke
   krahasuar log-likelihood-in e zgjidhjes se sklearn me variante te perturbuara (19/20 me
   te keqija, konfirmon maksimum); ekuivalenca `predict()` = `predict_proba() > 0.5` u
   verifikua programatikisht)_
10. **K-Nearest Neighbors (K-NN)** — modeli i dyte, i pari "jo-parametrik" (pa ekuacion, "lazy
    learning"); intuita (algoritmi K-NN, distanca Euklidiane vs Manhattan, votim shumice),
    Classification Template ne veprim -- VETEM 1 rresht ndryshon nga ML 9, implementimi
    Python (`KNeighborsClassifier`, `metric='minkowski', p=2`), video: K-NN mposht
    Logistic Regression (93% vs 89%), vizualizimi (kufi vendimi i parregullt jo-linear),
    R me nje gotcha unik (`class::knn()` ben fit+predict ne 1 hap, i vetmi model qe ndryshon
    strukturen e template-it) _(MBYLLUR — 9 zera; mekanizmi u verifikua realisht Python+R mbi
    dataset sintetik; GJETJE E RENDESISHME: mbi dataset sintetik me kufi VERTET linear, K-NN
    doli ME I KEQ se Logistic Regression (0.79 vs 0.82) -- dokumentuar haptazi si nuanca e
    rendesishme qe klasifikuesit jo-linear NUK fitojne gjithmone, vetem kur te dhenat e
    verteta kane struktura jo-lineare)_
11. **Support Vector Machine (SVM)** — modeli i trete, "kushëriri" i SVR (ML 4); intuita
    (maximum margin hyperplane, positive/negative hyperplane, support vectors, analogjia
    mollë/portokall -- SVM mesohet nga rastet EKSTREME jo tipike), Python (`SVC(kernel=
    'linear')` zgjedhur qellimisht ne vend te `LinearSVC` per te pergatitur ML 12 Kernel
    SVM), video: SVM linear mes Logistic Regression (89%) dhe K-NN (93%) me 90%, leksioni
    qe te gjithe klasifikuesit LINEARE kane te njejtin kufizim strukturor (vije e drejte)
    pavaresisht algoritmit specifik, R (`e1071::svm(type='C-classification')`, i njohur nga
    SVR) + gotcha real i dokumentuar nga vetë mentori (rezultate te paqendrueshme pa
    `set.seed()`) _(MBYLLUR — 10 zera; Python dhe R u verifikuan realisht mbi dataset
    sintetik (0.83 dhe 0.84 -- afer, sic pritej per nje problem optimizimi konveks); u
    konfirmua qe me `set.seed()` te vendosur eksplicit, R jep rezultate te qendrueshme --
    zgjidh problemin qe vetë mentori e hasi ne video)_
12. **Kernel SVM** — modeli i katert; problemi (te dhena JO linearisht te ndashme), Zgjidhja
    1 -- mapim ne dimension me te larte (shembull 1D->2D `F=(X-5)²`, VERIFIKUAR
    programatikisht qe behet linearisht i ndashem) + problemi i kostos llogaritese, Zgjidhja
    2 -- Kernel Trick (formula RBF/Gaussian `K=exp(-||x-l||²/2σ²)`, VERIFIKUAR numerikisht
    sjellja e formules dhe roli i `sigma`), llojet e kerneleve (RBF/Sigmoid/Polynomial),
    BONUS qe mbyll pyetjen e lene hapur ne ML 4 (si funksionon kernel trick per SVR
    jo-lineare), Python (`SVC(kernel='rbf')` -- 1 fjale ndryshon nga ML 11), video: Kernel
    SVM barazon K-NN si me i miri (93%), R (`kernel='radial'` -- JO `'rbf'`, gotcha
    emertimi) _(MBYLLUR — 13 zera; mekanizmi Python+R u verifikua realisht mbi dataset
    sintetik; PERFUNDIM I RENDESISHEM -- eksperimenti i vazhduar nga ML 10/11 konfirmoi
    plotesisht ne 4 kapituj rresht qe mbi te dhena me kufi VERTET linear, te 2 modelet
    lineare (0.82-0.83) tejkalojne te 2 modelet jo-lineare (0.79 secili), demonstrim i
    fuqishem qe "s'ka familje modelesh universalisht me te mire")_
13. **Naive Bayes** — modeli i 5-te; kerkon themel te vecante: **Bayes Theorem** i plote
    (shembulli i celesave/makinave, formula `P(A|B)=P(B|A)P(A)/P(B)`, VERIFIKUAR realisht
    -- rezultati 1.25% identik me video + interpretimi "frequentist" me numerim konkret
    qe jep te njejtin rezultat), Naive Bayes Classifier (4 komponentë: Prior/Marginal
    Likelihood/Likelihood/Posterior, shembulli walks/drives VERIFIKUAR realisht -- 75%/25%
    identik me video), pse quhet "naive" (supozimi i pavarësisë, shpesh i shkelur ne
    praktike), Python (`GaussianNB()` -- pa parametra fare), video: barazon SVM linear
    (90%), R (`e1071::naiveBayes(x=,y=)` + gotcha `factor()` per target -- i demonstruar
    nga vetë mentori) _(MBYLLUR — 14 zera; Bayes Theorem dhe shembulli walks/drives u
    verifikuan te dyja saktesisht duke ekzekutuar kodin (perputhje 100% me shifrat e
    videos); Python+R u verifikuan mbi dataset sintetik; SHENIM NDERSHMERIE -- gotcha-n
    `factor()` te R s'u riprodhua me versionin aktual te `e1071` (funksionoi edhe pa te),
    e dokumentuar haptazi si sjellje e mundshme e ndryshuar mes versioneve te paketes,
    duke rekomanduar prapë praktiken e sigurte `factor()` eksplicit)_
14. **Klasifikimi me Pemë Vendimi (Decision Tree Classification)** — modeli i 6-te, gjysma
    "Classification" e CART-it (kunder gjysmes "Regression" te ML 5); splits qe maksimizojne
    pastërtine e kategorive (entropy), klasifikim probabilistik ne rajone te perziera,
    Python (`DecisionTreeClassifier(criterion='entropy')`, video: 91% -- e treta me e mira),
    vizualizim me shume "sub-grids" te vogla (shenja overfitting-u), R (`rpart` + GOTCHA
    KRITIK i verifikuar: `predict()` pa `type='class'` kthen matrice probabilitetesh 100x2
    ne vend te vektorit 0/1), bonus `plot(classifier)`+`text(classifier)` per te vizualizuar
    vetë pemen me kushtet e shkruajtura -- avantazh unik interpretueshmerie _(MBYLLUR — 8
    zera; Python dhe R u verifikuan realisht mbi dataset sintetik (0.79 te dyja); gotcha e
    matrices se probabiliteteve u riprodhua saktesisht (100x2, konfirmuar programatikisht))_
15. **Klasifikimi me Random Forest (Random Forest Classification)** — modeli i FUNDIT i
    Part 3; ensemble learning i rikujtuar nga ML 6 (votim shumice ne vend te mesatares),
    shembull real bote (Microsoft Kinect), Python (`RandomForestClassifier`, video: 91%,
    barazon Decision Tree, PA permiresim nga 10->100 peme -- ndryshe nga ML 6), R
    (`randomForest(x=,y=)`, eksperiment `ntree` 10 vs 500), demonstrim konkret dhe i
    dukshem i overfitting-ut ("rectangle i izoluar" per 1 pike te vetme, i verifikuar qe
    s'ndihmon ne test set), verdikti final i mentorit per TE GJITHE Part 3 (Kernel SVM
    zgjidhet "me i miri" JO thjesht per accuracy me te larte, por per balancen
    accuracy/overfitting), tabela finale e plote (7 modele) _(MBYLLUR — 10 zera; Python+R
    verifikuar realisht mbi dataset sintetik; eksperimenti i vazhduar nga ML 9 mbyllet me 7
    kapituj rresht qe konfirmojne modelet lineare (0.82-0.83) mbi jo-lineare (0.79-0.81) per
    kufij VERTET linear)_

16. **Zgjedhja e Modelit te Klasifikimit (Classification Model Selection)** — mbyll Part 3
    (si ML 8 mbylli Part 2); dataset real dhe rendesishem UCI Breast Cancer Wisconsin (683
    rreshta, 9 feature, beninj/malinj) — dhene direkt nga mentori (kod + `Data.csv`) ne
    folder-in "Model Selection"; 7 modelet e krahasuara VERIFIKUAR REALISHT (Logistic
    94.7%, K-NN 94.7%, SVM 94.15%, Kernel SVM 95.3%, Naive Bayes 94.15%, **Decision Tree
    95.91% -- FITUESI**, Random Forest 93.57% -- me i keqi); leksion i rendesishem: Random
    Forest HUMBI ndaj Decision Tree-it te vetem qe e perbën, perjashtim nga "rregulli i
    ekipit" _(MBYLLUR — 5 zera; te 7 modelet verifikuar realisht mbi dataset-in e vertete;
    zbuluar dhe korrigjuar nje numer i degjuar gabim ne video: 95.99% -> saktesisht 95.91%,
    i konfirmuar nga numri i sakte i gabimeve (7/171))_
17. **Evaluimi i Performances se Modeleve te Klasifikimit** — koncept TERTHOR (si ML 7);
    Confusion Matrix e thelluar (Type I/II Error, kontekst-varësi e rrezikut, shembull
    kanceri 84%/16% verifikuar), **Accuracy Paradox** (VERIFIKUAR realisht: braktisja e
    plote e nje modeli RRITI accuracy-n nga 98%→98.5% ne dataset te pa-balancuar — leksion
    qe Accuracy vetëm mund te mashtroje), **CAP Curve** (Cumulative Accuracy Profile —
    linjat rastesi/model/ideale, dallim nga ROC), CAP Analysis (Accuracy Ratio + rregulli
    praktik i pikës 50%: <60% i dobet, 70-80% i mire, 90-100% i dyshimte — kontrollo per
    post-facto variables/overfitting) _(MBYLLUR — 7 zera; shembulli i kancerit dhe Accuracy
    Paradox u verifikuan te dyja duke ekzekutuar kodin, perputhje 100% me shifrat e videos)_

**Pjesa 3 (Classification) e kursit "Machine Learning A-Z" eshte plotesisht e MBYLLUR
(ML 9-17).**

### Perditesime nga Materiale Shtese te Mentorit (Folder-i "Model Selection")

Mentori dha me vone nje folder te vecante **"Machine Learning A-Z (Model Selection)"** me
kodin origjinal + dataset-et e verteta per Regression Model Selection (`Data.csv` =
Combined Cycle Power Plant) dhe Classification Model Selection (`Data.csv` = Breast Cancer
Wisconsin). Kjo lejoi:
- **ML 8 u perditesua**: shifrat R² (te gjitha 5 modelet) u rivertetuan duke ekzekutuar
  realisht mbi dataset-in origjinal -- nga "shembull nga video" ne "VERIFIKUAR REALISHT"
  (perputhje pothuajse ekzakte, dif. maksimale ~0.002).
- **ML 9-15**: kodi Python i mentorit (7 file `.py`) u krahasua rresht-per-rresht me
  implementimet e ketij libri -- **asnje ndryshim i nevojshem**, konfirmuar identik
  (parametra, klasa, struktura).
- **ML 16-17 (te reja)**: u ndertuan duke perdorur direkt dataset-in real te Breast Cancer.

### Pjesa 4 (Clustering)

18. **K-Means Clustering** — modeli i pare **UNSUPERVISED** (pa `y`/target -- krijon vetë
    etiketat); intuita (centroide, caktim/rillogaritje deri ne konvergjence), Elbow Method
    (WCSS, formula, VERIFIKUAR realisht renie drastike ne K=5), K-Means++ (zgjidhja per
    "Random Initialization Trap"), rasti `Mall_Customers.csv` (segmentim klientësh: Target/
    Careful/Standard/Sensible/Careless), Python (`KMeans`, `inertia_`, `fit_predict`), R
    (`kmeans()`, `clusplot()` + GOTCHA real i zbuluar: WCSS mund te RRITET pa `nstart`,
    demonstrim i vertete i random initialization trap) _(MBYLLUR — 11 zera; algoritmi
    verifikuar plotesisht Python+R mbi dataset sintetik me 5 "blobs" te ndertuar qellimisht
    -- elbow konfirmoi K=5 sakte ne te dyja gjuhet)_
19. **Hierarchical Clustering** — modeli i dyte dhe i FUNDIT i Clustering; agglomerative
    (bottom-up) vs divisive, 4 menyra per distancen mes klusterave, **Dendrogram** (si
    "kujtesa" e algoritmit, metoda e pragut per numrin e klusterave, metoda e vijes me te
    gjate vertikale per numrin OPTIMAL), rast real ndershmerie nga video (3 vs 5 klustera
    thuajse te barabarte, 66 vs 67 piksela -- mentori zgjodhi 5 per konsistence), Python
    (`scipy.cluster.hierarchy` per dendrogram, `sklearn.cluster.AgglomerativeClustering`
    per modelin -- GOTCHA i verifikuar: `affinity=` (video) REFUZOHET nga sklearn aktual,
    duhet `metric=`), R (`hclust`+`dist`+`cutree`, funksione BAZE pa libra shtese, GOTCHA
    emertimi `'ward.D'` jo `'ward'`), bonus tabelë zyrtare Pro/Kundra K-Means vs HC (nga
    slide i mentorit) _(MBYLLUR — 12 zera; algoritmi i plote (dendrogram + model) verifikuar
    realisht Python+R, gap dramatik i linkage distances konfirmoi K=5 automatikisht,
    madhesite e klusterave praktikisht identike me K-Means (39-41 secili))_

**Pjesa 4 (Clustering) e kursit "Machine Learning A-Z" eshte plotesisht e MBYLLUR (ML 18-19).**

### Pjesa 5 (Association Rule Learning)

20. **Apriori** — modeli i pare i Association Rule Learning; intuita (Support/Confidence/
    Lift me shembullin Interstellar/Ex Machina, verifikuar `support=0.1, confidence=0.175,
    lift=1.75`), algoritmi ne 4 hapa, libraria `apyori` (i vetmi model i librit qe s'vjen
    nga `sklearn`), rasti real `Market_Basket_Optimisation.csv` (7501 transaksione, dyqan
    ushqimor Franca-Jugore, oferta "bli A merr B falas"), preprocesimi (lista listash, jo
    DataFrame, `str()` mandatore), arsyetimi i parametrave (`min_support=0.003` nga logjika
    e biznesit, `min_confidence=0.2` nga udhetimi i tuning-ut 0.8→0.4→0.2, `min_lift=3`),
    funksioni `inspect()`, tabela finale e rezultateve (nga `fromage blanc`+`honey` lift=5.164
    deri tek `light cream`+`olive oil` lift=3.115), R (`arules`, `read.transactions()`,
    "Kurthi i Support-it te Larte" -- asocime te rreme nga popullariteti, jo korrelacion i
    vertete) _(MBYLLUR — 10 zera; Python verifikuar realisht mbi dataset-in e vertete --
    perputhje e sakte me numrat nga video; R jo-ekzekutuar sepse `arules` s'ka binar per R
    4.3.3 -- flaguar eksplicit)_
21. **Eclat** — modeli i dyte dhe i FUNDIT i Association Rule Learning; version i thjeshtuar
    i Apriori (vetem Support, 3 hapa jo 4, kthen sete produktesh jo rregulla te drejtuara),
    rekomandimi eksplicit i mentorit per Apriori si zgjedhja kryesore, Python (s'ka libra te
    vecante -- perdor te njejtin `apriori()` te `apyori`, thjesht heq Confidence/Lift nga
    `inspect()`, verifikuar realisht: SAKTESISHT te njejtat 9 çifte si ML 20, thjesht te
    rirenditura sipas Support), R (`eclat()` REAL, jo adaptim -- kodi origjinal i mentorit
    `eclat.R` i pandryshuar, `minlen=2` mandatore, s'ka parametër `confidence`), krahasim
    perfundimtar R-vs-Python qe zbulon nje divergjence te rendesishme: `eclat()` REAL ne R
    (pa filtra Confidence/Lift fare) bie ne "Kurthin e Support-it te Larte" (mineral water
    domino rezultatet), ndersa Python-i i "pershtatur" e shmang kete pasi ruan filtrat pas
    skenave -- leksion mbi verifikimin e implementimeve "te njejta ne emer" _(MBYLLUR — 6
    zera; Python verifikuar realisht identik me ML 20 thjesht i rirenditur; R eshte kodi i
    vertete i pandryshuar i mentorit por i pa-ekzekutuar per te njejtin gap te `arules`)_

**Pjesa 5 (Association Rule Learning) e kursit "Machine Learning A-Z" eshte plotesisht e
MBYLLUR (ML 20-21).**

### Pjesa 6 (Reinforcement Learning)

22. **Upper Confidence Bound (UCB)** — modeli i pare i Reinforcement Learning, nje "hap me
    afer AI-se se vertete" (jo dataset gati, mesim permes trial-and-error); problemi
    "Multi-Armed Bandit" (origjina e emrit, exploration/exploitation, regret), rasti i
    biznesit CTR optimization per 10 reklama (dataset SIMULIM, "e verteta e Zotit"),
    algoritmi ne 3 hapa (interval besueshmerie, determinist), trick-u `1e400` per 10
    raundet e para, implementim i plote nga zero (pa `sklearn`/libra) ne Python DHE R,
    gotcha real i R-se (indeksim nga 1, `log(n)` pa `+1`) _(MBYLLUR — 7 zera; **s'u dha
    dataset real nga mentori per kete pjese** -- u ndertua dataset SINTETIK per verifikim
    real permes ekzekutimit; algoritmi verifikuar identik Python+R -- 2,302 total reward,
    Reklama 5 fituese ne te dy gjuhet -- perputhje e plote)_
23. **Thompson Sampling** — modeli i dyte dhe i FUNDIT i Reinforcement Learning;
    PROBABILISTIK (jo determinist si UCB), Bayesian Inference dhe shperndarje Beta,
    "bota hipotetike" (koncepti qe shperndarjet NUK jane hamendesim i shperndarjes se
    vertete, po mekanizem ndihmes), s'kerkon trick per raundet e para (Beta(1,1)=Uniform),
    perballon "delayed feedback" (avantazh mbi UCB per batch-update), implementim i plote
    Python+R (verifikuar realisht: MUNDI UCB-ne, 2,649-2,662 total reward kunder 2,302 te
    UCB, numra te ndryshem Python-vs-R per shkak te RNG te ndryshem por konkluzion cilesor
    identik), tabelë krahasimi final UCB-vs-Thompson _(MBYLLUR — 6 zera; verifikuar realisht
    Python+R mbi te njejtin dataset sintetik -- Thompson konfirmuar me i fuqishem se UCB,
    testuar mbi 5 "seeds" per konsistence)_

**Pjesa 6 (Reinforcement Learning) e kursit "Machine Learning A-Z" eshte plotesisht e
MBYLLUR (ML 22-23).**

### Pjesa 7 (Natural Language Processing)

24. **Natural Language Processing (NLP) — Bag of Words** — modeli i vetem i kesaj pjese;
    harta konceptuale NLP/Deep NLP/Sequence-to-Sequence (jashte fokusit), intuita Bag of
    Words (vektor fiks 20,000 pozicionesh, sparse), rasti Sentiment Analysis (recensione
    restoranti, TSV jo CSV per shkak te presjeve ne tekst), pastrimi i tekstit ne 10 hapa
    (regex, lowercase, split, stop words, PorterStemmer -- GOTCHA real: "not" hiqet
    eksplicit nga stop words ne Python per te ruajtur negacionin), `CountVectorizer` +
    Naive Bayes, sfida e mentorit (krahasim 4 modelesh), R (`tm`+`SnowballC`, zbulim REAL
    i mospershtatjes: R-ja e mentorit S'E heq "not" nga stop words, ndryshe nga Python)
    _(MBYLLUR — 7 zera; s'u dha dataset real per kete pjese -- u ndertua dataset SINTETIK
    (567 recensione); Python+R verifikuar realisht -- Python 100% (dataset tepër i
    ndashem), R Random Forest 92.9% (demonstrim konkret i efektit te gotch-es se "not"))_

**Pjesa 7 (Natural Language Processing) e kursit "Machine Learning A-Z" eshte plotesisht
e MBYLLUR (ML 24).**

### Pjesa 8 (Deep Learning)

25. **Artificial Neural Networks (ANN)** — modeli i pare i Deep Learning; pse tani (jo
    ne 1980-at: te dhena + fuqi procesuese), neuroni biologjik vs artificial, 4
    funksionet e aktivizimit (Threshold/Sigmoid/ReLU/Tanh), kombinimi standard ReLU
    (hidden) + Sigmoid (output), Cost Function/Gradient Descent/Stochastic Gradient
    Descent (shmang "curse of dimensionality" -- brute force do te merrte `10^50` vite),
    Back Propagation, rasti churn bankar (`Churn_Modelling.csv`), Label+One-Hot Encoding,
    Feature Scaling kompulsiv, `tf.keras.Sequential` (2 shtresa te fshehura 6 neurone,
    Adam+binary_crossentropy), R (`h2o`, transkriptuar por JO ekzekutuar -- kerkon Java)
    _(MBYLLUR — 14 zera; s'u dha dataset real -- u ndertua dataset SINTETIK 10,000
    rreshta me korrelacione realiste; Python verifikuar realisht ne TensorFlow 2.21 --
    74.65% accuracy, me e ulet se video (86%) per shkak te thjeshtesise se korrelacioneve
    sintetike, POR pipeline-i i plote verifikuar korrekt)_
26. **Convolutional Neural Networks (CNN)** — modeli i dyte dhe i FUNDIT i Deep Learning
    (dhe i fundit i MBYLLUR ne liber deri tani); CNN = "syte" e AI-se, 4 hapat
    (Convolution+ReLU, Max Pooling, Flattening, Full Connection), Softmax/Cross-Entropy
    per raste multi-klase, rasti Cat vs Dog (10,000 imazhe, per here te pare Jupyter
    Notebook lokal jo Google Colab), `ImageDataGenerator` + Image Augmentation (vetem
    training set), arkitektura `Conv2D`+`MaxPool2D`+`Flatten`+`Dense` _(MBYLLUR — 7 zera;
    **i vetmi kapitull i librit pa trajnim te plote te verifikuar** -- s'kishte dataset
    real imazhesh te aksesueshem; arkitektura e modelit u VERIFIKUA STRUKTURALISHT ne
    TensorFlow 2.21 (813,217 parametra, kompiluar pa gabime), por trajnimi i plote (25
    epoka mbi mijera imazhe) mbetet i pa-ekzekutuar dhe eksplicit i flaguar si i tille)_

**Pjesa 8 (Deep Learning) e kursit "Machine Learning A-Z" eshte plotesisht e MBYLLUR
(ML 25-26).**

### Pjesa 9 (Dimensionality Reduction)

27. **Principal Component Analysis (PCA)** — modeli i 1-re i Dimensionality Reduction;
    feature extraction (jo feature selection) UNSUPERVISED, gjen boshtet e variances
    maksimale, rasti biznesi segmentimi klienteve dyqan vere (`wine.csv` — **dataset i
    VERTETE nga UCI ML Repository**, 178 vera, 13 features, 3 segmente), Python
    (`sklearn.decomposition.PCA`, `n_components=2`), R (`caret::preProcess`) _(MBYLLUR —
    5 zera; Python verifikuar realisht mbi dataset real UCI -- 97.2% accuracy, 1 gabim,
    perputhje pothuajse e plote me video; R transkriptuar por JO ekzekutuar -- paketa
    `caret` s'u instalua dot ne kete mjedis per shkak te nje konflikti versionesh
    `future`/`parallelly`)_
28. **Linear Discriminant Analysis (LDA)** — modeli i 2-te; SUPERVISED (perdor dependent
    variable per te gjetur boshtet qe ndajne klaset me mire, jo vetem variance), numri i
    "linear discriminants" i kufizuar matematikisht ne K-1 (K=numri klasave), i njejti
    wine dataset per krahasim direkt me PCA, Python (`LinearDiscriminantAnalysis`), R
    (`MASS::lda()`) _(MBYLLUR — 5 zera; Python verifikuar realisht -- 100% accuracy, ZERO
    gabime, e mundi PCA-ne, perputhje e plote me video; R **verifikuar realisht** (MASS
    eshte pakete baze pa konflikte) -- 97.2%, divergjence e ndershme nga Python shpjeguar
    me algoritme te ndryshme ndarjeje train/test mes R dhe Python)_
29. **Kernel PCA** — modeli i 3-te dhe i FUNDIT; version kernelizuar i PCA per probleme
    JO-LINEARE (kernel trick, si Kernel SVM), Python vazhdon me `wine.csv` (100%
    accuracy), R kalon TE QELLIMSHEM tek `Social_Network_Ads.csv` (i njohur si jo-linear
    nga Part 3) per te demonstruar vleren reale te kernel-it, `kernlab::kpca()` +
    `glm()` (Logistic Regression mbi te dhena te transformuara) _(MBYLLUR — 5 zera;
    Python verifikuar realisht -- 100% accuracy mbi dataset real UCI, barazon LDA-ne; R
    **verifikuar realisht** (kernlab u instalua pa probleme) -- 71% mbi dataset sintetik
    per Social_Network_Ads, pipeline korrekt por numra me te ulet se video per shkak te
    dataset-it sintetik)_

**Pjesa 9 (Dimensionality Reduction) e kursit "Machine Learning A-Z" eshte plotesisht e
MBYLLUR (ML 27-29). Te 3 teknikat u verifikuan Python realisht mbi te NJEJTIN dataset
real UCI Wine qe perdori mentori.**

### Pjesa 10 (Model Selection & Boosting) — PJESA E FUNDIT E KURSIT

30. **Model Selection (k-Fold Cross Validation + Grid Search)** — 2 teknika evaluimi/
    permiresimi modeli; "problemi i variances" i nje test set te vetem, k-Fold CV
    (mesatare + std e 10 accuracies), Bias-Variance Tradeoff (4 kategori), Grid Search
    per hiperparametra optimale (2 diksionare per shkak te `gamma` e vlefshme vetem per
    kernel RBF), rasti Kernel SVM mbi `Social_Network_Ads.csv` (sintetik), Python
    (`cross_val_score`, `GridSearchCV`), R (`caret::createFolds`+`lapply`, `caret::train`)
    _(MBYLLUR — 10 zera; Python verifikuar realisht -- k-Fold mesatare 82.3%±4.5%, Grid
    Search optimal 82.67% me `C=0.5, kernel=rbf, gamma=0.3`; R transkriptuar por JO
    ekzekutuar -- `caret` s'ngarkohet fare ne kete mjedis, i njejti gap si ML 27)_
31. **XGBoost** — kapitulli i FUNDIT i GJITHE kursit "Machine Learning A-Z" (konfirmuar
    eksplicit nga mentori ne video); 3 cilesite (performance, shpejtesi, interpretueshmeri
    e ruajtur), s'kerkon Feature Scaling, rasti Breast Cancer Wisconsin (`data.csv` —
    **dataset i VERTETE nga UCI**, 699 pacientë, 16 vlera mungese reale ne
    `Bare_nuclei`), krahasim me 7 modele te meparshme te klasifikimit (Decision Tree
    fituesi i meparshem me 95.9%), Python (`XGBClassifier`, vetem 3 rreshta kod), R
    (`xgboost()`, rasti churn bankar per krahasim me ANN) _(MBYLLUR — 8 zera; Python
    verifikuar realisht mbi dataset real UCI -- 96.71% mesatare k-Fold, e MUNDI Decision
    Tree-n, perputhje e mire me video (96.53%); R **verifikuar realisht** (xgboost pa
    probleme instalimi) -- 72.35% mbi dataset sintetik churn, divergjence e ndershme nga
    video (ku XGBoost mundi ANN-in) per shkak te korrelacioneve me te thjeshta te
    dataset-it sintetik)_

**Pjesa 10 (Model Selection & Boosting) e kursit "Machine Learning A-Z" eshte plotesisht
e MBYLLUR (ML 30-31).**

## KURSI "MACHINE LEARNING A-Z" ESHTE PLOTESISHT I MBYLLUR (ML 1-31)

Konfirmuar direkt nga mentori ne video ("this was actually the last tutorial of this
course"). Te 10 pjeset (Data Preprocessing, Regression, Classification, Clustering,
Association Rule Learning, Reinforcement Learning, NLP, Deep Learning, Dimensionality
Reduction, Model Selection & Boosting) jane te MBYLLURA ne kete liber.

**Cka mbetet jashte ketij libri:** Pjesa 11-15 ("...with AWS" -- Data Preprocessing/ML
Model Development/Deployment/Workflow Automation/Monitoring) — **do te trajtohen si nje
dokument/liber i VEÇANTE** (vendim i marre me perdoruesin), sepse jane nje skillset i
ndryshem (cloud/MLOps operacional) nga teoria dhe mekanika e algoritmeve.

## Konventa per te shkruar nje kapitull (`book/*.ipynb`)

Shiko [book/_Shabllon_Kapitulli.ipynb](book/_Shabllon_Kapitulli.ipynb) per nje shembull
te plote. Ne permbledhje:

- Qelize markdown qe fillon me `# ` -> **titulli i kapitullit**.
- Qelize markdown qe fillon me `## ` -> **hap nje koncept te ri**, qe behet nje karte e
  vecante e kerkueshme ne web. Gjithcka pas (tekst, blloqe kodi, qeliza kodi) i perket
  ketij koncepti derisa te vije `## ` tjeter.
- Teksti markdown mbeshtet: nen-titej `### `, **bold**, `` `kod inline` ``, lista
  (`- ` ose `1. `), dhe shenime (`> `).
- Blloqe kodi/gabimi, brenda markdown-it, me nje etikete opsionale pas `|`:

  ````
  ```python|Kodi qe shkakton gabimin
  result = "Hello" + 5
  ```
  ```error|Mesazhi i gabimit
  TypeError: can only concatenate str (not "int") to str
  ```
  ```python|Zgjidhja
  result = "Hello" + str(5)
  ```
  ````

  Gjuhet e njohura per ngjyrosje ne site: `python`, `sql`, `r`, `error`, `output`, `text`.
- Blloqe formulash matematikore **display** (qendra, rresht i vet), me gjuhen `math` dhe
  LaTeX brenda, renderuar nga KaTeX (lokal, pa internet).
- Formula **inline**, brenda nje fjalie teksti, me `\( ... \)` (jo `$...$`, sepse `$`
  perdoret tashme per vlera monetare ne disa kapituj).
- Diagrame/vizualizime, me gjuhen `svg` -- SVG raw e trashequar direkt ne kod, duke perdorur
  variablat CSS te temes (`var(--text)`, `var(--muted)`, `var(--border)`, `var(--accent)`,
  `var(--sql)` si ngjyre "korrekte/pozitive", `var(--error)` si ngjyre gabimi,
  `var(--syn-number)` si ngjyre e 4-t) qe te pershtatet automatikisht me temen e
  celur/erret. Perdore vetem kur nje diagram shton vertet kuptim (struktura, krahasim,
  anatomi vizuale) -- jo si dekorim.
- Tabela markdown standarde (`| Kolona 1 | Kolona 2 |` + rresht ndares `|---|---|`)
  renderohen automatikisht si tabela HTML -- te dobishme per krahasime (p.sh. "cili test kur").
- Qeliza **kodi reale** (jo markdown) shtohet automatikisht si shembull Python i
  ekzekutueshem — perdore per shembuj qe duhen provuar direkt ne Jupyter/VS Code.
- Shto ne fund te cdo seksioni nje rresht `**Fjale kyce:** term1, term2, ...` (shqip +
  termat teknike ne anglisht) — sa me shume fjale kyce, aq me lehte gjendet me kerkim.

## Si shtohet nje kapitull i ri

1. Kopjo `book/_Shabllon_Kapitulli.ipynb` -> `book/Kapitulli_N_Titulli.ipynb` (p.sh.
   `Kapitulli_2_Python_i_Avancuar.ipynb`), dhe vendos `# Kapitulli N: Titulli` si titull.
2. Plotesoje ne Jupyter / VS Code (perdor konventen me lart).
3. Rindërto indeksin e kerkimit:

   ```
   python scripts/build_search_index.py
   ```

4. Hap `site/index.html` ne browser (ose `python -m http.server` brenda `site/`) per te
   pare rezultatin.

## Si haptet website-i i kerkimit

`site/data.js` permban te gjithe permbajtjen e embeduar (jo `fetch`), keshtu qe
`site/index.html` funksionon edhe duke e hapur direkt (dopio-klik, `file://`), pa
server dhe pa internet.

## Cheat Sheet (butoni "📋 Cheat Sheet" ne faqe)

Perpos kerkimit normal, `site/index.html` ka nje faqe te vecante "Cheat Sheet" --
tabela permbledhese "cilin model/funksion/teknike perdor kur" per te dyja kurset
(SQL JOINs, Window Functions, Statistika, Shperndarjet Probabilitare, Testimi i
Hipotezave, BI Tools per Data Analyst; Regression/Classification/Clustering/etc per ML).

Ndryshe nga pjesa tjeter e site-it, ky permbajtje **s'gjenerohet** nga `## ` seksionet e
notebook-ave -- eshte shkruar me dore direkt ne `site/index.html` (brenda `<main
id="cheatsheet">`), sepse eshte nje sintetizim ndaj-kapitujsh (cross-chapter), jo
permbajtja e nje kapitulli te vetem. Nese shtohet nje model/teknike i ri ne kurse, kjo
faqe duhet perditesuar me dore (jo me `build_search_index.py`).

## Statusi i git-ut

Ky repo eshte nje repo lokale git (asnje remote i lidhur). Asnje commit nuk krijohet
automatikisht — kerkohet gjithmone kerkese eksplicite.
