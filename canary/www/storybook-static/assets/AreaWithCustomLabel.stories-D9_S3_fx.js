import{R as r}from"./iframe-DiYKDWsa.js";import{R as c}from"./zIndexSlice-CPNsF5uL.js";import{C as d}from"./ComposedChart-Iel4vY3b.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-ZrsZWX8C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-bxjqET.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B6_b5OLD.js";import"./index-DXLijPjX.js";import"./index-CrLpR6VL.js";import"./RechartsWrapper-Hxcm92As.js";import"./axisSelectors-CGH60tX3.js";import"./polarAxisSelectors-rJXIdn4O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Z74IntVz.js";import"./index-BiYQhqPj.js";import"./renderedTicksSlice-zyC3cLOb.js";import"./index-gSgK5ZEw.js";import"./fillDefinitions-B24oltNW.js";import"./CartesianChart-BXZCnTYp.js";import"./chartDataContext-CNhBvr5P.js";import"./CategoricalChart-HUaxEgfV.js";import"./useIsDotOffScreen-Dm9JVCIa.js";import"./dataEntryStyles-Dfar-6Qn.js";import"./Label-Ba7k4_NQ.js";import"./Text-B5bZl3xM.js";import"./ZIndexLayer-D3gK84VN.js";import"./Layer-BUoLrl7M.js";import"./ActivePoints-BX4V5QfK.js";import"./Dot-C__6zPsY.js";import"./types-BiZ7AU0l.js";import"./Symbols-DUe2krQt.js";import"./symbol-egHDLnx0.js";import"./path-BBMZd4YL.js";import"./activeStyles-CI1XEyuv.js";import"./useAnimationId-CwT-r0dI.js";import"./SetGraphicalItem-7wuEt-4n.js";import"./ActiveShapeUtils-BJYmbgSV.js";import"./Curve-Dz8vUehM.js";import"./step-BoIpFJzU.js";import"./useEffectiveDataKey-BRgcldWM.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
