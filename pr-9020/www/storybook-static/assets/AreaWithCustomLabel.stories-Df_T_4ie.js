import{R as r}from"./iframe-C0yMigBV.js";import{R as c}from"./zIndexSlice-BO7ZVEXd.js";import{C as d}from"./ComposedChart-CR3lYvwb.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-sfV3PESu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D4VeuPgh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Do4wcydz.js";import"./index-DTaNFiwk.js";import"./index-CgWxPj94.js";import"./RechartsWrapper-lGGQadOF.js";import"./axisSelectors-CBiY5ctr.js";import"./viewport-DB1Tj4fT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-M3agsHYe.js";import"./index-DI1q2dHk.js";import"./renderedTicksSlice-C09GZOB8.js";import"./index-YAw5rp_r.js";import"./fillDefinitions-Cfdk8hZA.js";import"./CartesianChart-Cl5-dCYf.js";import"./chartDataContext-D72iHyQ2.js";import"./CategoricalChart-hvHgX9df.js";import"./once-Cymp7K-m.js";import"./Layer-NczUQ-fz.js";import"./dataEntryStyles-G2dOB9i7.js";import"./Label-Dzw2Fp7O.js";import"./Text-CGYokell.js";import"./ZIndexLayer-CTbw6zL7.js";import"./ActivePoints-DpgCZzC2.js";import"./Dot-CveGX-_h.js";import"./types-DIk0F3-3.js";import"./Symbols-CBH5VDC9.js";import"./symbol-CDcg3-ve.js";import"./path-BBMZd4YL.js";import"./activeStyles-SmXfNkIc.js";import"./useAnimationId-IrRleIZK.js";import"./SetGraphicalItem-Cii6pC0U.js";import"./useIsDotOffScreen-Bi9d-87c.js";import"./zoomAnimationRegistry-DWglq-U1.js";import"./ActiveShapeUtils-Cbg910Wn.js";import"./Curve-DrxZ2CIC.js";import"./step-BW8u4Hag.js";import"./useEffectiveDataKey-C_DxsYVK.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
