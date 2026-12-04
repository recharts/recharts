import{R as r}from"./iframe-BZvJ1PM7.js";import{R as c}from"./zIndexSlice-C-GiFEVG.js";import{C as d}from"./ComposedChart-DJ6gHs6P.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DSRWY3xx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGmd7J6b.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BDtH1X8R.js";import"./index-BtXYmnGB.js";import"./index-BUuvhhVH.js";import"./RechartsWrapper-Dk-HdjXm.js";import"./axisSelectors-DSTvNXje.js";import"./polarAxisSelectors-B7OhplEi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DH-Qleto.js";import"./index-DlsOTnqa.js";import"./index-Dn9O9r4e.js";import"./renderedTicksSlice-qxrocVJv.js";import"./index-Bax8DsWb.js";import"./fillDefinitions-B2BAUBhN.js";import"./CartesianChart-Dvkb8LSg.js";import"./chartDataContext-DO502E5z.js";import"./CategoricalChart-BKvy85zs.js";import"./getRadiusAndStrokeWidthFromDot-BoIK2xZ1.js";import"./Layer-Dnf8nPwn.js";import"./dataEntryStyles-oXX26DHp.js";import"./Label-BoVTj495.js";import"./Text-FmpLt8Cr.js";import"./ZIndexLayer-hL0SmK00.js";import"./ActivePoints-Buy9VTzA.js";import"./Dot-Df-7l-O2.js";import"./types-WVK27M0H.js";import"./activeStyles-DsjY3PjB.js";import"./useAnimationId-Dbyj16JX.js";import"./Symbols-C1xQBc83.js";import"./symbol-D_Ma09Cd.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BnmO-A6A.js";import"./ActiveShapeUtils-BJGYi4fc.js";import"./Curve-CrIk8KNx.js";import"./step-DMsw7KKb.js";import"./useZoomAwareAnimation-BF8isBFK.js";import"./useEffectiveDataKey-C1IiMlcY.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
