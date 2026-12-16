<?php

namespace App\Services;

class ProvinceExtractor
{
    /** @var array<string, list<string>> */
    private const PROVINCE_ALIASES = [
        'Aceh' => ['Aceh', 'Nanggroe Aceh Darussalam', 'NAD'],
        'Sumatera Utara' => ['Sumatera Utara', 'Sumatra Utara', 'Sumut'],
        'Sumatera Barat' => ['Sumatera Barat', 'Sumatra Barat', 'Sumbar'],
        'Riau' => ['Riau'],
        'Kepulauan Riau' => ['Kepulauan Riau', 'Kep. Riau', 'Kepri'],
        'Jambi' => ['Jambi'],
        'Sumatera Selatan' => ['Sumatera Selatan', 'Sumatra Selatan', 'Sumsel'],
        'Bengkulu' => ['Bengkulu'],
        'Lampung' => ['Lampung'],
        'Kepulauan Bangka Belitung' => ['Kepulauan Bangka Belitung', 'Bangka Belitung', 'Babel'],
        'DKI Jakarta' => ['DKI Jakarta', 'Daerah Khusus Ibukota Jakarta', 'DKI', 'Jakarta'],
        'Banten' => ['Banten'],
        'Jawa Barat' => ['Jawa Barat', 'Jabar'],
        'Jawa Tengah' => ['Jawa Tengah', 'Jateng'],
        'DI Yogyakarta' => ['DI Yogyakarta', 'Daerah Istimewa Yogyakarta', 'D.I. Yogyakarta', 'DIY', 'Yogyakarta'],
        'Jawa Timur' => ['Jawa Timur', 'Jatim'],
        'Bali' => ['Bali'],
        'Nusa Tenggara Barat' => ['Nusa Tenggara Barat', 'NTB'],
        'Nusa Tenggara Timur' => ['Nusa Tenggara Timur', 'NTT'],
        'Kalimantan Barat' => ['Kalimantan Barat', 'Kalbar'],
        'Kalimantan Tengah' => ['Kalimantan Tengah', 'Kalteng'],
        'Kalimantan Selatan' => ['Kalimantan Selatan', 'Kalsel'],
        'Kalimantan Timur' => ['Kalimantan Timur', 'Kaltim'],
        'Kalimantan Utara' => ['Kalimantan Utara', 'Kaltara'],
        'Sulawesi Utara' => ['Sulawesi Utara', 'Sulut'],
        'Gorontalo' => ['Gorontalo'],
        'Sulawesi Tengah' => ['Sulawesi Tengah', 'Sulteng'],
        'Sulawesi Barat' => ['Sulawesi Barat', 'Sulbar'],
        'Sulawesi Selatan' => ['Sulawesi Selatan', 'Sulsel'],
        'Sulawesi Tenggara' => ['Sulawesi Tenggara', 'Sultra'],
        'Maluku' => ['Maluku'],
        'Maluku Utara' => ['Maluku Utara', 'Malut'],
        'Papua Barat' => ['Papua Barat'],
        'Papua Barat Daya' => ['Papua Barat Daya'],
        'Papua Tengah' => ['Papua Tengah'],
        'Papua Pegunungan' => ['Papua Pegunungan'],
        'Papua Selatan' => ['Papua Selatan'],
        'Papua' => ['Papua'],
    ];

