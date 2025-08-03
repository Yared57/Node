const FES=require('fs')
const JJ=FES.readdirSync('C:/Users/Yared/Downloads')
console.log(JJ)
console.log("Sayonara")
const collections=[]
for(let i=0;i<JJ.length;i++){
    let Value1=true
    j=JJ[i].length-1
    while(JJ[i][j]!='.'){
        j-=1
        if(j==0){
            Value1=false
            JJ.splice(i,1)
            break
            
        }
    }
    if(Value1){
    const Extension=JJ[i].slice(j+1)
    collections.push(Extension)
    }
    
    
}
console.log(collections)


const result = {};

for (let i = 0; i < collections.length; i++) {
  result[JJ[i]] = collections[i];
}
for(key in result){
    const Folder=result[key]
    if (!FES.existsSync(`C:/Users/Yared/Downloads/${Folder}`)){
        FES.mkdirSync(`C:/Users/Yared/Downloads/${Folder}`)
        }
        FES.renameSync(`C:/Users/Yared/Downloads/${key}`,`C:/Users/Yared/Downloads/${Folder}/${key}`)

}
