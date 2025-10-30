document.getElementById("UpExcel").onchange = function(event){
    var fildata=event.target.files[0];
    //console.log(fildata);

    if(fildata){
        var fileReader= new FileReader();
        fileReader.readAsBinaryString(fildata);

        fileReader.onload = function (event){
           // console.log(event.target.result);
            var xlData=event.target.result;
            var showData=XLSX.read(xlData,{type:"binary"});
            console.log(showData);
            showData.SheetNames.forEach( sheet=>{
            var rowData = XLSX.utils.sheet_to_row_object_array(showData.Sheets[sheet]);
            console.log(rowData);
           document.getElementById('ShowJSON').value = JSON.stringify(rowData,null,2);
        });
        }
        
    }
    
}
//console.log(XLSX);
document.getElementById('downJSON').onclick=function(){
    var ShowJSON = document.getElementById('ShowJSON').value;
    DownloadJSONData(ShowJSON,'excel_to_json')
}

function DownloadJSONData(str,filename){
    var dataStr = "data:text/json;charset=utf-8" + encodeURIComponent(str);
    var anchor = document.createElement('a');
    anchor.setAttribute('href',dataStr);
    anchor.setAttribute('download',filename+'.json');
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

}