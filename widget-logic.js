window.is_edited = function() { return true; };
window.is_valid = function() { return []; };

// The Stoichmeister Bridge: Only saves ONE string
window.get_contents = function() {
    return document.getElementById('stoich_data_store').value;
};

window.set_contents = function(configString) {
    if (!configString) configString = JSON.stringify({ r: [{d:false,s:'',o:'',t:''}] });
    document.getElementById('stoich_data_store').value = configString;
    renderTable(); 
};

function renderTable() {
    var data = JSON.parse(document.getElementById('stoich_data_store').value).r;
    var html = '';
    data.forEach((row, i) => {
        html += `<tr>
            <td style="text-align:center;">${i+1}</td>
            <td style="text-align:center;"><input type="checkbox" class="ts-ck" data-idx="${i}" ${row.d?'checked':''}></td>
            <td contenteditable="true" class="mask-input" data-field="s" data-idx="${i}">${row.s||''}</td>
            <td contenteditable="true" class="mask-input" data-field="o" data-idx="${i}">${row.o||''}</td>
            <td style="font-size:0.7em; text-align:center;">${row.t||''}</td>
        </tr>`;
    });
    document.getElementById('table_body').innerHTML = html;
}

$(document).ready(function() {
    // Sync data immediately on edit
    $(document).on('input blur', '.mask-input', function() {
        var data = JSON.parse($('#stoich_data_store').val());
        var idx = $(this).data('idx');
        data.r[idx][$(this).data('field')] = $(this).text();
        $('#stoich_data_store').val(JSON.stringify(data));
    });

    $(document).on('change', '.ts-ck', function() {
        var data = JSON.parse($('#stoich_data_store').val());
        var idx = $(this).data('idx');
        data.r[idx].d = this.checked;
        data.r[idx].t = this.checked ? new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : '';
        $('#stoich_data_store').val(JSON.stringify(data));
        renderTable(); 
    });

    $('#add_row_btn').on('click', function() {
        var data = JSON.parse($('#stoich_data_store').val());
        data.r.push({d:false,s:'',o:'',t:''});
        $('#stoich_data_store').val(JSON.stringify(data));
        renderTable();
    });
});
