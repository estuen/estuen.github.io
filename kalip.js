// KULÜBE sahne kalıpları: atakların nasıl kurulduğunun hazır şablonları. Sonucu değiştirmez, yalnız hikâyeyi kurar; kendi tohumundan (h) seçer, rnd'ye dokunmaz.
// Kalıp: [ad, tür, koşul, adımlar]. Tür: y yerleşik hücum, k hızlı hücum, p önde baskı, i iki takımın da hücum ettiği, u uzaktan, c geriden çıkış, n kontra, d uzun topla doğrudan.
// Koşul: k kanattan son pas, o ortadan son pas, h kafa vuruşu, a savunma arkasına koşu, g asistsiz (bitiren kendi yaratır). Boşsa fark etmez.
// Adım: [rol, x, y, yazı, bayrak]. Kalıp sol kanada göre yazılır, sağdaysa aynalanır. y=100 rakip kale.
// Roller: K kaleci, S L stoper, B yakın bek, C uzak bek, D ön libero, M N orta saha, W V yakın ve uzak kanat, F forvet, A son pası veren, X bitiren; rakip: r stoper, q orta saha, z forvet, w v kanat, g kaleci.
const KLR={K:{GK:1},S:{CB:1},L:{CB:1},B:{LB:3,RB:3,CB:.2},C:{LB:3,RB:3,CB:.2},D:{DM:3,CM:1.5,CB:.3},M:{CM:3,AM:2,DM:1},N:{CM:2,AM:3,DM:1},W:{LW:3,RW:3,AM:.6,LB:.5,RB:.5},V:{LW:3,RW:3,AM:.6,LB:.5,RB:.5},F:{ST:4,AM:1,LW:.5,RW:.5},r:{CB:3,LB:1,RB:1},q:{DM:2,CM:3,AM:1},z:{ST:4,AM:1,LW:.6,RW:.6},w:{LW:3,RW:3,AM:.5,LB:.6,RB:.6},v:{LW:3,RW:3,AM:.5,LB:.6,RB:.6},g:{GK:1}};
const KLB=[
/* ---- yerleşik hücum ---- */
['Kanat değiştirme','y','',[['D',46,56,'topu ayağına aldı'],['M',34,62,'pası aldı'],['W',12,70,'çizgide topla buluştu'],['D',44,60,'geri dönen topu aldı'],['C',84,68,'ters tarafta boş kaldı'],['N',62,70,'içeride topu aldı'],['A',30,77,'son pası verdi']]],
['Bekin bindirmesi','y','k',[['M',40,60,'oyunu yönlendirdi'],['W',16,72,'adamını üstüne çekti'],['M',34,68,'topu geri aldı'],['N',50,71,'tek pasla çevirdi'],['A',12,86,'çizgiye inip içeri çevirdi']]],
['Üçgen','y','',[['B',14,58,'kanatta topu aldı'],['M',30,64,'içeride boşa çıktı'],['W',13,73,'çizgide aldı'],['B',20,66,'desteğe geldi'],['M',33,73,'yarı alanda topu aldı'],['A',26,80,'araya bıraktı']]],
['Stoperin çıkışı','y','',[['S',42,44,'oyunu kurdu'],['S',44,58,'topla ilerledi'],['D',56,61,'yanına geldi'],['V',84,70,'kanatta topu aldı'],['N',62,73,'içeri kat edene karşı boşa çıktı'],['A',40,79,'son pası verdi']]],
['Sabırlı çevirme','y','',[['C',84,58,'topu aldı'],['D',58,54,'geriden destek verdi'],['S',40,48,'topu çevirdi'],['B',15,62,'öne çıktı'],['M',34,66,'pas istasyonu oldu'],['N',54,72,'boşluk aradı'],['A',32,80,'son pası verdi']]],
['Sahte dokuz','y','o',[['M',36,58,'başını kaldırdı'],['F',50,66,'orta sahaya indi'],['N',60,62,'yüzünü kaleye döndü'],['V',80,73,'çizgiyi açtı'],['F',54,73,'topu yeniden aldı'],['A',42,79,'araya bıraktı']]],
['Yarı alandan çevirme','y','k',[['D',50,58,'oyunu yönlendirdi'],['N',64,66,'pası aldı'],['M',42,69,'karşıladı'],['W',18,76,'bire birde kaldı'],['A',13,88,'son çizgiden içeri çevirdi']]],
['Uzak direğe orta','y','kh',[['M',54,60,'topu aldı'],['C',84,70,'kanattan zorladı'],['D',56,59,'geri dönen topu aldı'],['M',36,63,'hızlı çevirdi'],['A',13,82,'ortaladı']]],
['Erken orta','y','kh',[['D',46,54,'topu ayağına aldı'],['N',58,64,'pası aldı'],['M',38,62,'tek pasla açtı'],['A',16,74,'erken ortaladı']]],
['İkinci orta','y','kh',[['B',14,74,'kanattan indi'],['B',14,80,'ortaladı'],['r',46,90,'kafayla uzaklaştırdı','h'],['M',50,71,'seken topu aldı'],['A',17,82,'yeniden ortaladı']]],
['Ver kaç','y','o',[['D',48,57,'oyunu kurdu'],['N',36,66,'pası aldı'],['A',44,70,'boşa çıktı'],['F',50,77,'duvar yaptı'],['A',43,80,'topu geri alıp araya bıraktı']]],
['Çift ver kaç','y','',[['M',38,62,'topu aldı'],['N',50,67,'tek dokunuş oynadı'],['M',40,70,'koşusunu sürdürdü'],['W',22,76,'kısa pası aldı'],['A',34,80,'son pası verdi']]],
['Ceza yayına geri pas','u','k',[['M',40,62,'topu aldı'],['N',56,67,'pası aldı'],['W',18,74,'kanatta topu aldı'],['A',13,86,'savunmayı gömüp içeri çevirdi']]],
['Kanattan içeri','y','g',[['D',52,56,'oyunu yönlendirdi'],['M',40,62,'pası aldı'],['X',20,72,'kanatta topu aldı'],['X',32,78,'adamını geçti']]],
['Ters kanattan bire bir','y','g',[['C',84,60,'topu aldı'],['N',62,64,'oyunu çevirdi'],['X',16,70,'ters kanatta boş kaldı'],['X',29,80,'adamını geçti']]],
['Çizgiden ceza sahasına','y','g',[['S',40,44,'oyunu kurdu'],['B',17,56,'çizgi boyunca oynadı'],['X',13,70,'çizgide topla buluştu'],['X',27,82,'iki kişinin arasından geçti']]],
['Çizgide kapılan top','p','g',[['r',18,76,'topu kaptırdı'],['X',18,76,'çizgide kaptı'],['X',31,84,'adamını geçti']]],
['Kanattan tek kişilik kontra','k','g',[['q',28,46,'topu kaptırdı'],['X',28,46,'topu kaptı'],['X',20,64,'çizgi boyunca ilerledi'],['X',32,78,'adamını geçti']]],
['Orta sahadan sürüş','u','g',[['S',42,46,'oyunu kurdu'],['D',52,56,'topu çevirdi'],['X',44,62,'boşluğu gördü'],['X',47,72,'topla ilerledi']]],
['Baskıyı kıran stoper','c','',[['K',50,9,'kısa başlattı'],['S',34,24,'baskıyı üstüne çekti'],['D',50,34,'arada boşa çıktı'],['B',15,48,'serbest kaldı'],['M',36,60,'pası aldı'],['V',80,70,'ters kanattan katıldı'],['A',52,78,'son pası verdi']]],
['Kaleciden sabırlı çıkış','c','',[['K',50,9,'kısa başlattı'],['L',64,22,'topu aldı'],['S',36,23,'ters tarafa geçti'],['B',13,42,'çizgide topu aldı'],['D',44,48,'pas açısı verdi'],['N',58,62,'hatların arasında aldı'],['A',36,76,'araya bıraktı']]],
['Baştan sona çıkış','c','',[['K',50,9,'kısa başlattı'],['S',36,20,'üstüne gelen forveti bekledi'],['D',48,32,'baskının arasında aldı'],['M',38,46,'yüzünü ileri döndü'],['W',15,62,'kanatta hızlandı'],['N',44,71,'içeride karşıladı'],['A',34,80,'son pası verdi']]],
['Kısa çıkıp boşluğa','c','o',[['K',50,9,'kısa başlattı'],['L',66,20,'topu aldı'],['D',54,30,'arasından çıktı'],['N',58,48,'boş orta sahada döndü'],['A',50,70,'topla ilerleyip araya bıraktı']]],
['Üçüncü adam','c','o',[['K',50,9,'kısa başlattı'],['S',36,22,'topu aldı'],['M',40,44,'sırtı dönük aldı'],['D',48,38,'yüzü dönük karşıladı'],['N',56,60,'hatların arasında aldı'],['A',50,76,'araya bıraktı']]],
['Kenardan çıkış','c','k',[['K',50,9,'kısa başlattı'],['S',34,18,'topu aldı'],['B',13,34,'çizgide aldı'],['M',30,46,'baskıdan döndü'],['W',15,66,'boş koridorda aldı'],['A',13,86,'içeri çevirdi']]],
['Yarı sahada kuşatma','y','',[['D',54,58,'topu ayağına aldı'],['C',85,63,'genişliği kullandı'],['N',64,66,'içeride aldı'],['M',42,68,'yana oynadı'],['B',13,69,'çizgide boş kaldı'],['W',20,75,'bekleyip boşluk aradı'],['M',35,76,'araya girdi'],['A',30,81,'araya bıraktı']]],
['Bir o yana bir bu yana','y','k',[['B',14,61,'topu aldı'],['M',36,63,'pası aldı'],['N',60,65,'topu çevirdi'],['C',86,68,'savunmayı kendine çekti'],['N',64,70,'topu aldı'],['M',42,71,'hızlı çevirdi'],['W',17,77,'bire birde kaldı'],['A',13,87,'içeri çevirdi']]],
['Hat arasına sızma','y','o',[['S',44,51,'oyunu kurdu'],['D',52,57,'boşluk aradı'],['M',36,63,'topu gösterip bekledi'],['D',50,64,'yeniden aldı'],['F',52,73,'savunmanın önünde aldı'],['N',60,76,'tek dokunuş oynadı'],['A',46,80,'araya bıraktı']]],
['Kuşatmadan orta','y','kh',[['D',50,58,'topu aldı'],['N',62,66,'pası aldı'],['C',85,72,'çizgide aldı'],['N',64,73,'geri dönen topu aldı'],['M',40,74,'karşıya çevirdi'],['A',14,82,'ortaladı']]],
['Santrfora yaslanma','y','o',[['S',42,46,'oyunu kurdu'],['M',40,58,'pası aldı'],['F',50,72,'sırtı dönük topu sakladı'],['N',58,68,'desteğe geldi'],['A',46,78,'araya bıraktı']]],
['İçeri giren bek','y','',[['D',52,54,'oyunu yönlendirdi'],['B',34,62,'içeri girip aldı'],['W',13,72,'çizgide genişledi'],['B',31,72,'yarı alanda topu geri aldı'],['A',38,80,'son pası verdi']]],
['Bindirip orta','y','kh',[['D',52,56,'topu aldı'],['M',38,63,'pası aldı'],['W',24,72,'içeri kat edip bekledi'],['A',11,84,'ortaladı']]],
['Çizgide ikiye bir','y','kh',[['B',15,62,'topu aldı'],['W',13,74,'çizgide aldı'],['B',18,70,'desteğe geldi'],['M',31,72,'boşa çıktı'],['A',14,84,'ortaladı']]],
['Ceza sahasında duvar','y','o',[['N',60,66,'topu aldı'],['M',42,68,'pası aldı'],['F',52,82,'duvar yaptı'],['A',44,79,'dönen topu araya bıraktı']]],
['İkinci dalga','y','',[['W',16,76,'ortaladı'],['r',46,90,'kafayla uzaklaştırdı','h'],['D',50,68,'seken topu aldı'],['N',62,72,'oyunu yeniden açtı'],['A',36,79,'son pası verdi']]],
/* ---- uzun topla doğrudan ---- */
['Kaleciden uzun','d','',[['K',50,7,'uzun oynadı'],['F',52,62,'göğsüyle aldı'],['N',46,68,'desteğe geldi'],['A',34,78,'son pası verdi']]],
['Stoperden arkaya','d','a',[['S',40,34,'topu ayağına aldı'],['D',50,40,'yüzünü ileri döndü'],['A',42,44,'savunmanın arkasına attı']]],
['Hedef adama uzun','d','o',[['S',44,30,'uzun oynadı'],['F',50,66,'göğsüyle aldı'],['A',42,74,'yanına gelip araya bıraktı']]],
['Kanada uzun','d','k',[['D',56,42,'başını kaldırdı'],['M',60,48,'uzun oynadı'],['W',15,72,'kanatta göğsüyle aldı'],['A',14,85,'içeri çevirdi']]],
['Uzun top, erken orta','d','kh',[['L',62,30,'uzun oynadı'],['W',16,66,'çizgide aldı'],['M',30,68,'yanına geldi'],['A',15,78,'ortaladı']]],
['Hedef adamın dönüşü','d','g',[['S',44,34,'uzun oynadı'],['X',48,70,'göğsüyle aldı'],['X',46,80,'adamını geçti']]],
/* ---- hızlı hücum ---- */
['Üç dikine pas','k','o',[['q',52,36,'topu kaptırdı'],['S',52,36,'topu kazandı'],['N',48,54,'ilk pasla aldı'],['A',50,72,'koşu yoluna bıraktı']]],
['Bekten kontra','k','k',[['w',22,36,'topu kaptırdı'],['B',22,36,'ayağından aldı'],['W',15,56,'çizgi boyunca ilerledi'],['A',14,84,'içeri çevirdi']]],
['Üçe üç','k','',[['q',40,44,'topu kaptırdı'],['M',40,44,'arkadan gelip kazandı'],['V',80,60,'boş kanada koştu'],['F',54,70,'savunmayı üstüne çekti'],['A',32,77,'son pası verdi']]],
['Hücumda kaptırılan top','n','',[['q',52,24,'rakip yüklenirken pası kesildi'],['D',52,24,'araya girdi'],['N',56,42,'boş orta sahada ilerledi'],['V',78,62,'boş kanada koştu'],['A',60,77,'son pası verdi']]],
['Açıkta yakalanan savunma','n','g',[['z',56,17,'kalabalıkta kaldı'],['S',55,16,'topu söktü'],['M',44,34,'hemen ileri oynadı'],['X',42,56,'boş alanda topla buluştu'],['X',45,76,'kaleye yöneldi']]],
['Boş kanattan dönüş','n','k',[['w',82,26,'ortası savunmada kaldı'],['C',80,24,'topu aldı'],['M',52,40,'başını kaldırdı'],['W',20,62,'boş kanada koştu'],['A',16,84,'içeri çevirdi']]],
['İki pasla kaleye','k','',[['q',46,34,'topu kaptırdı'],['D',46,34,'araya girdi'],['M',40,50,'ileri döndü'],['A',28,72,'son pası verdi']]],
['Kanattan kontra','k','k',[['q',58,38,'topu kaptırdı'],['M',58,38,'ayağından aldı'],['N',50,54,'hızla ileri taşıdı'],['A',18,70,'boş koridora girdi'],['A',15,86,'içeri çevirdi']]],
['Üçe iki','k','o',[['q',54,40,'topu kaptırdı'],['D',54,40,'kazandı'],['V',80,60,'boşluğa koştu'],['A',54,74,'tam zamanında bıraktı']]],
['Tek başına kontra','k','g',[['q',44,42,'topu kaptırdı'],['X',44,42,'topu kaptı'],['X',46,58,'hızla ileri taşıdı'],['X',47,74,'adamını geçti']]],
['Kaleciden hızlı çıkış','i','',[['v',78,20,'rakip atakta, ortaladı'],['K',50,7,'ortayı havada aldı'],['B',16,30,'hemen ileri çıktı'],['M',32,50,'baskısız aldı'],['A',28,73,'son pası verdi']]],
['Arkaya koşu','k','a',[['D',48,40,'topu kazandı'],['M',42,47,'başını kaldırdı'],['A',40,54,'savunmanın arkasına attı']]],
['Dikine pas','y','a',[['S',42,38,'oyunu kurdu'],['D',52,46,'topu çevirdi'],['N',60,52,'pası aldı'],['M',42,50,'yana çevirdi'],['A',46,57,'araya pas attı']]],
/* ---- önde baskı ---- */
['Ön liberoya baskı','p','',[['r',44,88,'baskı altında kaldı'],['q',50,76,'topu kaptırdı'],['F',50,76,'önde kaptı'],['A',40,82,'son pası verdi']]],
['İçeri dönen beke baskı','p','g',[['r',22,82,'içeri dönmek istedi'],['X',22,82,'topu kaptı'],['X',36,86,'kaleye yöneldi']]],
['Stoperden çalınan top','p','',[['r',40,82,'topu kaptırdı'],['F',40,82,'baskıyla kazandı'],['A',32,84,'son pası verdi']]],
['Bekte kapan','p','k',[['r',50,86,'baskı altında kaldı'],['r',16,76,'topu kaptırdı'],['W',16,76,'kanatta kaptı'],['A',16,85,'içeri çevirdi']]],
['Orta sahada tuzak','p','o',[['q',52,66,'topu kaptırdı'],['M',52,66,'arkadan gelip kazandı'],['N',62,70,'hemen ileri oynadı'],['A',44,78,'araya bıraktı']]],
['Kısa çıkışa baskı','p','',[['r',60,90,'kısa çıkmak istedi'],['q',48,76,'topu kaptırdı'],['N',48,76,'araya girdi'],['A',38,81,'son pası verdi']]],
['Kenarda sıkıştırma','p','k',[['r',30,88,'baskı altında kaldı'],['r',16,80,'çizgide sıkıştı'],['B',16,80,'ayağından aldı'],['N',32,79,'hemen aldı'],['A',17,87,'içeri çevirdi']]],
['Dönerken kapılan','p','o',[['q',46,76,'dönmek istedi'],['N',46,76,'önde kazandı'],['A',54,81,'son pası verdi']]],
['Kaybedip geri alma','p','',[['M',38,70,'topu aldı'],['N',48,74,'pası aldı'],['q',48,75,'topu kesip aldı'],['D',48,71,'hemen geri kazandı'],['W',22,76,'kanatta boş kaldı'],['A',32,80,'son pası verdi']]],
['Baskıdan tek başına','p','g',[['r',46,80,'topu kaptırdı'],['X',46,80,'baskıyla kazandı'],['X',48,85,'kaleciye yöneldi']]],
/* ---- iki takım da hücum eder ---- */
['Ortadan dönen atak','i','',[['q',58,46,'rakip atakta, topu taşıdı'],['w',86,22,'kanattan ortaladı'],['S',46,10,'kafayla uzaklaştırdı','h'],['D',42,27,'seken topu aldı'],['M',36,48,'hızla ileri taşıdı'],['A',26,74,'son pası verdi']]],
['Gidip gelen top','i','',[['q',50,50,'rakip atakta, topu aldı'],['v',22,34,'kanattan indi'],['B',22,33,'ayağından aldı'],['M',38,46,'ileri döndü'],['q',39,47,'hemen geri kazandı'],['z',52,30,'ceza sahasına yöneldi'],['L',52,29,'araya girdi'],['N',56,50,'boşlukta aldı'],['A',32,75,'son pası verdi']]],
['Ceza sahasından kontra','i','k',[['w',80,36,'rakip atakta, içeri kat etti'],['z',54,20,'ceza sahasında buluştu'],['S',53,19,'topu söküp aldı'],['D',46,34,'topu çıkardı'],['N',40,54,'hızla ileri taşıdı'],['A',15,82,'içeri çevirdi']]],
['Korner sonrası kontra','i','g',[['v',20,12,'rakip atakta, ortaladı'],['L',50,9,'kafayla uzaklaştırdı','h'],['X',52,36,'seken topu aldı'],['X',50,56,'hızla ileri taşıdı'],['X',49,73,'adamını geçti']]],
['Karşılıklı baskı','i','o',[['D',46,46,'topu aldı'],['q',46,47,'baskıyla kazandı'],['z',56,30,'kaleye döndü'],['S',56,29,'topu kesip aldı'],['M',48,44,'pası aldı'],['V',82,62,'kanadı açtı'],['A',54,76,'son pası verdi']]],
['Arkaya atılan cevap','i','a',[['q',56,44,'rakip atakta, topu taşıdı'],['w',80,30,'adamını zorladı'],['C',80,29,'ayağından aldı'],['D',58,40,'topu aldı'],['A',44,50,'savunmanın arkasına attı']]],
/* ---- uzaktan ---- */
['Dönen ortaya vuruş','u','g',[['W',15,80,'ortaladı'],['r',50,89,'kafayla uzaklaştırdı','h'],['X',52,72,'seken topu aldı']]],
['Geriden gelen','u','',[['B',15,66,'topu aldı'],['W',14,76,'çizgide aldı'],['F',44,82,'sırtı dönük aldı'],['A',42,76,'gelene bıraktı']]],
['Yayın üstünden','u','',[['C',84,64,'kanatta topu aldı'],['N',62,69,'içeride aldı'],['D',50,62,'geriden destek verdi'],['M',38,68,'pası aldı'],['A',44,72,'önüne bıraktı']]],
['Oturmuş savunmaya uzaktan','u','g',[['M',36,66,'topu aldı'],['W',14,73,'çizgide aldı'],['N',34,71,'geri aldı'],['D',50,63,'topu çevirdi'],['X',58,72,'boşluğu gördü']]]];
/* sonuçsuz kalan ataklar: bizim gözümüzden, son adım rakibin kesmesi */
const KLS=[
['Geciken son pas','y',[['D',48,55,'topu ayağına aldı'],['M',36,62,'pası aldı'],['W',14,72,'kanatta aldı'],['N',38,73,'içeride buluştu'],['F',52,81,'ceza sahasında topla fazla oyalandı'],['r',52,83,'kesti']]],
['Uzun süren paslaşma','y',[['B',14,58,'topu aldı'],['D',44,56,'topu çevirdi'],['C',85,64,'ters tarafta aldı'],['N',62,69,'pası aldı'],['M',42,70,'boşluk aradı'],['F',48,80,'kötü kontrol etti'],['r',49,82,'kesti']]],
['Ortaya çıkan stoper','y',[['M',42,60,'pası aldı'],['N',58,66,'tek dokunuş oynadı'],['V',84,74,'kanatta aldı'],['V',86,85,'ortaladı'],['r',50,91,'kafayla kesti']]],
['Kalabalığa giriş','y',[['S',42,46,'oyunu kurdu'],['D',52,54,'topu çevirdi'],['N',38,66,'yüzünü kaleye döndü'],['N',45,76,'kalabalığa girdi'],['r',46,78,'kesti']]],
['Kapanmayan kilit','y',[['D',50,56,'topu ayağına aldı'],['C',85,63,'çizgide aldı'],['N',63,67,'içeride aldı'],['M',40,68,'boşluk aradı'],['B',13,70,'genişliği kullandı'],['M',36,73,'yeniden aldı'],['F',50,80,'dar alanda sıkıştı'],['r',51,82,'kesti']]],
['Yarım kalan çıkış','c',[['K',50,9,'kısa başlattı'],['S',36,20,'topu aldı'],['D',48,33,'baskıdan sıyrıldı'],['M',38,48,'ileri döndü'],['V',80,66,'kanatta aldı'],['F',56,78,'topla fazla oyalandı'],['r',56,80,'kesti']]],
['Çıkıp ortaya','c',[['K',50,9,'kısa başlattı'],['L',66,20,'topu aldı'],['C',86,40,'çizgide boş kaldı'],['N',64,58,'içeride aldı'],['W',16,74,'ters kanatta aldı'],['W',14,84,'ortaladı'],['r',50,91,'kafayla kesti']]],
['Yüklenirken açıkta','n',[['N',46,68,'pası aldı'],['F',50,78,'kalabalıkta kaldı'],['r',50,79,'topu kaptı'],['q',56,58,'boş orta sahada ilerledi'],['z',44,34,'kaleye yöneldi'],['S',45,31,'geri koşup kesti']]],
['Ortadan kontraya','n',[['W',16,74,'kanatta aldı'],['W',14,84,'ortaladı'],['r',48,90,'topu aldı'],['v',22,60,'boş kanada çıktı'],['z',50,32,'topu önünde buldu'],['L',52,29,'yetişip kesti']]],
['Çevirirken kayıp','n',[['D',50,58,'topu çevirdi'],['N',62,65,'pası aldı'],['M',42,64,'pası yerini bulmadı'],['q',42,63,'araya girdi'],['z',50,38,'boş alana koştu'],['S',50,35,'geri koşup kesti']]],
['Harcanan baskı topu','p',[['r',42,80,'topu kaptırdı'],['F',42,80,'baskıyla kazandı'],['F',46,84,'aceleci davrandı'],['r',47,86,'kesti']]],
['Baskıdan kötü pas','p',[['q',54,70,'topu kaptırdı'],['M',54,70,'önde kazandı'],['W',24,79,'topu ayağının altında bıraktı'],['r',26,81,'kesti']]],
['Baskıda son adım','p',[['r',20,80,'topu kaptırdı'],['W',20,80,'kanatta kaptı'],['N',38,79,'ceza yayında aldı'],['F',50,87,'dönüp vurmak istedi'],['r',50,89,'son anda kesti']]],
['İki kaleye koşu','i',[['N',46,64,'atağı başlattı'],['F',50,76,'kalabalıkta kaldı'],['r',50,77,'ayağından aldı'],['q',54,56,'karşı atağa çıktı'],['z',46,26,'ceza sahasına yöneldi'],['S',46,25,'topu söküp aldı'],['M',42,46,'yeniden ileri çıktı'],['q',42,47,'kesti']]],
['Sonuçsuz gidip gelme','i',[['w',78,40,'rakip atakta, kanattan geldi'],['w',80,20,'ortaladı'],['L',48,10,'kafayla uzaklaştırdı','h'],['M',44,34,'seken topu aldı'],['V',76,58,'hızla ileri taşıdı'],['F',58,78,'yalnız kaldı'],['r',58,80,'kesti']]],
['Uzun topta takılma','d',[['S',44,32,'uzun oynadı'],['F',52,66,'göğsüyle aldı'],['N',46,70,'dar alanda sıkıştı'],['r',46,72,'kesti']]],
['Uzun topun dönüşü','d',[['K',50,7,'uzun oynadı'],['r',50,50,'kafayla uzaklaştırdı','h'],['M',46,44,'seken topu aldı'],['V',78,62,'kanada açıldı'],['V',82,80,'ortaladı'],['r',50,91,'kafayla kesti']]],
['Bire birde takılan kanat','y',[['D',50,55,'topu aldı'],['M',38,62,'pası aldı'],['W',15,72,'bire birde kaldı'],['W',14,80,'çizgiye indi'],['r',15,81,'kayarak kesti']]],
['Sırtı dönük kaybedilen','y',[['C',85,66,'topu aldı'],['N',62,70,'içeride aldı'],['F',50,79,'sırtı dönük topu sakladı'],['r',50,80,'arkadan uzanıp kesti']]],
['Yetişen orta saha','k',[['q',48,40,'topu kaptırdı'],['M',48,40,'kazandı'],['V',80,60,'boş kanada koştu'],['N',54,74,'son pası bekletti'],['q',54,75,'geri koşup kesti']]],
['Orta saha savaşı','i',[['M',44,52,'topu aldı'],['q',45,53,'ayağından aldı'],['D',45,50,'hemen geri kazandı'],['N',54,62,'pası aldı'],['q',54,64,'kesti']]]];
/* kalıbı kadroya oturtur: her rol, yerine ve mevkisine en uygun oyuncuya gider; aynı oyuncu iki rol almaz */
function klKur(M,i,h,A_,sb,ay){const s=M.s[i],r=M.s[1-i],R={...sb},sab=Object.values(sb).filter(Boolean),al=new Set(sab),J=new Map(),out=[],yr=(T,q,t,y)=>{const k=hkTah(T,q,t?'s':'h',t?2-hkBl(y):hkBl(y));return t?[100-k[0],100-k[1]]:k};
 for(const [rl,x0,y0,yz,bk] of A_){const t=rl===rl.toLowerCase()?1:0,x1=ay?100-x0:x0;let p=R[rl];if(!p||rl==='r'&&J.get('r')&&hkUz(J.get('r'),[x1,y0])>14){const T=t?r:s,w=KLR[rl],kl=rl==='K'||rl==='g',hp=T.xi.filter(q=>!al.has(q)&&kl===(q.s==='GK')),l=kl?hp:hp.filter(q=>(t||w[q.s])&&Math.abs(yr(T,q,t,y0)[0]-x1)<(t?30:25)),ag=q=>{const u=yr(T,q,t,y0);return(w[q.s]||.03)*Math.exp(-hkUz([u[0],(u[1]+y0)/2],[x1,y0])/8)*hkKul(u[0],x1)+1e-9};/* o kulvarda boş oyuncu yoksa son pası verecek ya da bitirecek olan kendisi üstlenir; kimse öbür kanattan gelmez */if(l.length)p=hkAg(h,l,ag);else if(t&&hp.length)p=hp.reduce((a,q)=>ag(q)>ag(a)?q:a);else p=t?null:sab.find(q=>Math.abs(yr(s,q,0,y0)[0]-x1)<22);if(!p)return null;R[rl]=p;al.add(p)}
  /* aynı noktadaki iki adım aynı oynanır: top orada el değiştirir */
  const o=out[out.length-1],ys=o&&Math.hypot(o[6]-x0,o[7]-y0)<4,xk=t||rl==='K'?x1:kis(x1,yr(s,p,0,y0)[0]-21,yr(s,p,0,y0)[0]+21),x=ys?o[2]+(x1-(ay?100-o[6]:o[6])):kis(xk+h()*8-4,x1<20||x1>80?6:14,x1<20||x1>80?94:86),y=ys?o[3]+y0-o[7]:y0<12?y0:kis(y0+h()*5-2.5,6,91);J.set(rl,[x1,y0]);out.push([t,p.i,x,y,`${kisa(p.p)} ${yz}`,bk,x0,y0])}
 return out.map(q=>q.slice(0,5).concat(q[5]||[]))}
