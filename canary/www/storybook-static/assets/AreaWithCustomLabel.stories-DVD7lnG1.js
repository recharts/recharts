import{R as r}from"./iframe-CQXXqzwa.js";import{R as c}from"./zIndexSlice-lnzk1ILe.js";import{C as d}from"./ComposedChart-CfHZCrT8.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BDtF-czG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-q0SdDpEG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BNT7c9Gq.js";import"./index-DTvHnkQt.js";import"./index-CcbzFK7-.js";import"./RechartsWrapper-CMiHM1dI.js";import"./axisSelectors-C-nXOSPu.js";import"./viewport-BTG_4YTE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-_jjfwnIf.js";import"./index-BvtCuH3q.js";import"./renderedTicksSlice-SKAV8i-0.js";import"./index-BALLTw0C.js";import"./fillDefinitions-BdvR8DCG.js";import"./CartesianChart-B0M7jLkX.js";import"./chartDataContext-_8IsapUA.js";import"./CategoricalChart-BFn3iog1.js";import"./once-Cymp7K-m.js";import"./Layer-DZvqIsgN.js";import"./dataEntryStyles-BfNWHOC_.js";import"./Label-BzqK2Dyb.js";import"./Text-DsTu2oSJ.js";import"./ZIndexLayer-CEhMjBSf.js";import"./ActivePoints-Cik-xDY8.js";import"./Dot-CdFgvBZi.js";import"./types-D1mAjIQv.js";import"./Symbols-CXnjCosP.js";import"./symbol-B_4zssf9.js";import"./path-BBMZd4YL.js";import"./activeStyles-BvNIwNmA.js";import"./useAnimationId-BMFN-XA3.js";import"./SetGraphicalItem-Fc5D5hwr.js";import"./useIsDotOffScreen-DMSHIvlh.js";import"./zoomAnimationRegistry-CU_ZecTS.js";import"./ActiveShapeUtils-e2SovjuO.js";import"./Curve-G_CsdYUb.js";import"./step-CfNpsxTC.js";import"./useEffectiveDataKey-C7JyPgsU.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
