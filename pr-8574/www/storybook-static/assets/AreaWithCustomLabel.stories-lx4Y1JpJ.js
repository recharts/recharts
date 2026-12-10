import{R as r}from"./iframe-w9uUcoNk.js";import{R as c}from"./zIndexSlice-UMGhMU1y.js";import{C as d}from"./ComposedChart-DYvrn4-x.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Bdppc2p4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BO6DRmFD.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm--0GDSADe.js";import"./index-B4KylwHn.js";import"./index-DRTo_VhI.js";import"./RechartsWrapper-I8DBOn1k.js";import"./axisSelectors-CrWcjGnA.js";import"./polarAxisSelectors-CCbDytFC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY7fEEMt.js";import"./index-DOCQc40c.js";import"./renderedTicksSlice-B_N4tGjj.js";import"./index-CzvtJJxi.js";import"./fillDefinitions-CZ-PqotW.js";import"./CartesianChart-DdhGzr2z.js";import"./chartDataContext-BlBgw-tK.js";import"./CategoricalChart-DFq0i0FX.js";import"./getRadiusAndStrokeWidthFromDot-BxxS9thP.js";import"./Layer-CWCH9YSe.js";import"./dataEntryStyles-maROXGfp.js";import"./Label-OnY-iEki.js";import"./Text-DY3fR77E.js";import"./ZIndexLayer-Cf9xMtBD.js";import"./ActivePoints-9_bHzaYp.js";import"./Dot-CvO78gQA.js";import"./types-5fzqhFQ4.js";import"./activeStyles-DyUPmDkI.js";import"./useAnimationId-AW786eAu.js";import"./Symbols-05L-YrEg.js";import"./symbol-D3_668z4.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BMQyT1Sl.js";import"./ActiveShapeUtils-BsTYqOFc.js";import"./Curve-BcloGtXr.js";import"./step-TimuL32p.js";import"./useEffectiveDataKey-UdvR7d2R.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
