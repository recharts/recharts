import{R as r}from"./iframe-Cb7Mkq8W.js";import{R as c}from"./zIndexSlice-CSdoaVBT.js";import{C as d}from"./ComposedChart-DYXUiVRz.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DaaTpktB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQUJPKbh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RzOBsbd6.js";import"./index-4ebFy11q.js";import"./index-Df8Cga2D.js";import"./RechartsWrapper-BNJd9SbC.js";import"./axisSelectors-Ca3xpnbC.js";import"./polarAxisSelectors-Dj3lkON6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dl2r2U76.js";import"./index-CzXc9h0Q.js";import"./renderedTicksSlice-f4t3V7lb.js";import"./index-CqVTJMMM.js";import"./fillDefinitions-0_wYJQ-t.js";import"./CartesianChart-Dyz63vFW.js";import"./chartDataContext-BpP08VEj.js";import"./CategoricalChart-MzBhXYoN.js";import"./getRadiusAndStrokeWidthFromDot-DwOJxR9r.js";import"./Layer-DYmH3SPx.js";import"./dataEntryStyles-2SxaZEI8.js";import"./Label-CfSAUQrN.js";import"./Text-BmZlxIld.js";import"./ZIndexLayer-BngsCIi7.js";import"./ActivePoints-DruKoVrz.js";import"./Dot-D_TaEbXM.js";import"./types-BI3mHa-Q.js";import"./activeStyles-m3BkcTfe.js";import"./useAnimationId-BYlZf0Xd.js";import"./Symbols-q9xsgStS.js";import"./symbol-d2D90S5G.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DbB9wu3p.js";import"./ActiveShapeUtils-CIXaYPh1.js";import"./Curve-DD9n-VC_.js";import"./step-Vzv9zZsc.js";import"./useEffectiveDataKey-BeRiDmfQ.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
