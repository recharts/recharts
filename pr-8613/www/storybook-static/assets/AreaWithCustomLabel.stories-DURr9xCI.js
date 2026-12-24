import{R as r}from"./iframe-BrwD7VL1.js";import{R as c}from"./zIndexSlice-Dkz3RPra.js";import{C as d}from"./ComposedChart-DtLkBira.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C3cKlF8w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyQuPILk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BpJZFBiT.js";import"./index-DIgbYwKr.js";import"./index-Bkqy16mo.js";import"./RechartsWrapper-DGJ02D2k.js";import"./axisSelectors-Cpa_5CxL.js";import"./polarAxisSelectors-BSYneAdR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-i0ek6Yyo.js";import"./index-CR6mh7lb.js";import"./renderedTicksSlice-D2ORdcs2.js";import"./index-Bc_IVlzG.js";import"./fillDefinitions-Cz8-52ry.js";import"./CartesianChart-BY6P6BiS.js";import"./chartDataContext-Cy89RyWe.js";import"./CategoricalChart-Ddt3TwNk.js";import"./useIsDotOffScreen-Bdsx52Ra.js";import"./dataEntryStyles-CKgIBWNo.js";import"./Label-jUeoTtnK.js";import"./Text-fWyIcJ8J.js";import"./ZIndexLayer-BUugYgxK.js";import"./Layer-BkVkphAn.js";import"./ActivePoints-DlZC5pi-.js";import"./Dot-BZNVM0Hd.js";import"./types-BJSyXHC3.js";import"./Symbols-SOy5Sc-9.js";import"./symbol-DvCRCiu7.js";import"./path-BBMZd4YL.js";import"./activeStyles-ClpXEgh1.js";import"./useAnimationId-CuQ2xbby.js";import"./SetGraphicalItem-C3mOrhy9.js";import"./ActiveShapeUtils-CHHJ7zd6.js";import"./Curve-CXDNW5oW.js";import"./step-N2IzkV0Q.js";import"./useEffectiveDataKey-l7mRhUz5.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
