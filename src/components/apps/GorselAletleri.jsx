import React from 'react';
import ImageGeneratorBase from './ImageGeneratorBase';

export const MansetResmi = (props) => (
  <ImageGeneratorBase 
    {...props} 
    type="Manşet Resmi" 
    aspect="16:9"
    instruction="Haber manşeti için foto muhabir stili (photojournalism), son derece profesyonel, dramatik kompozisyon ve etkili ışıklandırma ile oluşturulmuş editöryel kapak fotoğrafı." 
  />
);

export const CokluKare = (props) => (
  <ImageGeneratorBase 
    {...props} 
    type="Çoklu Kare Görseli (Multishot)" 
    aspect="16:9"
    instruction="Aynı objeyi/karakteri (character sheet/multishot split screen) 4 farklı kamera açısından (ön, yan, arka, izometrik veya yakın çekim) aynı çerçeveye (grid) bölen konsept tasarım stili." 
  />
);

export const CiltPro = (props) => (
  <ImageGeneratorBase 
    {...props} 
    type="Cilt ve Portre İyileştirici" 
    aspect="3:4"
    instruction="Yüksek kaliteli, dergi kapağı kalitesinde stüdyo aydınlatması, son derece detaylı (high fashion), mükemmel ve pürüzsüz ten dokusuyla çekilmiş ultra gerçekçi (8k, photorealistic) yakın çekim moda portresi." 
  />
);

export const SosyalMedyaGorseli = (props) => (
  <ImageGeneratorBase 
    {...props} 
    type="Sosyal Medya Şablonu" 
    aspect="1:1"
    instruction="Instagram ve Twitter ortamı için optimize edilmiş, sosyal medyada dikkat çekmek üzere tasarlanmış, çok canlı renkli, pop estetiğinde, trendy ve modern 3D illüstrasyon veya fotoğraf." 
  />
);

export const InfografikTasarimi = (props) => (
  <ImageGeneratorBase 
    {...props} 
    type="İnfografik Tasarımı" 
    aspect="3:4"
    instruction="Çok profesyonel vektörel grafik (vector graphics), modern veri görselleştirme (data visualization) konseptli illüstrasyon. Temiz ve düz arka plan, minimal ancak bilgilendirici dijital çizim." 
  />
);

export const StoryboardTasarimi = (props) => (
  <ImageGeneratorBase 
    {...props} 
    type="Hikaye Panosu (Storyboard)" 
    aspect="16:9"
    instruction="Bir film sahnesinin storyboard çizimi. Mürekkepli veya kurşun kalemle çizilmiş monokrom kaba taslak stili (concept sketch), sinematik kompozisyonla çizgi roman paneli (comic book panel)." 
  />
);

export const StilTransferi = (props) => (
  <ImageGeneratorBase 
    {...props} 
    type="Sanatsal Stil Aktarımı" 
    aspect="1:1"
    instruction="Belirtilen unsuru muazzam bir sanatsal vizyonla harmanla. Fırça darbeleri belirgin bir yağlı boya tablosu, sürrealizm veya ünlü sanat akımlarının epik, soyut veya klasik uyarlaması stili (fine art masterpiece)." 
  />
);

export const UrunCekimi = (props) => (
  <ImageGeneratorBase 
    {...props} 
    type="Ürün Sergileme Görseli" 
    aspect="1:1"
    instruction="E-ticaret veya üst düzey reklam kampanyası için, temiz arka planlı (minimalist), sinematik reklam stüdyosu ışıklı (commercial product photography), 8k macro lens mükemmel ürün fotoğrafı." 
  />
);