    /** @var array<string, list<string>> */
    private const CITY_ALIASES = [
        'Aceh' => ['Banda Aceh', 'Lhokseumawe', 'Langsa', 'Meulaboh', 'Sabang'],
        'Sumatera Utara' => ['Medan', 'Binjai', 'Pematangsiantar', 'Tebing Tinggi', 'Kisaran', 'Rantauprapat', 'Padang Sidempuan', 'Gunungsitoli'],
        'Sumatera Barat' => ['Padang', 'Bukittinggi', 'Payakumbuh', 'Pariaman', 'Solok', 'Sawahlunto', 'Batusangkar', 'Lubuk Basung'],
        'Riau' => ['Pekanbaru', 'Dumai', 'Bangkinang', 'Tembilahan', 'Rengat', 'Siak Sri Indrapura'],
        'Kepulauan Riau' => ['Batam', 'Tanjung Pinang', 'Tanjungpinang', 'Bintan', 'Karimun', 'Natuna', 'Anambas'],
        'Jambi' => ['Kota Jambi', 'Sungai Penuh', 'Muara Bungo', 'Bangko', 'Kuala Tungkal'],
        'Sumatera Selatan' => ['Palembang', 'Lubuklinggau', 'Prabumulih', 'Pagar Alam', 'Kayu Agung', 'Muara Enim', 'Lahat'],
        'Bengkulu' => ['Kota Bengkulu', 'Curup', 'Manna', 'Arga Makmur', 'Mukomuko'],
        'Lampung' => ['Bandar Lampung', 'Metro', 'Kotabumi', 'Kalianda', 'Pringsewu', 'Liwa'],
        'Kepulauan Bangka Belitung' => ['Pangkal Pinang', 'Pangkalpinang', 'Tanjung Pandan', 'Tanjungpandan', 'Manggar', 'Koba'],
        'Banten' => ['Serang', 'Cilegon', 'Tangerang', 'Tangerang Selatan', 'Tangsel', 'Pandeglang', 'Rangkasbitung', 'Lebak'],
        'DKI Jakarta' => ['Jakarta', 'Jakarta Pusat', 'Jakarta Utara', 'Jakarta Barat', 'Jakarta Selatan', 'Jakarta Timur', 'Kepulauan Seribu'],
        'Jawa Barat' => ['Bandung', 'Bekasi', 'Bogor', 'Depok', 'Cimahi', 'Sukabumi', 'Cirebon', 'Tasikmalaya', 'Banjar', 'Garut', 'Karawang', 'Purwakarta', 'Subang', 'Cianjur', 'Sumedang', 'Majalengka', 'Kuningan', 'Indramayu', 'Pangandaran'],
        'Jawa Tengah' => ['Semarang', 'Surakarta', 'Solo', 'Salatiga', 'Magelang', 'Pekalongan', 'Tegal', 'Kudus', 'Cilacap', 'Purwokerto', 'Banyumas', 'Pati', 'Jepara', 'Kebumen', 'Klaten', 'Wonogiri', 'Wonosobo', 'Rembang', 'Brebes'],
        'DI Yogyakarta' => ['Yogyakarta', 'Jogja', 'Sleman', 'Bantul', 'Wates', 'Wonosari', 'Gunungkidul', 'Kulon Progo'],
        'Jawa Timur' => ['Surabaya', 'Malang', 'Batu', 'Kediri', 'Blitar', 'Madiun', 'Mojokerto', 'Pasuruan', 'Probolinggo', 'Jember', 'Banyuwangi', 'Sidoarjo', 'Gresik', 'Lamongan', 'Tuban', 'Bojonegoro', 'Ponorogo', 'Tulungagung', 'Jombang', 'Nganjuk', 'Pamekasan', 'Sumenep'],
        'Bali' => ['Denpasar', 'Singaraja', 'Tabanan', 'Gianyar', 'Ubud', 'Bangli', 'Klungkung', 'Amlapura', 'Negara'],
        'Nusa Tenggara Barat' => ['Mataram', 'Bima', 'Kota Bima', 'Praya', 'Selong', 'Taliwang'],
        'Nusa Tenggara Timur' => ['Kupang', 'Ende', 'Maumere', 'Labuan Bajo', 'Ruteng', 'Waingapu', 'Atambua', 'Kefamenanu', 'Kalabahi'],
        'Kalimantan Barat' => ['Pontianak', 'Singkawang', 'Ketapang', 'Sintang', 'Sambas', 'Putussibau', 'Mempawah'],
        'Kalimantan Tengah' => ['Palangka Raya', 'Palangkaraya', 'Sampit', 'Pangkalan Bun', 'Kasongan', 'Muara Teweh', 'Kuala Kapuas'],
        'Kalimantan Selatan' => ['Banjarmasin', 'Banjarbaru', 'Martapura', 'Kandangan', 'Barabai', 'Kotabaru', 'Amuntai'],
        'Kalimantan Timur' => ['Samarinda', 'Balikpapan', 'Bontang', 'Tenggarong', 'Sangatta', 'Tanah Grogot'],
        'Kalimantan Utara' => ['Tarakan', 'Tanjung Selor', 'Nunukan', 'Malinau', 'Tideng Pale'],
        'Sulawesi Utara' => ['Manado', 'Bitung', 'Tomohon', 'Kotamobagu', 'Airmadidi', 'Tondano'],
        'Gorontalo' => ['Kota Gorontalo', 'Limboto', 'Marisa', 'Tilamuta'],
        'Sulawesi Tengah' => ['Palu', 'Poso', 'Luwuk', 'Tolitoli', 'Donggala', 'Morowali', 'Parigi'],
        'Sulawesi Barat' => ['Mamuju', 'Majene', 'Polewali', 'Polewali Mandar', 'Mamasa', 'Pasangkayu'],
        'Sulawesi Selatan' => ['Makassar', 'Parepare', 'Palopo', 'Watampone', 'Bone', 'Bulukumba', 'Sengkang', 'Selayar', 'Maros', 'Pangkajene'],
        'Sulawesi Tenggara' => ['Kendari', 'Bau-Bau', 'Baubau', 'Kolaka', 'Raha', 'Unaaha', 'Wangi-Wangi'],
        'Maluku' => ['Ambon', 'Tual', 'Masohi', 'Namlea', 'Saumlaki', 'Dobo'],
        'Maluku Utara' => ['Ternate', 'Tidore', 'Sofifi', 'Tobelo', 'Labuha', 'Sanana'],
        'Papua Barat' => ['Manokwari', 'Bintuni', 'Ransiki', 'Fakfak', 'Kaimana'],
        'Papua Barat Daya' => ['Sorong', 'Aimas', 'Teminabuan', 'Waisai'],
        'Papua Tengah' => ['Nabire', 'Timika', 'Enarotali', 'Mulia'],
        'Papua Pegunungan' => ['Wamena', 'Oksibil', 'Dekai', 'Karubaga'],
        'Papua Selatan' => ['Merauke', 'Tanah Merah', 'Agats', 'Kepi'],
        'Papua' => ['Jayapura', 'Sentani', 'Biak', 'Serui', 'Sarmi', 'Waropen'],
    ];

