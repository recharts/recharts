import{R as r}from"./iframe-CE30wJkH.js";import{R as c}from"./zIndexSlice-CuoRFupd.js";import{C as d}from"./ComposedChart-C2eieBCO.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DF_mVoox.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qTH-B0FL.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B2dMqkwe.js";import"./index-np7ec9ju.js";import"./index-B73d7Wj-.js";import"./RechartsWrapper-Y5_v8o-6.js";import"./axisSelectors-Cx7lOYIG.js";import"./viewport-DQWU9V8a.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DLGM_gSZ.js";import"./index--Yj5DNTS.js";import"./renderedTicksSlice-BWWWEA0b.js";import"./index-DandOPiY.js";import"./fillDefinitions-DlaXsMHM.js";import"./CartesianChart-DzY6zlLF.js";import"./chartDataContext-XJoGnfiO.js";import"./CategoricalChart-DfTtwx5j.js";import"./once-Cymp7K-m.js";import"./Layer-BhrmgyQm.js";import"./dataEntryStyles-C0yoUv24.js";import"./Label-Dluf6l4j.js";import"./Text-hbQ1VhZ5.js";import"./ZIndexLayer-PUvnz1eC.js";import"./ActivePoints-TsXLBYdZ.js";import"./Dot-Dv1IfH8l.js";import"./types-cMXtuxtn.js";import"./Symbols-Mfjcyrc2.js";import"./symbol-DBs44IHy.js";import"./path-BBMZd4YL.js";import"./activeStyles-D8o_A5o8.js";import"./useAnimationId-lZQrHqcO.js";import"./SetGraphicalItem-Ds5jCRUz.js";import"./useIsDotOffScreen-W8rs5cC8.js";import"./zoomAnimationRegistry-DmndC3QA.js";import"./ActiveShapeUtils-BIv2KQd5.js";import"./Curve-DsQuXdIw.js";import"./step-BMAIcd8O.js";import"./useEffectiveDataKey-BP8LuezO.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
