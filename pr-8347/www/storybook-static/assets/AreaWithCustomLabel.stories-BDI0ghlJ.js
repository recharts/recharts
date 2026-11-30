import{R as r}from"./iframe-J-4ClwUK.js";import{R as c}from"./zIndexSlice-CwQiaR1h.js";import{C as d}from"./ComposedChart-C14mJkwv.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-fqLRy65y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHoOmbHV.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CiCnDurc.js";import"./index-CbKDgKtz.js";import"./index-BFuodRwZ.js";import"./RechartsWrapper-ClKPYD9d.js";import"./axisSelectors-rqmL79Ja.js";import"./polarAxisSelectors-BRhxoweP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DnGYl3-d.js";import"./index-DMuN7CeT.js";import"./index-nZGcz6aJ.js";import"./renderedTicksSlice-DYsXI6TU.js";import"./index-Mp1ixcps.js";import"./fillDefinitions-DittcQS6.js";import"./CartesianChart-BNl7-oj0.js";import"./chartDataContext-4D53O55z.js";import"./CategoricalChart-Beg5OUx2.js";import"./getRadiusAndStrokeWidthFromDot-BDEV-IOS.js";import"./Layer-DF09xhci.js";import"./dataEntryStyles-COt1_hxB.js";import"./Label-CUC5p2EF.js";import"./Text-DFqO7OcH.js";import"./ZIndexLayer-BV1Nibj0.js";import"./ActivePoints-C2yR9GH0.js";import"./Dot-DV__w91_.js";import"./types-BKREQDDY.js";import"./activeStyles-Blu-GUwl.js";import"./useAnimationId-tnbpkSUI.js";import"./Symbols-D-RXn51K.js";import"./symbol-DSD_Ky-L.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BqTmdPxr.js";import"./ActiveShapeUtils-u4IpRhOO.js";import"./Curve-DkmJn-Z8.js";import"./step-D7E9c9EN.js";import"./useEffectiveDataKey-4cKohzl0.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
