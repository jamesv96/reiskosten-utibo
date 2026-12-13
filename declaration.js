function declarationRef(){return $('weekDate').value||today()}
function declarationName(){let [year,w]=weekNo(declarationRef()).split('-W');return `Declaratie wk ${w} ${year} James Verlinden`}
function declared(){return entries.find(e=>e.type==='declared'&&e.date===weekStart(declarationRef()))}
function renderDeclaration(){$('declarationState').textContent=declared()?'Handmatig gemarkeerd als gedeclareerd: '+declared().sentAt:(missingDays(declarationRef()).length?'Onvolledig':'Gereed voor declaratie');}
function markDeclared(){let d=weekStart(declarationRef());if(declared()){if(!confirm('Markering verwijderen?'))return;entries=entries.filter(e=>!(e.type==='declared'&&e.date===d));}else{if(!requireComplete()||!confirm('Heb je de declaratie daadwerkelijk verzonden?'))return;entries.push({id:Date.now(),type:'declared',date:d,sentAt:new Date().toLocaleString('nl-NL')});}persist();}
function prepareDeclaration(){if(!requireComplete())return;if(declared()&&!confirm('Deze week is al gemarkeerd als gedeclareerd. Opnieuw voorbereiden?'))return;let w=weekNo(declarationRef()).split('-W')[1];location.href='mailto:luth@utibo.nl?subject='+encodeURIComponent(declarationName())+'&body='+encodeURIComponent('Hoi Henk-Jan,\n\nHierbij mijn declaratie voor week '+w+'.\n\nMet vriendelijke groet,\n\nJames Verlinden');}
renderDeclaration();
