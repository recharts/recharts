import{R as r}from"./iframe-BHLxsErv.js";import{R as c}from"./zIndexSlice-DuDl7J_K.js";import{C as d}from"./ComposedChart-Bf1UyQri.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Do_n5KvN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9_D9oSG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CtwsjVi9.js";import"./index-BjsgDy_G.js";import"./index-D7JqYC0Q.js";import"./RechartsWrapper-DCysvE-S.js";import"./axisSelectors-C11jLlUn.js";import"./viewport-BVg74C6H.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C---9BIn.js";import"./index-BdlNd7s7.js";import"./renderedTicksSlice-BW21iHxV.js";import"./index-BOQmqhVE.js";import"./fillDefinitions-DN6vvyj6.js";import"./CartesianChart-Dy49GS_Z.js";import"./chartDataContext-CwSwdA2l.js";import"./CategoricalChart-rpCNmgFu.js";import"./once-Cymp7K-m.js";import"./Layer-hnLUSUm6.js";import"./dataEntryStyles-sfY_t1NW.js";import"./Label-B_JJDc6x.js";import"./Text-uakaZCNy.js";import"./ZIndexLayer-R7LIoUs5.js";import"./ActivePoints-CPHZ-MO1.js";import"./Dot-BS0umqqY.js";import"./types-CkIphJwW.js";import"./Symbols-DvZe4G0d.js";import"./symbol-DNw_H4SP.js";import"./path-BBMZd4YL.js";import"./activeStyles-KUjTZ6J0.js";import"./useAnimationId-aE4OO7Af.js";import"./SetGraphicalItem-Ct-_mR2V.js";import"./useIsDotOffScreen-X0gmG9Ya.js";import"./zoomAnimationRegistry-eQsvJYuJ.js";import"./ActiveShapeUtils-CaHnkh7P.js";import"./Curve-CEuyBIoi.js";import"./step-C4csAETq.js";import"./useEffectiveDataKey-6EC-OI0a.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
