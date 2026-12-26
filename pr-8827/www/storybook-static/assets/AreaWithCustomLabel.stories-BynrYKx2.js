import{R as r}from"./iframe-DmYo39JO.js";import{R as c}from"./zIndexSlice-D7syRru4.js";import{C as d}from"./ComposedChart-Cc-6wrVX.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-pID3T7D9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsypGlEG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-0ecgrPar.js";import"./index-B0RsrL33.js";import"./index-CmK3nMU-.js";import"./RechartsWrapper-D8yWmEQv.js";import"./axisSelectors-Dr4PZyqv.js";import"./polarAxisSelectors-CcZoeIfU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Cst1av9r.js";import"./index-be1_5ROi.js";import"./renderedTicksSlice-BvlTPc7F.js";import"./index--nTNRQhH.js";import"./fillDefinitions-CR7kGSJ3.js";import"./CartesianChart-DN-ZmFVq.js";import"./chartDataContext-Xe4uQK0T.js";import"./CategoricalChart-Cje0VtHW.js";import"./once-Cymp7K-m.js";import"./Layer-BmaQEn9w.js";import"./dataEntryStyles-UuwguCF1.js";import"./Label-WjQJDw3l.js";import"./Text-2aEYWJLL.js";import"./ZIndexLayer-C0LXS0id.js";import"./ActivePoints-BSJqqF9-.js";import"./Dot-CNwF7Jma.js";import"./types-C9e7SkeD.js";import"./Symbols-CH6q0IRX.js";import"./symbol-cyTzpLhE.js";import"./path-BBMZd4YL.js";import"./activeStyles-_BUiwJNo.js";import"./useAnimationId-BrM7ORE5.js";import"./SetGraphicalItem-B7r4SWHu.js";import"./useIsDotOffScreen-BkbTCJ8f.js";import"./zoomAnimationRegistry-Cy6zrXMx.js";import"./ActiveShapeUtils-BK1XwUN8.js";import"./Curve-4iUrLiEH.js";import"./step-C_Ro7-cy.js";import"./useEffectiveDataKey-CGpmi_-N.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