/* kaleye yakın ve ortadayken top geriye verilmez: her adım bir sonrakinden ileride olamaz. u son noktanın derinliği */
function klIleri(A,u){for(let j=A.length-1;j>=0;j--){const q=A[j],e=A[j+1],y0=q[3];if(e&&e[0]!==q[0]){if(!q[0])return;/* kapılan top, kapanın yerine göre kayar */if(e.d)q[3]-=e.d;return}if(q[0])return;if(Math.abs(q[2]-50)<26&&q[3]>62&&q[3]>u-.5)q[3]=Math.max(60,u-.5);q.d=y0-q[3];if(Math.abs(q[2]-50)<26)u=q[3];else u=Math.max(u,q[3])}}
/* hangi tür atak: hocanın ayarları payları belirler */
function klTur(M,i,tur){const s=M.s[i],r=M.s[1-i],T=k=>yok(s.tak[k],TAK0[k]),U=k=>yok(r.tak[k],TAK0[k]),hz=tur==='hiz';const g=t=>tcAg(M,i,t);return{y:g('y')*(hz?.25:3.4)*(hkKs(s)?1.4:T('pas')===2?.75:1)*(T('tempo')===0?1.25:1),k:g('k')*(hz?3.2:.5)*(T('kaz')===2||T('oyun')===2?1.5:1),p:g('p')*[.35,.8,1.7][T('pres')]*(U('cik')>1?.5:1),i:1.5*(U('ment')>2?1.3:1),u:.9*[.35,1,2.4][T('uzs')],c:g('y')*(hz?.1:1)*[.5,.9,1.9][U('pres')]*(T('cik')===0?1.4:T('cik')===2?.2:1),n:g('k')*(hz?2:.5)*[.3,.6,1,1.8,3][U('ment')],d:g('k')*(hz?1:.9)*[.12,.45,2.6][T('pas')]*[.5,1,1.9][T('cik')]*[.7,1,1.4][U('hat')]}}
/* kalıbın uzunluğu ve kanadı da hocanın seçimine göre: sabırlı takım uzun kurar, aceleci ve tempolu takım kısa keser, geniş oynayan kenardan gelir */
const klPay=(s,k)=>{const T=q=>yok(s.tak[q],TAK0[q]),u=k[3].length-5.5,kn=k[2].includes('k'),gn=T('oyun')===3?2:T('gen');return Math.exp(u*((T('bit')-1)*.2-(T('tempo')-1)*.13))*(kn?[.6,1,1.6][gn]:k[2].includes('o')?[1.5,1,.7][gn]:1)};
/* şutla biten sahne */
function klHik(M,i,o,h){const s=M.s[i],{x,as,ST,tur}=o;if(ST||o.vr||o.KR||!/acik|hiz/.test(tur)||M.tz&&M.tz.i===i||x.s==='CB'&&!o.kafa||h()>.86)return null;const U_=k=>yok(M.s[1-i].tak[k],TAK0[k]);
 const tx=hkTah(s,as||x,'h',2)[0],kn=Math.abs(tx-50)>20,ay=Math.abs(tx-50)<8?h()<.5:tx>50,W=klTur(M,i,tur),uz=o.xg<.065,
 tk=ay?100-tx:tx,l=KLB.filter(k=>{const c=k[2],ad=k[3].find(q=>q[0]===(as?'A':'X'));if(ad&&Math.abs(ad[1]-tk)>26)return 0;if(!as!==c.includes('g')||!!o.kafa!==c.includes('h')||(k[1]==='u')!==(uz&&!o.kafa)&&k[1]==='u')return 0;if(c.includes('a'))return o.xg>=.07&&/ST|RW|LW|AM/.test(x.s);if(c.includes('k'))return kn||o.kafa;if(c.includes('o'))return!kn;return 1});if(!l.length)return null;
 const n={};for(const k of l)n[k[1]]=(n[k[1]]||0)+1;
 const k=hkAg(h,l,k=>W[k[1]]*klPay(s,k)*(k[1]==='u'?3:1)/Math.sqrt(n[k[1]])*(M.klS===k[0]?.1:1)),A=klKur(M,i,h,k[3],as?{A:as,X:x}:{X:x},ay);if(!A)return null;M.klS=k[0];
 const t=hkTah(s,x,'h',2),g=1-Math.min(1,o.xg/.28),u={y:'Yerleşik hücum',k:'Hızlı hücum',p:'Önde baskı',i:'Karşılıklı ataklar',u:'Yerleşik hücum',c:U_('pres')>1?'Baskıyı aşan çıkış':'Geriden oyun kurma',n:'Kontra atak',d:'Uzun top'}[k[1]];
 if(k[2].includes('a')){const kx=50+(t[0]-50)*.6;A.push([0,x.i,kx,78+h()*4,`${kisa(x.p)} savunmanın arkasına sarktı`]);return{A,V:[50+(kx-50)*(.35+h()*.4),88+h()*3],u:'Arkaya koşu',k:'ark'}}
 const z=A[A.length-1],V=o.kafa?[50+(t[0]-50)*.3,90]:!as?[50+(z[2]-50)*.8,Math.min(91,Math.max(z[3]+2,93-g*17))]:[50+(t[0]-50)*(.35+.4*g),93-g*17];
 /* son pas geriye çok düşmesin */if(as&&!/çevir|geriye/.test(z[4])&&z[3]>V[1]-2)z[3]=V[1]-2;
 klIleri(A,/çevir/.test(z[4])&&Math.abs(z[2]-50)>=26?99:V[1]-1);
 /* birebirde üstün olan oyuncu son pastan önce karşısındakini geçer */
 if(as&&o.es>.03&&h()<.35+o.es*3){const y=A[A.length-2],son=(z[4].match(/(ortaladı|içeri çevirdi|araya bıraktı|son pası verdi)$/)||[])[1];if(y&&son){const e=[0,as.i,kis(z[2]+(z[2]<50?-1:1)*(Math.abs(z[2]-50)<20?4:-3),8,92),Math.max(z[3]-10,!y[0]&&Math.abs(y[2]-50)<26?y[3]+.5:0),`${kisa(as.p)} bire birde kaldı`];if(y[1]===as.i&&!y[0])z[4]=`${kisa(as.p)} adamını geçip ${son}`;else if(z[3]-e[3]>=4){A.splice(A.length-1,0,e);z[4]=`${kisa(as.p)} adamını geçip ${son}`}}}
 return{A,V,u,k:'kal'}}
/* şutsuz biten sahne */
function klBos(M,i,h,ek){const s=M.s[i],W=klTur(M,i,'acik');W.i*=1.6;W.n=[.2,.5,1,2.2,3.6][yok(s.tak.ment,2)]*(yok(s.ger,2)<2?2:1);W.c*=1.3;if(M.tz&&M.tz.i===i||h()<(ek?.1:.25))return null;const k=hkAg(h,KLS,k=>W[k[1]]*(M.klT===k[0]?.1:1)),A=klKur(M,i,h,k[2],{},h()<.5);if(!A)return null;M.klT=k[0];{const B_=A.slice(0,-1);klIleri(B_,99)}return{A,tr:k[1],u:{y:'Yerleşik hücum',p:'Önde baskı',i:'Karşılıklı ataklar',c:yok(M.s[1-i].tak.pres,1)>1?'Baskıyı aşan çıkış':'Geriden oyun kurma',n:'Kontra atak',k:'Hızlı hücum',d:'Uzun top'}[k[1]]}}
