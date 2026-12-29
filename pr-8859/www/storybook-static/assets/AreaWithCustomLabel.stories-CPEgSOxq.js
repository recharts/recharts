import{R as r}from"./iframe-CSYbsnRZ.js";import{R as c}from"./zIndexSlice-BZRjrftc.js";import{C as d}from"./ComposedChart-D54tu_tT.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Cvr-GFum.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W4IkhYr-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-xOZQZQtP.js";import"./index-DVj5b6P5.js";import"./index-Do1h1M-k.js";import"./RechartsWrapper-C1W3xKPZ.js";import"./axisSelectors-DrxA-jMo.js";import"./viewport-DCkuO9OJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPL8ULRm.js";import"./index-CSzeP254.js";import"./renderedTicksSlice-8bd7mGcK.js";import"./index-BLS8yhVN.js";import"./fillDefinitions-DX0xAMMr.js";import"./CartesianChart-BSPrTgQM.js";import"./chartDataContext-D_BzBxFh.js";import"./CategoricalChart-AD8jwDFw.js";import"./once-Cymp7K-m.js";import"./Layer-B28sm5JX.js";import"./dataEntryStyles-b55HGHKA.js";import"./Label-CHJq413w.js";import"./Text-DbLetFU0.js";import"./ZIndexLayer-vO6FOyeH.js";import"./ActivePoints-CHRiiXxK.js";import"./Dot-DGmPTIuk.js";import"./types-C32iagKU.js";import"./Symbols-DRCXuO2k.js";import"./symbol-DlqVlgjP.js";import"./path-BBMZd4YL.js";import"./activeStyles-B9bO2kC4.js";import"./useAnimationId-OZluSlqI.js";import"./SetGraphicalItem-B-DVTOZs.js";import"./useIsDotOffScreen--qVYAvDw.js";import"./zoomAnimationRegistry-DZLyU1hy.js";import"./ActiveShapeUtils-D3ZU4ddg.js";import"./Curve-BdPxvokL.js";import"./step-CMXzN6P-.js";import"./useEffectiveDataKey-CufRAcIw.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
