$(document).ready(function() {
    // Menampilkan atau menyembunyikan input berdasarkan pilihan bangun datar
    $('#shape').on('change', function() {
        var selectedShape = $(this).val();
        $('.input-group').addClass('hidden');
        $('#' + selectedShape + '-inputs').removeClass('hidden');
        $('#result').text(''); // Mengosongkan hasil saat pilihan berubah
    });

    // Menangani klik tombol "Hitung Luas"
    $('#calculate-btn').on('click', function() {
        var selectedShape = $('#shape').val();
        var result;

        if (selectedShape === 'square') {
            var side = parseFloat($('#square-side').val());
            if (!isNaN(side) && side > 0) {
                result = side * side;
                $('#result').text('Luas Persegi: ' + result.toFixed(2));
            } else {
                $('#result').text('Mohon masukkan sisi yang valid.');
            }
        } else if (selectedShape === 'triangle') {
            var base = parseFloat($('#triangle-base').val());
            var height = parseFloat($('#triangle-height').val());
            if (!isNaN(base) && base > 0 && !isNaN(height) && height > 0) {
                result = 0.5 * base * height;
                $('#result').text('Luas Segitiga: ' + result.toFixed(2));
            } else {
                $('#result').text('Mohon masukkan alas dan tinggi yang valid.');
            }
        }
    });
});