    /** @var array<string, string>|null */
    private static ?array $postalCodeProvinces = null;

    public function extract(?string $address): ?string
    {
        if ($address === null || trim($address) === '') {
            return null;
        }

        $normalizedAddress = $this->normalize($address);

        $provinceAliases = [];
        foreach (self::PROVINCE_ALIASES as $province => $aliases) {
            foreach ($aliases as $alias) {
                $provinceAliases[$alias] = $province;
            }
        }

        $province = $this->matchAlias($normalizedAddress, $provinceAliases);
        if ($province !== null) {
            return $province;
        }

        $cityAliases = [];
        foreach (self::CITY_ALIASES as $province => $cities) {
            foreach ($cities as $city) {
                $cityAliases[$city] = $province;
            }
        }

        $province = $this->matchAlias($normalizedAddress, $cityAliases);
        if ($province !== null) {
            return $province;
        }

        preg_match_all('/(?<!\d)\d{5}(?!\d)/', $address, $postalCodes);
        foreach ($postalCodes[0] as $postalCode) {
            $province = $this->postalCodeProvinces()[$postalCode] ?? null;
            if ($province !== null) {
                return $this->canonicalProvince($province);
            }
        }

        return null;
    }

    /** @param array<string, string> $aliases */
    private function matchAlias(string $normalizedAddress, array $aliases): ?string
    {
        uksort($aliases, static fn (string $left, string $right): int => mb_strlen($right) <=> mb_strlen($left));

        foreach ($aliases as $alias => $province) {
            $normalizedAlias = $this->normalize($alias);
            $pattern = '/(?<![\p{L}\p{N}])'.preg_quote($normalizedAlias, '/').'(?![\p{L}\p{N}])/u';

            if (preg_match($pattern, $normalizedAddress) === 1) {
                return $province;
            }
        }

        return null;
    }

    private function canonicalProvince(string $province): string
    {
        $normalizedProvince = $this->normalize($province);

        foreach (self::PROVINCE_ALIASES as $canonical => $aliases) {
            foreach ([$canonical, ...$aliases] as $alias) {
                if ($normalizedProvince === $this->normalize($alias)) {
                    return $canonical;
                }
            }
        }

        return $province;
    }

    private function normalize(string $value): string
    {
        $value = mb_strtolower($value, 'UTF-8');
        $value = (string) preg_replace('/[^\p{L}\p{N}]+/u', ' ', $value);

        return trim((string) preg_replace('/\s+/u', ' ', $value));
    }

    /** @return array<string, string> */
    private function postalCodeProvinces(): array
    {
        if (self::$postalCodeProvinces === null) {
            self::$postalCodeProvinces = is_file(__DIR__.'/indonesia-postal-provinces.php')
                ? require __DIR__.'/indonesia-postal-provinces.php'
                : [];
        }

        return self::$postalCodeProvinces;
    }
}
