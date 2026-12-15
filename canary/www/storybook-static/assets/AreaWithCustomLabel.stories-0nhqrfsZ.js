import{R as r}from"./iframe-DaBEbw1_.js";import{R as c}from"./zIndexSlice-bzVwIklu.js";import{C as d}from"./ComposedChart-BhLtmUPl.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CSLDi9CK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bgd2AX0L.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-n4d9Uqsd.js";import"./index-BiZmm2Y1.js";import"./index-f2BJzloM.js";import"./RechartsWrapper-sYeYUXo2.js";import"./axisSelectors-B1JXGpvH.js";import"./polarAxisSelectors-DaJNCWAd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C39LI1jw.js";import"./index-a5ebXy6N.js";import"./renderedTicksSlice-Cvnb3WRT.js";import"./index-DnVI1-I9.js";import"./fillDefinitions-DIxZ55D5.js";import"./CartesianChart-BV8KwHLT.js";import"./chartDataContext-X-DlcazK.js";import"./CategoricalChart-C2SffQYK.js";import"./getRadiusAndStrokeWidthFromDot-Cu0vNlhC.js";import"./Layer-RDFSuYCX.js";import"./dataEntryStyles-CIMpQ1Us.js";import"./Label-CMuqwkr9.js";import"./Text-CQH0Ck60.js";import"./ZIndexLayer-CAfVkCXZ.js";import"./ActivePoints-BFdXJlEP.js";import"./Dot-1cF6Bx9d.js";import"./types-DxdfV9KU.js";import"./activeStyles-x7tEhHcQ.js";import"./useAnimationId-DY94fO1i.js";import"./Symbols-D8JvqGl0.js";import"./symbol-DMJMCF9K.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C-Ktphp1.js";import"./ActiveShapeUtils-Da_8nJGI.js";import"./Curve-C_xw9hC9.js";import"./step-NiqIamx1.js";import"./useEffectiveDataKey-BSKASNcL.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
