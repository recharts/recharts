import{R as r}from"./iframe-Rj1JtEmh.js";import{R as c}from"./zIndexSlice-ceCWHOp9.js";import{C as d}from"./ComposedChart-DU2NyNHH.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BeRgZm3-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOZkznpS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dnvq8dJX.js";import"./index-DX97U3Aa.js";import"./index-QdHlB42V.js";import"./RechartsWrapper-qkW0YLbB.js";import"./axisSelectors-BtmZ5kQy.js";import"./polarAxisSelectors-DCdckXKh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BS9Da6Co.js";import"./index-BxyKiGOh.js";import"./index-CURfV8pF.js";import"./renderedTicksSlice-mhFboIBa.js";import"./index-DHhBJZGE.js";import"./fillDefinitions-DngMCX0i.js";import"./CartesianChart-BVynXdWy.js";import"./chartDataContext-p68pHrIM.js";import"./CategoricalChart-7mMy9zKA.js";import"./getRadiusAndStrokeWidthFromDot-C-OL9Arh.js";import"./Layer-BzsXRM-X.js";import"./dataEntryStyles-CkvOOdG_.js";import"./Label-DbttauHL.js";import"./Text-CPxqMXT_.js";import"./ZIndexLayer-CFoVvSyw.js";import"./ActivePoints-GhmLTZZG.js";import"./Dot-C3KfIWml.js";import"./types-FRrvCNoX.js";import"./activeStyles-DJG13_cb.js";import"./useAnimationId-R-Dec-Xv.js";import"./Symbols-BJMzmucG.js";import"./symbol-Tm5qnoWs.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CmlCQrHu.js";import"./ActiveShapeUtils-DOKoWIYH.js";import"./Curve-NKaU1si9.js";import"./step-BDcFsEei.js";import"./useZoomAwareAnimation-BdJxTk47.js";import"./useEffectiveDataKey-DOiqxcZY.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
