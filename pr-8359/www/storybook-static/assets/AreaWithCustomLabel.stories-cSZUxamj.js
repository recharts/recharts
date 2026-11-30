import{R as r}from"./iframe-CLjAZ6fH.js";import{R as c}from"./zIndexSlice-B-zcw-yW.js";import{C as d}from"./ComposedChart-DBtLqul2.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BHindE5F.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-hyEQfTmj.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BosKScP1.js";import"./index-DCTUDJjN.js";import"./index-CmVLc0xa.js";import"./RechartsWrapper-NkDS8Mka.js";import"./axisSelectors-BJBbgfhX.js";import"./polarAxisSelectors-BynoOCEv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7VNDEr8m.js";import"./index-CPw6Kwlx.js";import"./index-fvB9LblF.js";import"./renderedTicksSlice-De7GeHhd.js";import"./index-D93lACj_.js";import"./fillDefinitions-bpMWBWY7.js";import"./CartesianChart-DibSnEr6.js";import"./chartDataContext-qTZNIBBw.js";import"./CategoricalChart-PAt1mIbO.js";import"./getRadiusAndStrokeWidthFromDot-CceofLrq.js";import"./Layer-D0CvW4KL.js";import"./dataEntryStyles-Czizh1w9.js";import"./Label-Db8dbtGw.js";import"./Text-CDSRSkDO.js";import"./ZIndexLayer-DYI47zkC.js";import"./ActivePoints-BBLP7XxD.js";import"./Dot-DMM8Ysk3.js";import"./types-CIDMengU.js";import"./activeStyles-C2VhuItL.js";import"./useAnimationId-BOcO0Pyf.js";import"./Symbols-DfORiZT4.js";import"./symbol-II3iVwhD.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BEAL6MxF.js";import"./ActiveShapeUtils-DUWlkVg2.js";import"./Curve-DWiklkpe.js";import"./step-DzfZol4s.js";import"./useZoomAwareAnimation-8kyr0O32.js";import"./useEffectiveDataKey-OAxZIkT1.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
