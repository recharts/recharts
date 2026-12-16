import{R as r}from"./iframe-BIhbIIO3.js";import{R as c}from"./zIndexSlice-K47-P8dZ.js";import{C as d}from"./ComposedChart-CXLfpl9s.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CK6CoTdW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWmQZNrv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B90ydxYX.js";import"./index-C-qtlBRV.js";import"./index-Bdt5goKR.js";import"./RechartsWrapper-Bk4tSFUi.js";import"./axisSelectors-VVXvaH2V.js";import"./polarAxisSelectors-Cfc7Lsrm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-O2M0RtZP.js";import"./index-ARnUtcwK.js";import"./renderedTicksSlice-B6krMquY.js";import"./index-B4iZSpQo.js";import"./fillDefinitions-wWdzyFCn.js";import"./CartesianChart-CxFW__ov.js";import"./chartDataContext-Bj5QoBPw.js";import"./CategoricalChart-Dd9Rh9JI.js";import"./getRadiusAndStrokeWidthFromDot-CZ4oCJc8.js";import"./Layer-Dbsvg8Tr.js";import"./dataEntryStyles--WVJL8K6.js";import"./Label-D3wp83bo.js";import"./Text-DWrrVuzo.js";import"./ZIndexLayer-B_2WS7je.js";import"./ActivePoints-B4s1zadd.js";import"./Dot-BkXMaDyA.js";import"./types-BoCec363.js";import"./activeStyles-DTuJQvym.js";import"./useAnimationId-B5oZ9mXS.js";import"./Symbols-Crdc9ijv.js";import"./symbol-CbNZKr0m.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BKOvnvti.js";import"./ActiveShapeUtils-BBaL-e3p.js";import"./Curve-Cqae-5a2.js";import"./step-BK8iabkU.js";import"./useEffectiveDataKey-D7khUh-T.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
