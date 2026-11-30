import{R as r}from"./iframe-CMoD9lim.js";import{R as c}from"./zIndexSlice-CG49Pjdz.js";import{C as d}from"./ComposedChart-BqXmuVXf.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CusymxuO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yfYxX40z.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-D7K7OKLs.js";import"./index-ff2Z7khU.js";import"./index-BOuJlj_C.js";import"./RechartsWrapper-BlHWXmTO.js";import"./axisSelectors-BqK4FS8e.js";import"./polarAxisSelectors-B_exPFge.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BqW53hk1.js";import"./index-BySAyKyj.js";import"./index-BtZP3qJx.js";import"./renderedTicksSlice-uLqqubYp.js";import"./index-DK32M0Q9.js";import"./fillDefinitions-Bb_xbQv8.js";import"./CartesianChart-D91Tj77U.js";import"./chartDataContext-B7jhRwFH.js";import"./CategoricalChart-GHPHekc5.js";import"./getRadiusAndStrokeWidthFromDot-DEdkGojA.js";import"./Layer-CBqor8LB.js";import"./dataEntryStyles-DGLxxQeu.js";import"./Label-DbUMlf8U.js";import"./Text-BUh1Y8o7.js";import"./ZIndexLayer-B0AaZENQ.js";import"./ActivePoints-CssmXpiX.js";import"./Dot-CUWN0i-F.js";import"./types-CoUzEILh.js";import"./activeStyles-Bp5aHhVG.js";import"./useAnimationId-4IQWKMnC.js";import"./Symbols-B3tfcZWg.js";import"./symbol-1Y5mqw-P.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DxRePB76.js";import"./ActiveShapeUtils-BY6VCKnK.js";import"./Curve-Cm-turVQ.js";import"./step-BQtMLCy4.js";import"./useEffectiveDataKey-B7WkYjY5.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
