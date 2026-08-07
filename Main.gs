function buildJimiInvestmentModel() {
  createDashboard();
  fillGrowthSheet();
}

function createDashboard(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  let sh=ss.getSheetByName('Dashboard');
  if(!sh){sh=ss.insertSheet('Dashboard',0);}else{sh.clear();}
  sh.getRange('A1').setValue('Jimi 投資成長模型 v4');
}

function fillGrowthSheet(){
 const ss=SpreadsheetApp.getActiveSpreadsheet();
 let sh=ss.getSheetByName('資產成長');
 if(!sh){sh=ss.insertSheet('資產成長');}else{sh.clear();}
 sh.appendRow(['年度','投入','累積本金']);
 let p=0;
 for(let y=2026;y<=2060;y++){
  let invest=0;
  if(y>2026){const c=(y-2027)%3;invest=c===0?210000:150000;}
  p+=invest;
  sh.appendRow([y,invest,p]);
 }
}
