import{R as r}from"./iframe-z-N5FoTh.js";import{R as c}from"./zIndexSlice-C01ufXbS.js";import{C as d}from"./ComposedChart-dUjbhBHE.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-uBo1aN42.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cxar2PrJ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C2bbwy96.js";import"./index-uluSU5qz.js";import"./index-xznGYiZW.js";import"./RechartsWrapper-BMOsw3sA.js";import"./axisSelectors-Bcy7yY99.js";import"./viewport-CJxG_eJ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D7S2SSTY.js";import"./index-daAmCX3d.js";import"./renderedTicksSlice-Db6KQLyb.js";import"./index-MlA4Cygu.js";import"./fillDefinitions-lvOx3vCk.js";import"./CartesianChart-rDCX1P23.js";import"./chartDataContext-DijUh24x.js";import"./CategoricalChart-iXtuf1N1.js";import"./once-Cymp7K-m.js";import"./Layer-CIpNfUEi.js";import"./dataEntryStyles-BzgRpWJx.js";import"./Label-D0imgaHU.js";import"./Text-QVoGuFaE.js";import"./ZIndexLayer-BO0QbjDj.js";import"./ActivePoints-cNW3_IiF.js";import"./Dot-DQTzBgg2.js";import"./types-Cj_bNAEi.js";import"./Symbols-BLfSDU5U.js";import"./symbol-CFBz9_fI.js";import"./path-BBMZd4YL.js";import"./activeStyles-B6VM__F-.js";import"./useAnimationId-C5dYQlM4.js";import"./SetGraphicalItem-DlkcxE41.js";import"./useIsDotOffScreen-CdUbKNc-.js";import"./zoomAnimationRegistry-BOsEYKF_.js";import"./ActiveShapeUtils-DMrd_lC8.js";import"./Curve-CsUGq8km.js";import"./step-COIDW1W6.js";import"./useEffectiveDataKey-XdPiB0hJ.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
