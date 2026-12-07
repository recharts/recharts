import{R as r}from"./iframe-BBMn1sxJ.js";import{R as c}from"./zIndexSlice-BsYm3ca8.js";import{C as d}from"./ComposedChart-CI6aQ44V.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-B9OwgtVG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1RmXFzF.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CazJxYIw.js";import"./index-DCXpTumE.js";import"./index-CmARLYLX.js";import"./RechartsWrapper-BsZdc5Cy.js";import"./axisSelectors-DK-i1GTJ.js";import"./polarAxisSelectors-BZAPUgQG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2-3Q3Bt.js";import"./index-Cu_yUqPy.js";import"./index-BhEOFIYq.js";import"./renderedTicksSlice-C9sIDMrY.js";import"./index-BqcaAYTD.js";import"./fillDefinitions-CTa9QSD1.js";import"./CartesianChart-CE8V7v6N.js";import"./chartDataContext-BEM04aSA.js";import"./CategoricalChart-bIOYmOUA.js";import"./getRadiusAndStrokeWidthFromDot-CtnWAUZ-.js";import"./Layer-Bky8oXn0.js";import"./dataEntryStyles-C7d4Ga8I.js";import"./Label-kOCJotbI.js";import"./Text-Cz9n4Zt4.js";import"./ZIndexLayer-CxD8YhiQ.js";import"./ActivePoints--plJf-15.js";import"./Dot-Ceklb5fv.js";import"./types-B1lFUxwx.js";import"./activeStyles-CkmBcNQE.js";import"./useAnimationId-DEBmBj8j.js";import"./Symbols-WtmLs2-E.js";import"./symbol-Clh_7XbM.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DiduNBlw.js";import"./ActiveShapeUtils-EKLN1X_D.js";import"./Curve-Dmmo_wNe.js";import"./step-Dw86NFZ0.js";import"./useZoomAwareAnimation-DmKgQHqK.js";import"./useEffectiveDataKey-C1Ryc0Zq.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
